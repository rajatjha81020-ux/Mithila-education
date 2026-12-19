# Mithilanetwork Firestore Security Specification

## 1. Data Invariants
1. Public CMS collections (`siteConfig`, `platforms`, `notices`, `portalPages`, `pageCards`) are readable by all portal visitors, and writable ONLY by verified admins (`isAdmin()`).
2. `submissions` documents MUST belong to `request.auth.uid` on creation (`status == 'open'`), cannot be read by other non-admin users, and can only be marked `resolved` by admins.
3. `studentProfiles/{userId}` documents are strictly private to `userId == request.auth.uid` (or `isAdmin()`), preventing cross-user data scraping.
4. `admins/{adminUid}` documents can only be read or managed by verified admins; self-elevation is strictly forbidden.
5. Every document ID matches `^[a-zA-Z0-9_\-]+$` (<= 128 chars), every string has explicit `.size()` bounds, every array has `.size() <= 20`, and timestamps strictly match `request.time`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated CMS Tamper**: Unauthenticated write to `/siteConfig/main` -> DENIED.
2. **Non-Admin Privilege Escalation**: Signed-in non-admin creates `/admins/{ownUid}` -> DENIED.
3. **Unverified Email Admin Spoof**: Token with admin email and `email_verified: false` attempts write to `/notices/n1` -> DENIED.
4. **Shadow Field Injection on Notice**: Admin or user sends `{ ...validNotice, isSuperAdmin: true }` -> DENIED via `hasOnly`.
5. **ID Poisoning**: Write to `/pageCards/` with a 300-character or invalid-symbol ID -> DENIED via `isValidId`.
6. **Denial of Wallet Oversized String**: Sending a 50KB `summary` string on `/notices/n1` -> DENIED via `.size()` limit.
7. **Unbounded Array Injection**: Sending `homeSectionOrder` with 50 items on `/siteConfig/main` -> DENIED via `.size() <= 10`.
8. **Submission Identity Spoofing**: Authenticated user A creates `/submissions/s1` with `userId: userB` -> DENIED.
9. **Submission Premature Status Bypass**: User creates `/submissions/s1` with `status: 'resolved'` -> DENIED.
10. **Cross-User PII Read**: User A reads `/studentProfiles/{userB}` or `/submissions/{subOfB}` -> DENIED.
11. **Terminal State Tamper**: Non-admin user updates a `resolved` submission back to `open` -> DENIED.
12. **Client Timestamp Forgery**: Creating a submission with `createdAt` set to a past client timestamp instead of `request.time` -> DENIED.
