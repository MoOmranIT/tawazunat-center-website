# AGENTS.md — Tawazunat Center website

Read this file before every new prompt. Keep it short and update it after each change.

## Project
- Next.js site for Tawazunat Center (مركز توازنات للشراكات الجيوستراتيجية). Arabic RTL primary, plus /en.
- Public routes: /, /initiatives (#journal), /about, /tawazunat-index, /library, /visuals, /news, /contact, /en, /faq. /admin is protected.
- Content lives in `src/content` and is read via `src/lib/cms.ts`. See README.md for run commands.

## Design rules
- Stay on the approved original v3 design. The rejected v4 must not be merged or reused.
- Brand: contemporary geopolitical feel; light mode primary, dark mode supported.
- Colors: Deep Blue #1C4693, Corporate Blue #17478F, Sky Blue #278FCC.
- Fonts: IBM Plex Sans Arabic and Inter.
- Keep the approved Arabian Peninsula dot-matrix map geometry exactly; only enhance interactivity, motion, and polish.
- During fixes, do not change the design. If a fix needs a visual change, ask Mohmmad first.
- No visible instructional micro-copy (e.g. "حرّك الماوس", "اسحب"); guidance only in aria-labels.
- Never write «مركز مستقل». Approved wording: «مركز إقليمي», «قائمة بذاتها».

## Working rules
- Preserve existing uncommitted work. Do not commit, push, merge, or deploy without Mohmmad's approval.
- Never open or upload deploy/backups/*.dump. Never expose secrets.
- Stop Docker Compose after verification.
- Preview: use C:\Users\TECHNO\.paseo\preview\preview-15m.cmd (15-minute auto-stop). Do not send images.

## Change log
- 2026-12-26: Created this doc for the Paseo agents.
- 2026-12-26: Redesigned `/tawazunat-index` as an annual research folio; removed disclaimer-style index copy.
- 2026-12-27: Implemented the selected balance-scale index design; removed kinetic banner, intro loader, and text animations.
- 2026-12-27: Restarted the stale Next preview on port 3411 after a production build left `/initiatives` chunks missing.
- 2026-12-27: Corrected `/tawazunat-index` to the shared site typography, colors, and section patterns.
- 2026-12-27: Restored the `/library` convex cylinder publication carousel; kept it manual with no autoplay.
