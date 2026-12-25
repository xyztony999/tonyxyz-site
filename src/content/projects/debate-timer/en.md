---
lang: en
tagline: >-
  An open-source debate timer with formats you can compose, big-screen sync and remote control from a phone.
summary: >-
  DebateTimer began as the timer of the University of Ottawa Mandarin Debate Club. It now handles editable format templates, single or dual timers, grace periods with distinct bells, live sync to a big screen that anyone can follow from a shared link, and match records for the review afterwards.
highlights:
  - "Format templates you can create, switch and delete; single or dual timers; automatic switching during free debate; drag to reorder; stage names in Chinese, English and French."
  - "Grace periods: a short bell, an orange flash, then a long tone and a lock, in step with the big screen."
  - "Big-screen sessions: a read-only link for the hall, local interpolation with heartbeat correction, and automatic reconnect."
  - "Match records with planned against actual speaking time, exported as CSV or JSON."
  - "Lighthouse CI budgets (performance at least 0.8, JavaScript at most 300 KiB), Playwright end-to-end tests, and installable as a PWA."
  - "A live instance runs at debatetimer.tonyxyz.com."
---

## Why it exists

Debate formats are fussy: several stages per side, different lengths, and a bell thirty seconds before the end. Generic countdown apps get this wrong, so the club wrote its own, and other clubs and tournaments kept asking for one more format.

## How it is put together

The app is React 19 with Vite 6, MUI and react-router, built with Bun, with i18next for the three languages. The API behind templates and accounts is Express with MongoDB. Sync between the phone and the hall screen rides on server-sent events, with the client smoothing the clock locally and correcting it against heartbeats. The static front end is served from GitHub Pages on a custom domain.
