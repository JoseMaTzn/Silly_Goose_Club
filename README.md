# The Silly Goose Club @ Seneca Polytechnic

A student community hub for **The Silly Goose Club** at Seneca Polytechnic's Newnham Campus—built as a welcoming front door for `@thesillygooseclub_seneca` and the SSF Clubs Portal.

## Why This Exists

Most campus club portals only handle formal event signups, leaving new students wondering what the vibe is actually like, who else is going, or how to reach club executives without feeling awkward.

This site is built to encourage **real-world human interaction** and **open communication between students and club execs**:

- **Lower the barrier to showing up in person:** Students can see who is already going to an activity and coordinate walking over together beforehand so nobody has to show up alone.
- **Direct line between students and execs:** Instead of waiting on scattered DMs, anyone can read quick answers, post a question directly for club organizers to reply to, or jump into the club Discord.
- **Keep people connected around physical campus activities:** Every part of the site points back to getting off screens and doing lighthearted things together on campus—from novelty games at Senecentre to casual group walks and photo-backed campus challenges.

## How It Integrates With Physical Campus Activities

- **Next Events & Registration:** Lists upcoming in-person meetups (such as Senecentre *Laugh or Lose* nights, *Silly Spelling Bees*, and casual campus walks) with direct SSF registration links, a live attendance counter, and **Go Together** buddy notes.
- **Photo & Campus Side Challenges (No In-Person Signup Required):** Students can upload real campus photos (automatically compressed in-browser) or text pitches for ongoing mini-competitions and vote on entries, keeping people involved even when class schedules clash with event times.
- **Questions & Discord:** Pairs an FAQ with a live **Ask the Club** board where students can ask organizers anything about upcoming activities, plus a Discord invite card for casual day-to-day conversation.
- **Past Events & Membership:** Shares snapshots of past Senecentre and campus activities alongside the link for free lifetime membership through the Seneca Student Federation (SSF).

## Live Shared Backend (`server/index.mjs`)

All RSVPs, buddy notes, challenge entries, photo uploads, votes, and Q&A threads persist to a shared server database so every visitor sees the same live community board:

- **Database file:** `data/club-db.json` (auto-created from `server/seedData.mjs` on first start)
- **Uploaded challenge photos:** `data/uploads/` (served statically at `/uploads/...`)
- **API routes:** `GET /api/board`, `POST /api/events/:id/rsvp`, `POST /api/events/:id/notes`, `POST /api/challenges/:id/entries`, `POST /api/questions`, etc.

## Run & Build

Start both the Express API server (`:3001`) and Vite frontend (`:5173` with `--host` for testing on phones on the same Wi-Fi):

```bash
npm install
npm run dev
```

Or build and serve the production app on a single port (`:3001`):

```bash
npm start
```
