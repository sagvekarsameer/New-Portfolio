# Firestore Security Specification

## 1. Data Invariants
1. **PII Isolation**: Visitor `inquiries` contain sender names and email addresses. No visitor or non-admin user may ever `get` or `list` `/inquiries/{inquiryId}`. Only the verified portfolio owner (`sagvekarsameer21@gmail.com` with `email_verified == true` or `/admins/{uid}`) can read, list, update, or delete inquiries.
2. **Strict Schema & Bounds**: Every created inquiry must include exact keys (`name`, `email`, `topic`, `message`, `status`, `createdAt`, `updatedAt`), valid email format, allowlisted `topic`, bounded string lengths (`name` 2..120, `email` 5..200, `message` 5..4000), initial `status == 'unread'`, and server timestamps (`createdAt == request.time`, `updatedAt == request.time`).
3. **Immutability & Terminal Lock**: After creation, `name`, `email`, `topic`, `message`, and `createdAt` are immutable. Only `status` and `updatedAt` may be updated by `isAdmin()`, and updates are blocked once `status == 'archived'`.
4. **Admin Isolation**: `/admins/{adminId}` is strictly read-only for existing admins (`allow list, create, update, delete: if false;`), preventing client-side privilege escalation.

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Unauthenticated List Scrape**: Unauthenticated `list` on `/inquiries` -> `PERMISSION_DENIED`.
2. **Non-Admin Authenticated Get**: Signed-in non-owner user `get` on `/inquiries/{id}` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: User with `email == 'sagvekarsameer21@gmail.com'` and `email_verified == false` reading `/inquiries` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: Create inquiry with extra ghost key `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Pre-Marked Read Status**: Create inquiry with `status: 'replied'` instead of `'unread'` -> `PERMISSION_DENIED`.
6. **Client Timestamp Spoofing**: Create inquiry with client-supplied past `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
7. **Oversized Message Payload**: Create inquiry with `message.size() > 4000` -> `PERMISSION_DENIED`.
8. **Malformed Document ID**: Create inquiry with invalid characters or length > 128 -> `PERMISSION_DENIED`.
9. **Immutable Content Tampering**: Admin update attempting to alter `message` or `createdAt` -> `PERMISSION_DENIED`.
10. **Archived Terminal State Bypass**: Admin update attempting to transition an `'archived'` inquiry back to `'unread'` -> `PERMISSION_DENIED`.
11. **Self-Admin Escalation**: Any user attempting `create` on `/admins/{uid}` -> `PERMISSION_DENIED`.
12. **Unknown Collection Write**: Any read/write on `/other/{docId}` -> `PERMISSION_DENIED`.
