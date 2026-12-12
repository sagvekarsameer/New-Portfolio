'use client';

import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import Link from 'next/link';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  Archive,
  ArrowLeft,
  Bell,
  BellOff,
  CheckCheck,
  LogIn,
  LogOut,
  Mail,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {useFirebase} from '@/components/FirebaseProvider';
import {db, OWNER_ADMIN_EMAIL} from '@/lib/firebase';
import {handleFirestoreError, OperationType} from '@/lib/firestore-errors';

type InquiryStatus = 'unread' | 'read' | 'replied' | 'archived';

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: InquiryStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

const STATUS_FILTERS: Array<'all' | InquiryStatus> = [
  'all',
  'unread',
  'read',
  'replied',
  'archived',
];

function playNotificationChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // Audio playback may be blocked prior to user interaction
  }
}

export default function InboxDashboard() {
  const {user, authReady, isAdmin, signInWithGoogle, logOut} = useFirebase();
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [snapshotLoaded, setSnapshotLoaded] = useState(false);
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all');
  const [alertsDismissed, setAlertsDismissed] = useState(false);
  const [permissionOverride, setPermissionOverride] =
    useState<NotificationPermission | null>(null);
  const [serverChannels, setServerChannels] = useState<{
    emailConfigured: boolean;
    webhookConfigured: boolean;
  } | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const seenIdsRef = useRef<Set<string>>(new Set());
  const initialSnapshotDoneRef = useRef(false);

  const browserPermission = useSyncExternalStore(
    () => () => {},
    () =>
      typeof window !== 'undefined' && 'Notification' in window
        ? Notification.permission
        : 'default',
    () => 'default' as NotificationPermission
  );

  const notificationPermission = permissionOverride ?? browserPermission;
  const browserAlertsEnabled =
    notificationPermission === 'granted' && !alertsDismissed;

  useEffect(() => {
    fetch('/api/contact')
      .then((res) => res.json())
      .then((data: {emailConfigured: boolean; webhookConfigured: boolean}) =>
        setServerChannels(data)
      )
      .catch(() => null);
  }, []);

  useEffect(() => {
    if (!authReady || !isAdmin) {
      initialSnapshotDoneRef.current = false;
      seenIdsRef.current.clear();
      return;
    }

    const q = query(
      collection(db, 'inquiries'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const rows: InquiryRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name ?? ''),
            email: String(data.email ?? ''),
            topic: String(data.topic ?? ''),
            message: String(data.message ?? ''),
            status: (data.status as InquiryStatus) ?? 'unread',
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });

        if (initialSnapshotDoneRef.current) {
          const newUnread = rows.filter(
            (r) => !seenIdsRef.current.has(r.id) && r.status === 'unread'
          );
          if (newUnread.length > 0) {
            playNotificationChime();
            if (
              browserAlertsEnabled &&
              typeof window !== 'undefined' &&
              'Notification' in window &&
              Notification.permission === 'granted'
            ) {
              newUnread.forEach((item) => {
                new Notification(`New inquiry from ${item.name}`, {
                  body: `${item.topic}: ${item.message.slice(0, 120)}`,
                });
              });
            }
          }
        }

        rows.forEach((r) => seenIdsRef.current.add(r.id));
        initialSnapshotDoneRef.current = true;
        setInquiries(rows);
        setSnapshotLoaded(true);
      },
      (error) => {
        setSnapshotLoaded(true);
        handleFirestoreError(error, OperationType.LIST, 'inquiries');
      }
    );

    return unsubscribe;
  }, [authReady, isAdmin, browserAlertsEnabled]);

  const handleEnableNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    const permission = await Notification.requestPermission();
    setPermissionOverride(permission);
    if (permission === 'granted') {
      setAlertsDismissed(false);
      playNotificationChime();
      new Notification('Portfolio alerts enabled', {
        body: 'You will be notified whenever someone reaches out.',
      });
    } else {
      setAlertsDismissed(true);
    }
  };

  const handleStatusUpdate = async (id: string, nextStatus: InquiryStatus) => {
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `inquiries/${id}`);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'inquiries', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `inquiries/${id}`);
    }
  };

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign in with Google.'
      );
    }
  };

  const visibleInquiries = isAdmin ? inquiries : [];
  const loading = Boolean(authReady && isAdmin && !snapshotLoaded);
  const unreadCount = visibleInquiries.filter((i) => i.status === 'unread').length;
  const filteredInquiries =
    filter === 'all'
      ? visibleInquiries
      : visibleInquiries.filter((i) => i.status === filter);

  return (
    <main className="max-w-[980px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        {user && (
          <button
            type="button"
            onClick={logOut}
            className="inline-flex items-center gap-2 rounded-full border border-linewarm bg-paper-warm px-4 py-2 text-xs font-semibold text-ink hover:border-sienna transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        )}
      </div>

      <section className="rounded-3xl bg-white border border-linewarm p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-6 pb-6 border-b border-linewarm">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sienna">Owner Inbox</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Incoming messages
              {isAdmin && unreadCount > 0 ? ` (${unreadCount} unread)` : ''}
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              Real-time inquiries persisted in Firestore with instant alerts when someone
              reaches out.
            </p>
          </div>

          {isAdmin && (
            <div className="flex flex-wrap items-center gap-2">
              {browserAlertsEnabled ? (
                <button
                  type="button"
                  onClick={() => setAlertsDismissed(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-sage-wash border border-linewarm px-4 py-2 text-xs font-semibold text-sage cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Browser alerts on</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleEnableNotifications}
                  className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-4 py-2 text-xs font-semibold hover:bg-sienna transition-colors cursor-pointer"
                >
                  <BellOff className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {notificationPermission === 'denied'
                      ? 'Notifications blocked in browser'
                      : 'Enable browser alerts'}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {!authReady ? (
          <div className="py-16 flex items-center justify-center gap-2 text-sm text-ink-muted">
            <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Checking session...</span>
          </div>
        ) : !user ? (
          <div className="py-14 flex flex-col items-start gap-4 max-w-md">
            <h2 className="font-serif text-2xl font-medium text-ink">
              Sign in to view your inquiries
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Visitor messages are protected by strict Firestore security rules. Sign in with
              your Google account ({OWNER_ADMIN_EMAIL}) to read messages and receive live
              notifications.
            </p>
            <button
              type="button"
              onClick={handleSignIn}
              className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-6 py-3 text-sm font-semibold hover:bg-sienna transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Sign in with Google</span>
            </button>
            {authError && (
              <p className="text-sm text-sienna" role="alert">
                {authError}
              </p>
            )}
          </div>
        ) : !isAdmin ? (
          <div className="py-12 flex flex-col items-start gap-3">
            <h2 className="font-serif text-2xl font-medium text-ink">Access restricted</h2>
            <p className="text-sm text-ink-muted">
              Signed in as <span className="font-medium text-ink">{user.email}</span>. Only{' '}
              <span className="font-medium text-ink">{OWNER_ADMIN_EMAIL}</span> is authorized
              to view incoming portfolio inquiries.
            </p>
          </div>
        ) : (
          <>
            {/* Notification Channel Summary */}
            <div className="my-6 rounded-2xl bg-paper-warm border border-linewarm p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-ink">Notification channels:</span>
                <span className="text-sage font-medium">Firestore real-time sync active</span>
                <span aria-hidden="true">·</span>
                <span>
                  Browser alerts:{' '}
                  <strong className="text-ink">
                    {browserAlertsEnabled ? 'Active' : 'Off'}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Email relay:{' '}
                  <strong className="text-ink">
                    {serverChannels?.emailConfigured ? 'Connected' : 'Optional (RESEND_API_KEY)'}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Webhook push:{' '}
                  <strong className="text-ink">
                    {serverChannels?.webhookConfigured
                      ? 'Connected'
                      : 'Optional (NOTIFICATION_WEBHOOK_URL)'}
                  </strong>
                </span>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div
                role="tablist"
                aria-label="Filter inquiries by status"
                className="flex flex-wrap items-center gap-1 rounded-full bg-paper-pill p-1 border border-linewarm"
              >
                {STATUS_FILTERS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab}
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      filter === tab
                        ? 'bg-white text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <span className="text-xs font-medium text-ink-muted tabular-nums">
                Showing {filteredInquiries.length} of {visibleInquiries.length}
              </span>
            </div>

            {/* Inquiries List */}
            {loading ? (
              <div className="py-12 text-sm text-ink-muted">Loading inquiries...</div>
            ) : filteredInquiries.length === 0 ? (
              <div className="py-12 rounded-2xl bg-paper border border-linewarm px-6 text-center">
                <p className="font-serif text-xl text-ink">No messages here yet</p>
                <p className="text-sm text-ink-muted mt-1">
                  When someone submits the Link up form on your portfolio, it appears here
                  immediately.
                </p>
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-linewarm border-y border-linewarm">
                {filteredInquiries.map((item) => {
                  const dateLabel = item.createdAt?.toDate
                    ? item.createdAt.toDate().toLocaleString()
                    : 'Just now';

                  return (
                    <article
                      key={item.id}
                      className={`py-6 flex flex-col gap-3 ${
                        item.status === 'unread' ? 'bg-sienna-soft/25 -mx-4 px-4 rounded-2xl' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-semibold text-ink">{item.name}</span>
                          <span className="text-ink-muted" aria-hidden="true">
                            ·
                          </span>
                          <a
                            href={`mailto:${item.email}`}
                            className="text-sienna hover:underline"
                          >
                            {item.email}
                          </a>
                          <span className="text-ink-muted" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs font-medium text-ink-muted">
                            {item.topic}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-xs tabular-nums">
                          <span
                            className={`font-semibold capitalize ${
                              item.status === 'unread'
                                ? 'text-sienna'
                                : item.status === 'replied'
                                ? 'text-sage'
                                : 'text-ink-muted'
                            }`}
                          >
                            {item.status}
                          </span>
                          <span className="text-ink-muted">{dateLabel}</span>
                        </div>
                      </div>

                      <p className="text-sm text-ink leading-relaxed whitespace-pre-wrap">
                        {item.message}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <a
                          href={`mailto:${item.email}?subject=${encodeURIComponent(
                            `Re: ${item.topic}`
                          )}`}
                          onClick={() => {
                            if (item.status !== 'archived' && item.status !== 'replied') {
                              void handleStatusUpdate(item.id, 'replied');
                            }
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-ink text-paper px-3.5 py-1.5 text-xs font-semibold hover:bg-sienna transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reply by email</span>
                        </a>

                        {item.status === 'unread' && (
                          <button
                            type="button"
                            onClick={() => handleStatusUpdate(item.id, 'read')}
                            className="inline-flex items-center gap-1.5 rounded-full border border-linewarm bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-sienna transition-colors cursor-pointer"
                          >
                            <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Mark read</span>
                          </button>
                        )}

                        {item.status !== 'archived' && (
                          <button
                            type="button"
                            onClick={() => handleStatusUpdate(item.id, 'archived')}
                            className="inline-flex items-center gap-1.5 rounded-full border border-linewarm bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-muted hover:text-ink transition-colors cursor-pointer"
                          >
                            <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Archive</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Delete message from ${item.name}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-linewarm bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-muted hover:text-sienna hover:border-sienna transition-colors cursor-pointer ml-auto"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
