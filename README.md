This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values. Supabase, EmailJS and Resend credentials are required for the CRM, contact form and invoice emails to work.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run cron` | Start the job-scraping scheduler (runs every 180 minutes) |

## Project Structure

- `app/` - Next.js App Router pages, API routes and page-level components
- `app/api/crm/` - CRM endpoints (projects, tasks, invoices, finance)
- `components/` - shared UI, including the macOS and iPhone style desktop
- `lib/` - Supabase clients, CRM helpers and shared utilities

## API Overview

- `/api/crm/*` - admin-only CRM endpoints (projects, tasks, meetings, invoices, finance); guarded by `requireAdminApi`
- `/api/admin/*` - admin dashboard endpoints for clients, updates and media
- `/api/client/*` - client portal login and project data
- `/api/jobs`, `/api/liked-jobs`, `/api/scrape-jobs/*` - job search, likes and scraping
- `/api/cron/scrape-daily` - scheduled scraping entry point used by `npm run cron`

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Daily Reminder Log

- 2026-03-24: Daily reminder update
- 2026-03-25: Daily reminder update
- 2026-03-26: Daily reminder update
- 2026-03-27: Daily reminder update
- 2026-03-28: Daily reminder update
- 2026-03-29: Daily reminder update
- 2026-03-30: Daily reminder update
- 2026-03-31: Daily reminder update
- 2026-04-01: Daily reminder update
- 2026-04-02: Daily reminder update
- 2026-04-03: Daily reminder update
- 2026-04-04: Daily reminder update
- 2026-04-05: Daily reminder update
- 2026-04-06: Daily reminder update
- 2026-04-07: Daily reminder update
- 2026-04-08: Daily reminder update
- 2026-04-09: Daily reminder update
- 2026-04-10: Daily reminder update
- 2026-04-11: Daily reminder update
- 2026-04-12: Daily reminder update
- 2026-04-13: Daily reminder update
- 2026-04-14: Daily reminder update
- 2026-04-15: Daily reminder update
- 2026-04-16: Daily reminder update
- 2026-04-17: Daily reminder update
- 2026-04-18: Daily reminder update
- 2026-04-19: Daily reminder update
- 2026-04-20: Daily reminder update
- 2026-04-21: Daily reminder update
- 2026-04-22: Daily reminder update
- 2026-04-23: Daily reminder update
- 2026-04-24: Daily reminder update
- 2026-04-25: Daily reminder update
- 2026-04-26: Daily reminder update
- 2026-04-27: Daily reminder update
- 2026-04-28: Daily reminder update
- 2026-04-29: Daily reminder update
- 2026-04-30: Daily reminder update
- 2026-05-01: Daily reminder update
- 2026-05-02: Daily reminder update
- 2026-05-03: Daily reminder update
- 2026-05-04: Daily reminder update
- 2026-05-05: Daily reminder update
- 2026-05-06: Daily reminder update
- 2026-05-07: Daily reminder update
- 2026-05-08: Daily reminder update
- 2026-05-09: Daily reminder update
- 2026-05-10: Daily reminder update
- 2026-05-11: Daily reminder update
- 2026-05-12: Daily reminder update
- 2026-05-13: Daily reminder update
- 2026-05-14: Daily reminder update
- 2026-05-15: Daily reminder update
- 2026-05-16: Daily reminder update
- 2026-05-17: Daily reminder update
- 2026-05-18: Daily reminder update
- 2026-05-19: Daily reminder update
- 2026-05-20: Daily reminder update
- 2026-05-21: Daily reminder update
- 2026-05-22: Daily reminder update
- 2026-05-23: Daily reminder update
- 2026-05-24: Daily reminder update
- 2026-05-25: Daily reminder update
- 2026-05-26: Daily reminder update
- 2026-05-27: Daily reminder update
- 2026-05-28: Daily reminder update
- 2026-05-29: Daily reminder update
- 2026-05-30: Daily reminder update
- 2026-05-31: Daily reminder update
- 2026-06-02: Daily reminder update
- 2026-06-03: Daily reminder update
- 2026-06-04: Daily reminder update
- 2026-06-05: Daily reminder update
- 2026-06-06: Daily reminder update
- 2026-06-07: Daily reminder update
- 2026-06-08: Daily reminder update
- 2026-06-09: Daily reminder update
- 2026-06-10: Daily reminder update
- 2026-06-11: Daily reminder update
- 2026-06-12: Daily reminder update
- 2026-06-13: Daily reminder update
- 2026-06-14: Daily reminder update
- 2026-06-16: Daily reminder update
- 2026-06-17: Daily reminder update
- 2026-06-18: Daily reminder update
- 2026-06-19: Daily reminder update
- 2026-06-20: Daily reminder update
- 2026-06-21: Daily reminder update
- 2026-06-22: Daily reminder update
- 2026-06-23: Daily reminder update
- 2026-06-24: Daily reminder update
- 2026-06-25: Daily reminder update
- 2026-06-26: Daily reminder update
- 2026-06-27: Daily reminder update
- 2026-06-28: Daily reminder update
- 2026-06-29: Daily reminder update
- 2026-06-30: Daily reminder update
- 2026-07-01: Daily reminder update
- 2026-07-02: Daily reminder update
- 2026-07-03: Daily reminder update
- 2026-07-04: Daily reminder update
- 2026-07-05: Daily reminder update
- 2026-07-06: Daily reminder update
- 2026-07-07: Daily reminder update
- 2026-07-08: Daily reminder update
- 2026-07-09: Daily reminder update
- 2026-07-10: Daily reminder update
- 2026-07-11: Daily reminder update
- 2026-07-12: Daily reminder update
- 2026-07-13: Daily reminder update
- 2026-07-14: Daily reminder update
- 2026-07-15: Daily reminder update
- 2026-07-16: Daily reminder update
- 2026-07-17: Daily reminder update
- 2026-07-18: Daily reminder update
- 2026-07-19: Daily reminder update
- 2026-07-20: Daily reminder update
- 2026-07-21: Daily reminder update
- 2026-07-22: Daily reminder update
- 2026-07-23: Daily reminder update
- 2026-07-24: Daily reminder update
- 2026-07-25: Daily reminder update
- 2026-07-26: Daily reminder update
- 2026-07-27: Daily reminder update
- 2026-07-28: Daily reminder update
- 2026-07-29: Daily reminder update
- 2026-07-30: Daily reminder update
- 2026-07-31: Daily reminder update
- 2026-08-01: Daily reminder update
- 2026-08-02: Daily reminder update
- 2026-08-03: Daily reminder update
- 2026-08-04: Daily reminder update
- 2026-08-05: Daily reminder update
- 2026-08-07: Daily reminder update
- 2026-08-08: Daily reminder update
- 2026-08-09: Daily reminder update
- 2026-08-10: Daily reminder update
- 2026-08-11: Daily reminder update
- 2026-08-12: Daily reminder update
- 2026-08-13: Daily reminder update
- 2026-08-14: Daily reminder update
- 2026-08-15: Daily reminder update
- 2026-08-16: Daily reminder update
- 2026-08-17: Daily reminder update
- 2026-08-18: Daily reminder update
- 2026-08-19: Daily reminder update
- 2026-08-20: Daily reminder update
- 2026-08-21: Daily reminder update
- 2026-08-22: Daily reminder update
- 2026-08-23: Daily reminder update
- 2026-08-24: Daily reminder update
- 2026-08-25: Daily reminder update
- 2026-08-26: Daily reminder update
- 2026-08-28: Daily reminder update
- 2026-08-29: Daily reminder update
- 2026-08-30: Daily reminder update
- 2026-09-01: Daily reminder update
- 2026-09-02: Daily reminder update
- 2026-09-03: Daily reminder update
- 2026-09-04: Daily reminder update
- 2026-09-05: Daily reminder update
- 2026-09-06: Daily reminder update
- 2026-09-08: Daily reminder update
- 2026-09-09: Daily reminder update
- 2026-09-10: Daily reminder update
- 2026-09-11: Daily reminder update
- 2026-09-12: Daily reminder update
- 2026-09-13: Daily reminder update
- 2026-09-15: Daily reminder update
- 2026-09-16: Daily reminder update
- 2026-09-17: Daily reminder update
- 2026-09-18: Daily reminder update
- 2026-09-19: Daily reminder update
- 2026-09-20: Daily reminder update
- 2026-09-22: Daily reminder update
- 2026-09-23: Daily reminder update
- 2026-09-24: Daily reminder update
- 2026-09-25: Daily reminder update
- 2026-09-26: Daily reminder update
- 2026-09-27: Daily reminder update
- 2026-09-29: Daily reminder update
- 2026-09-30: Daily reminder update
- 2026-10-01: Daily reminder update
- 2026-10-02: Daily reminder update
- 2026-10-03: Daily reminder update
- 2026-10-04: Daily reminder update
- 2026-10-06: Daily reminder update
- 2026-10-07: Daily reminder update
- 2026-10-08: Daily reminder update
- 2026-10-09: Daily reminder update
- 2026-10-10: Daily reminder update
- 2026-10-12: Daily reminder update
- 2026-10-13: Daily reminder update
- 2026-10-14: Daily reminder update
- 2026-10-15: Daily reminder update
- 2026-10-16: Daily reminder update
- 2026-10-17: Daily reminder update
- 2026-10-18: Daily reminder update
- 2026-10-20: Daily reminder update
- 2026-10-22: Daily reminder update
- 2026-10-23: Daily reminder update
- 2026-10-24: Daily reminder update
- 2026-10-25: Daily reminder update
- 2026-10-27: Daily reminder update
- 2026-10-28: Daily reminder update
- 2026-10-29: Daily reminder update
- 2026-10-30: Daily reminder update
- 2026-10-31: Daily reminder update
- 2026-11-02: Daily reminder update
- 2026-11-03: Daily reminder update
- 2026-11-04: Daily reminder update
- 2026-11-05: Daily reminder update
- 2026-11-06: Daily reminder update
- 2026-11-07: Daily reminder update
- 2026-11-08: Daily reminder update
- 2026-11-09: Daily reminder update
- 2026-11-10: Daily reminder update
- 2026-11-11: Daily reminder update
- 2026-11-12: Daily reminder update
- 2026-11-13: Daily reminder update
- 2026-11-14: Daily reminder update
- 2026-11-15: Daily reminder update
- 2026-11-16: Daily reminder update
- 2026-11-17: Daily reminder update
- 2026-11-18: Daily reminder update
- 2026-11-19: Daily reminder update
- 2026-11-20: Daily reminder update
- 2026-11-21: Daily reminder update
- 2026-11-22: Daily reminder update
- 2026-11-23: Daily reminder update
- 2026-11-24: Daily reminder update
- 2026-11-25: Daily reminder update
- 2026-11-26: Daily reminder update
- 2026-11-27: Daily reminder update
- 2026-11-28: Daily reminder update
- 2026-11-29: Daily reminder update
- 2026-11-30: Daily reminder update
- 2026-12-01: Daily reminder update
- 2026-12-02: Daily reminder update
- 2026-12-03: Daily reminder update
- 2026-12-05: Daily reminder update
- 2026-12-06: Daily reminder update
- 2026-12-07: Daily reminder update
- 2026-12-08: Daily reminder update
- 2026-12-09: Daily reminder update
- 2026-12-10: Daily reminder update
- 2026-12-11: Daily reminder update
- 2026-12-12: Daily reminder update
- 2026-12-13: Daily reminder update
- 2026-12-14: Daily reminder update
- 2026-12-15: Daily reminder update
- 2026-12-16: Daily reminder update
- 2026-12-17: Daily reminder update
- 2026-12-18: Daily reminder update
- 2026-12-19: Daily reminder update
- 2026-12-20: Daily reminder update
- 2026-12-22: Daily reminder update
- 2026-12-23: Daily reminder update
- 2026-12-24: Daily reminder update
- 2026-12-25: Daily reminder update
- 2026-12-26: Daily reminder update
- 2026-12-27: Daily reminder update
- 2026-12-28: Daily reminder update
- 2026-12-29: Daily reminder update
- 2026-12-30: Daily reminder update
- 2026-12-31: Daily reminder update
- 2027-01-01: Daily reminder update
- 2027-01-02: Daily reminder update
