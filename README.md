# Biiftu Music Center

Website for Biiftu Music Center, a music and training centre in
Dembi Dollo, Oromia, Ethiopia.

## What is inside

- Visitor one-page site: About, Courses and prices, Announcements
  ("No graduates yet" — first round), sound/instrument rental, Contact.
- Courses: Keyboard (1,000 ETB/month for 6 months, or 2,000 ETB/month
  for 3 months fast-track), Guitar (1,000 ETB/month), Vocal training
  (1,000 ETB/month), Mixer / music arrangement (1,000 ETB, 1 month),
  Instrument rental (full package 6,000 ETB for one day, afternoon only
  3,500 ETB). Saxophone and English language are "Coming soon".
- Sign in / Register, and student, teacher and admin dashboards
  (registrations, students, teachers, courses, planning, attendance,
  announcements) with a notification bell for signed-in users.
- Three languages: Afaan Oromoo (default), Amharic, English.
- Five colour themes (Biiftu Gold default, Emerald, Midnight Blue,
  Earth & Sky, Steel Blue) plus bright/dark mode. The theme picker is
  inside the menu/settings; the choice is remembered on the device.

## Data

This is a free demo with no paid backend: all data lives in the
browser's localStorage (`src/lib/store.ts`). Registrations and changes
stay on the same device/browser. Real phone number, teachers, class
times, email and centre photos are still to be added by the owner —
nothing is invented in the meantime. Schedule times shown in the
dashboards are examples only.

## Development

You need Bun (the project ships `bun.lock`; plain `npm install` fails
on an npm bug):

```sh
bun install
bun run dev --port 4173 --host 127.0.0.1
bun run build
bun x tsc --noEmit
bun x vitest run
bun run lint
```

## Built with

- TanStack Start, React, TypeScript, Tailwind CSS
- Started in Lovable; design finished with the Hallmark design rules
  (approved by the owner, black/gold kept)
