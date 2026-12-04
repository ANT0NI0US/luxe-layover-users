# Luxe Layover

Guest-facing website for **Luxe Layover**, a boutique cabin-rental business in the Italian Dolomites. Guests can browse cabins, check availability, book a stay, and manage their reservations.

Built with Next.js (App Router) and backed by Supabase (Postgres), with Google sign-in via Auth.js (next-auth).

## Features

- **Cabins** — browse all cabins with a filter by guest capacity, and view full cabin details (photos, description, amenities, pricing).
- **Booking** — pick a date range on an interactive calendar (unavailable dates are blocked), choose guest count, and reserve a cabin.
- **Authentication** — sign in with Google.
- **Guest area** — an overview dashboard, a list of past/upcoming reservations (edit or cancel upcoming ones), and a profile page (full name, nationality, national ID, avatar-ready).
- **About** page with the property's story.
- Fully responsive, mobile-first layout.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router, Server Components, Server Actions)
- [Auth.js / next-auth v5](https://authjs.dev/) with the Google provider
- [Supabase](https://supabase.com/) for the database
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [react-day-picker](https://react-day-picker.js.org/) for the booking calendar
- [date-fns](https://date-fns.org/) for date handling

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

Create a project at [supabase.com](https://supabase.com) with `cabins`, `bookings`, `guests`, and `settings` tables matching the shape used in `app/_lib/data-service.js`.

### 3. Set up Google sign-in

Create an OAuth 2.0 client in the [Google Cloud Console](https://console.cloud.google.com/apis/credentials), with an authorized redirect URI of:

```
<your-site-url>/api/auth/callback/google
```

### 4. Environment variables

Create a `.env.local` file in the project root:

```
SUPABASE_URL=your-supabase-project-url
SUPABASE_KEY=your-supabase-key

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-with-`openssl rand -base64 32`

AUTH_GOOGLE_ID=your-google-oauth-client-id
AUTH_GOOGLE_SECRET=your-google-oauth-client-secret
```

> `NEXTAUTH_URL` must **not** have a trailing slash — Auth.js builds callback URLs from it directly, and a trailing slash breaks sign-in.

### 5. Run the dev server

```bash
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Deployment

Deploy on [Vercel](https://vercel.com/):

1. Import the GitHub repository.
2. Add the environment variables above (set `NEXTAUTH_URL` to the production URL, with no trailing slash).
3. Add the production callback URL to the Google OAuth client's authorized redirect URIs.
4. Deploy.

## Notes

- The country list used on the profile page is a bundled static dataset (`app/_lib/countries-data.js`) with flags served from [flagcdn.com](https://flagcdn.com) — it does not depend on any third-party countries API.
