# Ritual Grid

https://github.com/user-attachments/assets/86ffae74-e8a0-4d06-ad5c-df70608440b1

**[Watch the 8 second promo](./promo/promo.mp4)**

A daily habit tracker. Add the habits you care about, tick them off in a weekly grid, and use streaks, history and stats to watch the pattern build over time.

## Screenshots

![Ritual Grid with progress, a streak and three sample habits](./weekly-habits.png)

The habit dashboard with sample check-ins.

## Features

- **Weekly habit grid** - mark habits done day by day in a compact grid, with a history view for looking back (press `V` to switch views)
- **Streaks and daily progress** - current streak and today's completion percentage stay in view while you check in
- **Stats page** - completion-rate chart over time, habit frequency breakdown, totals and average completion
- **Works with or without an account** - habits are stored in the browser by default; sign in to sync them with Supabase
- **Public profiles** - optionally share a read-only page with your last 30 days of completion and your streak
- **Import and export** - back up or restore your habits as JSON
- **Keyboard controls** - keyboard navigation and shortcuts, plus a distraction-free zen mode

## Tech stack

- [Vite](https://vitejs.dev/), [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/)
- [Supabase](https://supabase.com/) for auth and cloud sync
- [TanStack Query](https://tanstack.com/query), [React Router](https://reactrouter.com/) and [Recharts](https://recharts.org/)

## Getting started

You need Node.js and npm installed.

```sh
# Install dependencies
npm ci

# Start the dev server with auto-reload
npm run dev
```

Other scripts:

- `npm run build` - production build
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint


## Code architecture

```mermaid
flowchart TD
    Router["React Router in App.tsx"] --> Grid["Habit grid and habit form"]
    Router --> Stats["Stats and profile views"]
    Router --> Auth["Auth context and protected routes"]
    Grid --> Sync["Supabase client"]
    Auth --> Sync
    Stats --> Sync
```

## Local setup

```mermaid
flowchart TD
    Repo["Clone with Node.js and npm installed"] --> Install["npm ci"]
    Install --> Dev["npm run dev"]
    Dev --> Preview["Open the development app"]
    Cloud["Configured Supabase project for auth and sync"] --> Preview
    Install --> Checks["Optional: npm run lint and npm run build"]
```

## Optional cloud-read error reporting

Reporting is off by default. Guest mode and local habit data are not monitored.
On an HTTPS production deployment with approved crash reporting, set
`VITE_RITUALS_SENTRY_ENABLED=true` and `VITE_RITUALS_SENTRY_DSN` before building.
`VITE_RITUALS_SENTRY_ENVIRONMENT` can label a deployment such as `staging`.

Only a fixed diagnostic event is sent if a signed-in cloud habit read fails,
at most once per page instance. The event excludes habit data, messages from
Supabase, account identifiers, request details, logs, tracing and replay.

Run `node --test src/hooks/cloud-monitoring.test.mjs` for the reporting checks.
