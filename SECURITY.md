# Security — Planora web app (v1.0.0)

## What v1 does
- **Device-only data:** reminders/plans live in the browser's `localStorage`.
  The Node server only serves static files — personal data is never sent to,
  or stored on, the server. Trade-off: no sync between phones, and clearing
  browser data deletes the data. The UI footer states this honestly.
- **PIN lock (optional):** only a SHA-256 hash of the PIN is stored, never the
  PIN itself. It is a privacy screen, not encryption of the stored data —
  someone with full device/browser access could still read localStorage.
  Forgot-PIN recovery = clear site data (which also deletes the data);
  the lock screen says so.
- **XSS:** every user-entered value is HTML-escaped before rendering.
- **Server headers:** CSP, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY` /
  `frame-ancestors 'none'`, restrictive `Permissions-Policy`.
- **Static serving:** path-traversal protection, no directory listing,
  GET/HEAD only, zero dependencies (small supply-chain surface).
- **Transport:** Render provides HTTPS/TLS for the deployed URL.

## What v1 does NOT do (next steps before real multi-user launch)
Accounts/login, server-side encrypted sync, push notifications, backups,
rate limiting, audit logs and an independent security review. The strict
TypeScript core in `core/` (AES-256-GCM + scrypt, validation, tests) is the
foundation for that step.

---

# Security — honest guide

## Best language / stack choice (and why)

No language is "secure" by itself; safety comes from the stack + practices.
For this app, a strong, practical choice is:

| Layer | Recommendation | Why |
|---|---|---|
| Web / API | **TypeScript (strict mode)** on Node.js | Type safety catches whole bug classes; huge ecosystem; this starter |
| Mobile (one codebase) | **Flutter / Dart** | One codebase for Android + iOS, good UI, mature crypto plugins |
| Mobile (maximum platform security) | **Kotlin (Android) + Swift (iOS)** | Direct access to Keystore/Keychain, biometrics, platform updates |
| Database | **PostgreSQL** (server) / SQLite+SQLCipher (on-device) | Mature, parameterised queries, encryption options |
| Password hashing | **Argon2id** (preferred) or scrypt | Memory-hard; never MD5/SHA-256 alone for passwords |
| Data encryption | **AES-256-GCM** (or XChaCha20-Poly1305) | Authenticated encryption — detects tampering |
| Key storage | iOS **Keychain** / Android **Keystore** | Hardware-backed where available; biometric/PIN unlock |
| Transport | **TLS 1.2+ (HTTPS only)**, HSTS | Protects data in transit |
| Standards | **OWASP** ASVS / MASVS checklists | Industry security baseline |

## What this starter already does

- Strict TypeScript types + runtime validation of every input
  (titles, dates, categories, advance-day ranges).
- Input sanitisation and HTML escaping helpers (XSS defence-in-depth).
- AES-256-GCM encryption with a fresh random salt + IV per item and
  scrypt key derivation (`src/infrastructure/crypto.ts`).
- PIN/passphrase hashing with scrypt + constant-time comparison.
- No secrets in code; `.env.example` only, `.env` git-ignored.
- Zero runtime dependencies — smaller supply-chain attack surface.
- Tests covering crypto round-trip, tamper rejection and validation.

## What this starter does NOT guarantee

This is a starter, **not bank-grade by itself**. Before real users:

1. **Authentication & sessions** — secure login, token expiry/rotation,
   rate limiting, lockout after failed PIN attempts.
2. **Authorisation** — every record must check ownership (no IDOR).
3. **Key management** — keys in Keychain/Keystore or a cloud KMS,
   never in code, config files or the database beside the data.
4. **Database hardening** — parameterised queries only, least-privilege
   DB user, encrypted backups, tested restore.
5. **Transport & headers** — HTTPS everywhere, secure headers, CORS allow-list.
6. **Mobile hardening** — biometric/PIN app lock, screenshot protection on
   sensitive screens, root/jailbreak signals, Play Integrity / App Attest.
7. **Privacy** — collect the minimum, clear privacy policy, delete/export
   my-data flows, DPDP Act (India) / GDPR awareness.
8. **Operations** — dependency updates, audit logs, monitoring, incident plan,
   independent security review / pen-test before handling sensitive data.

## Rules to keep

- Never hard-code passwords, API keys or encryption keys.
- Never roll your own crypto — use the platform/library primitives here.
- Validate on the server even if the app already validated.
- Treat reminders about bills/insurance as sensitive personal data.
