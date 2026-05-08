# Security Notes

Elevate Clean uses `.env.local` for local-only configuration. That file is ignored by git and must never be committed, uploaded, or shared publicly.

## Secrets

- Do not commit `.env`, `.env.local`, API keys, passwords, or customer booking data.
- Use `.env.example` for placeholder variable names only.
- Set production secrets in Vercel Project Settings, not in frontend code.
- Rotate any real key that was pasted into chat, screenshots, or public files.

## Booking Data

- Booking submissions are validated server-side.
- Admin sessions use HTTP-only cookies.
- The booking store supports local demo storage and production KV-style storage.
- Do not publish local booking JSON files or customer uploads.

## Deployment

- Use HTTPS in production.
- Set a strong `ELEVATE_ADMIN_PASSWORD`.
- Set a long random `ELEVATE_ADMIN_SESSION_SECRET`.
- Configure Resend and database/KV variables in Vercel before relying on production email and persistent bookings.
