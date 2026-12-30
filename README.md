# SIM Peminjaman Ruangan — UNESA Campus Room Reservation System

A web-based campus room reservation platform for Universitas Negeri Surabaya (UNESA), built with **Next.js 16 (App Router)**, **TypeScript**, and **Supabase Auth & PostgreSQL**, with Telegram bot notifications for reservation updates.

---

## Features

- **Role-Based Workflows (`/mahasiswa` & `/admin`)**
  - **Students / Users:** Register, log in, manage profile & Telegram Chat ID, browse rooms on a card-based booking form, view weekly availability (`WeeklyCalendar`), and track approval status (`StatusBadge`).
  - **Administrators:** Review and approve/reject room booking requests (`ApprovalButtons`), manage user account approvals (`AccountButtons`), and perform full CRUD room management (`/admin/rooms`).
- **Session-Verified Auth Middleware (`middleware.ts`)**
  - Uses `@supabase/ssr` with `supabase.auth.getUser()` to validate sessions server-side before accessing protected `/mahasiswa` and `/admin` routes while preserving refreshed session cookies.
- **Telegram Notification Integration**
  - Links user accounts with a `telegram_chat_id` and surfaces direct `telegram.me` bot links on the landing page and profile settings.
- **Reusable UI Components**
  - Includes `WeeklyCalendar`, `ConfirmDialog`, `StatusBadge`, `LogoutButton`, and custom icon primitives styled with Tailwind CSS v4.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Backend & Auth:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- **Notifications:** Telegram Bot integration (`telegram_chat_id` per user profile)

---

## Run Locally

```bash
git clone https://github.com/atangorp/sim-ruangan-web.git
cd sim-ruangan-web
npm install
cp .env.example .env.local
# Fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

See [`.env.example`](.env.example):

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable/anon key

## License

[MIT](LICENSE) © 2026 Fathan Orvala
