'use client';

import {useState, type FormEvent} from 'react';
import {addDoc, collection, serverTimestamp} from 'firebase/firestore';
import {Check, Copy, Globe, Mail, MapPin, Send} from 'lucide-react';
import {db} from '@/lib/firebase';
import {handleFirestoreError, OperationType} from '@/lib/firestore-errors';

const EMAIL = 'sagvekarsameer2025@gmail.com';
const ALLOWED_TOPICS = [
  'Full-time Software Role',
  'Freelance Website or Product',
  'Creative Collaboration',
  'Just saying hello',
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(ALLOWED_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setStatusMessage(null);

    const cleanName = name.trim().slice(0, 120);
    const cleanEmail = email.trim().slice(0, 200);
    const cleanTopic = ALLOWED_TOPICS.includes(topic as (typeof ALLOWED_TOPICS)[number])
      ? topic
      : ALLOWED_TOPICS[0];
    const cleanMessage = message.trim().slice(0, 4000);

    if (cleanName.length < 2) {
      setErrorMessage('Please enter your name (at least 2 characters).');
      setSubmitting(false);
      return;
    }

    if (cleanEmail.length < 5 || !EMAIL_REGEX.test(cleanEmail)) {
      setErrorMessage('Please enter a valid email address so I can reply.');
      setSubmitting(false);
      return;
    }

    if (cleanMessage.length < 5) {
      setErrorMessage('Please add a short note (at least 5 characters).');
      setSubmitting(false);
      return;
    }

    try {
      let inquiryId = '';
      try {
        const docRef = await addDoc(collection(db, 'inquiries'), {
          name: cleanName,
          email: cleanEmail,
          topic: cleanTopic,
          message: cleanMessage,
          status: 'unread',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        inquiryId = docRef.id;
      } catch (firestoreErr) {
        handleFirestoreError(firestoreErr, OperationType.CREATE, 'inquiries');
      }

      // Trigger server notification dispatch (optional email / webhook alerts)
      await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          inquiryId,
          name: cleanName,
          email: cleanEmail,
          topic: cleanTopic,
          message: cleanMessage,
        }),
      }).catch(() => null);

      setStatusMessage(
        `Thanks, ${cleanName}! Your message has been saved to Sameer’s inbox and he’s been notified.`
      );
      setName('');
      setEmail('');
      setTopic(ALLOWED_TOPICS[0]);
      setMessage('');
    } catch {
      setErrorMessage(
        `Could not deliver your note right now. Feel free to email me directly at ${EMAIL}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-[1140px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-linewarm"
    >
      <div className="rounded-3xl bg-paper-warm border border-linewarm p-6 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-wide text-sienna">Link up</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink leading-tight text-balance">
              Got a role, project, or cool side quest? Let’s cook.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Reach out for full-time software roles, freelance websites, or creative
              collaborations.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-linewarm text-sm">
            <div className="flex items-center justify-between gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 text-ink hover:text-sienna transition-colors truncate"
              >
                <Mail className="w-4 h-4 text-sienna shrink-0" aria-hidden="true" />
                <span className="truncate">{EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-full border border-linewarm bg-paper px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink hover:border-sienna transition-colors shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                    <span className="text-sage">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 text-ink-muted">
              <Globe className="w-4 h-4 text-sienna shrink-0" aria-hidden="true" />
              <span>samir.cc</span>
            </div>

            <div className="flex items-center gap-3 text-ink-muted">
              <MapPin className="w-4 h-4 text-sienna shrink-0" aria-hidden="true" />
              <span>Mumbai, India</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wide text-ink-muted">
                Your name
              </span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Mehta"
                className="rounded-xl bg-white border border-linewarm px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-sienna transition-colors"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wide text-ink-muted">
                Email address
              </span>
              <input
                type="email"
                required
                minLength={5}
                maxLength={200}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@studio.in"
                className="rounded-xl bg-white border border-linewarm px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-sienna transition-colors"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold tracking-wide text-ink-muted">
              What are we working on?
            </span>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="rounded-xl bg-white border border-linewarm px-4 py-3 text-sm text-ink focus:outline-none focus:border-sienna transition-colors"
            >
              {ALLOWED_TOPICS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold tracking-wide text-ink-muted">
              Your message
            </span>
            <textarea
              rows={4}
              required
              minLength={5}
              maxLength={4000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me a little about what you're building..."
              className="rounded-xl bg-white border border-linewarm px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-sienna transition-colors"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-6 py-3 text-sm font-semibold hover:bg-sienna disabled:opacity-60 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{submitting ? 'Sending note...' : 'Send note'}</span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>

            {statusMessage && (
              <p className="text-sm font-medium text-sage" role="status">
                {statusMessage}
              </p>
            )}
            {errorMessage && (
              <p className="text-sm font-medium text-sienna" role="alert">
                {errorMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
