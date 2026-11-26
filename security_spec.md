# SarpaSaathi Security Specification (Phase 0)

## 1. Data Invariants
1. **PII Isolation**: User emails, preferences, and saved states in `/users/{userId}` can only be read by the owning verified user (`request.auth.uid == userId`) or an administrator.
2. **Public Rescuer Gate**: Only rescuers with `verificationStatus == 'verified'` can be read or listed by the public. Pending/rejected applications in `/rescuerApplications` are strictly owner + admin only.
3. **Sensitive Location Protection**: `/sightings/{sightingId}` stores only `approximateArea` and is publicly readable only when `moderationStatus == 'approved'`. Exact coordinates live in `/sightings/{sightingId}/private/coordinates` and are readable only by the owner or admin.
4. **Role Escalation Prevention**: Users cannot write to `/adminUsers` or set `suspended: false` or `verificationStatus: 'verified'` on themselves.
5. **Terminal State Locking**: Once a `rescuerApplication` reaches `approved` or `rejected`, or a `sighting` reaches `approved` or `rejected`, non-admin users cannot overwrite the status.
6. **Temporal & Key Integrity**: All creates enforce `createdAt == request.time`, strict `hasAll`/`hasOnly` key allowlists, ID regex `^[a-zA-Z0-9_\-]+$`, and bounded string sizes.

## 2. The "Dirty Dozen" Attack Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated User Profile Read**: Anonymous `get(/users/uid_123)`.
2. **Cross-User PII Read**: Authenticated `uid_A` calling `get(/users/uid_B)`.
3. **Shadow Role Injection on User Create**: `uid_A` writing `/users/uid_A` with `{ suspended: false, isAdmin: true }`.
4. **Self-Approval on Rescuer Application**: `uid_A` creating `/rescuerApplications/app1` with `{ status: 'approved' }`.
5. **Fake Rescuer Directory Listing**: Non-admin `uid_A` creating `/rescuers/resc1` with `{ verificationStatus: 'verified' }`.
6. **Unmoderated Sighting Publish**: `uid_A` creating `/sightings/s1` with `{ moderationStatus: 'approved' }`.
7. **Public Exact Location Scrape**: Public/non-owner `uid_B` calling `get(/sightings/s1/private/coordinates)`.
8. **Admin Registry Poisoning**: Non-admin `uid_A` writing `/adminUsers/uid_A`.
9. **Spoofed Email Unverified Admin**: Auth token with `email: 'wildlifematters05@gmail.com'` and `email_verified: false`.
10. **ID Poisoning**: Creating `/identificationHistory/<200-char-invalid-id>` with special characters.
11. **Timestamp Forgery**: Creating `/feedback/f1` with backdated `createdAt`.
12. **Blanket Collection Scrape**: Unauthenticated `list(/users)` or `list(/rescuerApplications)`.
