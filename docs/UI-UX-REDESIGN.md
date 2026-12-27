# onYou UI/UX redesign (isolated preview branch)

This branch implements the revised warm editorial UI in all existing application routes. The original demo data, authentication integration, privacy rules, and progression logic remain separate from the design. No production deployment or main-branch merge is part of this change.

## Design and routes

- Palette: ivory, warm gold, forest green, sage; semantic tokens in `src/app/globals.css`.
- Self-hosted Inter and Cormorant Garamond (OFL licenses included).
- Home: two-column hero, clear actions, stories in a flat list, public CVs, the three consent stages.
- Feed: **one continuous list, no per-post card**, thin separators, responsive filters, keyword search, sort by recency or popularity, accessible text expansion.
- Login and register: shared split-panel editorial composition, mobile single column; existing authentication forms retained.
- Public CV: readable document, answer/label hierarchy, clear actions.
- Posts, CV management, CV create/edit (all four steps), inbox, and the three existing connection routes: consistent account navigation, readable type, touch targets, status panels, mobile navigation.
- UI-only draft save for the CV form, explicitly scoped to the current tab. Application controls in the demo require consent and only save a demo draft in session storage. They do not transmit messages or create real server records.

## Test and preview locally

```bash
npm ci
npm run lint
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

Open http://localhost:3000. The underlying project remains a prototype: Google sign-in and persistent user data require the existing backend/OAuth configuration. Do not treat local demo confirmations as live customer actions. Stage 2 and 3 continue to require approval of prior stages.

Checked all 12 primary routes and the edit variant at 1440px desktop and 390px mobile. Local Chromium functional checks covered Feed search/expansion/filtering/consent, inbox tabs/acceptance, locked stages, required CV fields, draft resume, editing all four steps, and login navigation.
