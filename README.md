# Elevate Clean Detailing

Public Next.js website for Elevate Clean Detailing, a mobile car detailing business serving Grand County, Fraser, Winter Park, Granby, and Tabernash.

## Local Development

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev -- -p 3001
```

Open `http://localhost:3001`.

## Public Routes

- `/`
- `/services`
- `/about`
- `/gallery`
- `/estimate`
- `/booking`
- `/booking/success`
- `/contact`
- `/admin/login`
- `/admin`
- `/admin/bookings`

The old `/checkout` route redirects to `/estimate`. The old `/pricing` route redirects to `/services`. Online payment is not part of the public booking flow.

## Vercel Setup

Import this folder as a Next.js project in Vercel.

Recommended settings:

```text
Framework: Next.js
Install command: npm install
Build command: npm run build
Output directory: .next
Development command: npm run dev
```

Required environment variables in Vercel:

```text
NEXT_PUBLIC_SITE_URL=https://elevateclean.co
RESEND_API_KEY=
RESEND_FROM_EMAIL=
BUSINESS_NOTIFICATION_EMAIL=
ELEVATE_ADMIN_PASSWORD=
ELEVATE_ADMIN_SESSION_SECRET=
```

Recommended booking storage for production:

```text
KV_REST_API_URL=
KV_REST_API_TOKEN=
ELEVATE_BOOKINGS_STORAGE_KEY=elevate:bookings
```

Without KV or another database, bookings can work locally but serverless production persistence is not guaranteed.

## Security Notes

- Do not commit `.env`, `.env.local`, API keys, passwords, or customer data.
- Booking data JSON files are ignored by Git and Vercel.
- Admin routes require `ELEVATE_ADMIN_PASSWORD` and signed HTTP-only session cookies.
- Email sending happens server-side through Resend.

## Deploy Checklist

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Add the environment variables above in Vercel Project Settings.
4. Set `NEXT_PUBLIC_SITE_URL` to the final domain.
5. Add Vercel KV/Upstash or another database for persistent bookings.
6. Run a test booking and confirm it appears in `/admin/bookings`.
