# Website improvement log

Each weekly review adds a dated entry: what the data showed, what was changed, what to watch next time.

## 2026-12-15 — weekly review (first real data: PostHog only)
- **Tools read:** PostHog (through the PostHog connector, no browser) and the game-reports sheet (Drive connector). **Not read:** Umami, Clarity, GA4 and Search Console, because this run was in the cloud with no browser on the owner's PC. So there is no cross-check between tools this week. The four tools load on every page in the local test (track.js present), but the live requests could not be checked from the cloud.
- **Caution:** numbers are tiny and include the owner's own testing (Qatar, 12–13 Dec, while the 7D games were built) and 4 visitors PostHog marks as bots.

| Tool | This week (8–15 Dec) | Last week (1–8 Dec) |
|---|---|---|
| Umami visitors / views | not read | not read |
| PostHog visitors / page views | 34 / 93 | 16 / 58 |
| PostHog sessions / bounce / median session | 39 / 49% / 6 s | 24 / 17% / 44 s |
| GA4 users / engagement / sources | not read | not read |
| Clarity sessions / rage + dead clicks | not read (PostHog rage clicks: 0) | not read (PostHog rage clicks: 3) |
| Search Console clicks / impressions | not read | not read |
| Games finished / reports sent | 0 / 0 (PostHog and sheet) | 0 / 0 |

- **Rates (PostHog, people, this week):** lesson page → video play 6 of 28 (21%); lesson page → workbook download 7 of 28 (25%); lesson page → game open 4 of 28 (14%, mostly owner tests); game open 4 → start 3 → finish 0; reports 1 opted in, 1 skipped (both owner tests), 0 sent; recap 0 started; returning visitors 4 of 34 (12%). Workbook email box: 6 shown, 5 saved, 0 cancelled.
- **Sources (PostHog):** Google search is the biggest way in (about 18 people, GB, Qatar, Kuwait, Myanmar), then direct (about 11), Bing (3), YouTube (1, Pakistan) and **Google Classroom (1, landed on /7cd)**, so a teacher has shared a lesson link.
- **What the data showed:**
  1. **Phone video play button:** a phone visitor in the UK tapped "▶ Play" on the /7eb video cover over and over (3 rage clicks on 2 Dec). PostHog INP on /7eb is 2.6 s (p75). Some phones block "play" when it comes from the page's own button rather than from YouTube's player.
  2. **Out-of-date badges:** home and unit pages still said "Video Thu 26 Nov 2026" etc. for lessons that went live weeks ago (13 lessons; the site was last fully rebuilt 25 Nov).
  3. **Games:** no real child finished a game in two weeks. Outside visitors who opened a game (US phone; Pakistan phone from YouTube) left within 1–5 seconds. The sheet has no sessions since 24 Nov (9 finished games in total, all owner/family tests). Game pages also shift while loading (CLS p75 0.33 on /play/7ad/, 0.18 on /play/7de/).
  4. The bounce jump (17% → 49%) is mostly paired 0-second Google landings from Qatar and the Virgin Islands on 13 Dec 10:05–10:11 (looks like checks or automation, not children).
- **Important:** `main` is now **ahead of `source`**. The 7Da–7De games (12–13 Dec) were added straight to `main`. A rebuild from `source` copied over `main` would remove them. This run therefore edited `main` directly and copied the same two files into `source/static/`.
- **Changed (pushed to `main` and `source`):**
  1. `site.js` + `site.css`: on a lesson video, if "▶ Play" or "Play" has not started the video 2 seconds after a tap, the cover moves aside and a line says "Tap the video to start it." so the child can use YouTube's own play button. It goes back to normal once the video plays. (Pages: every lesson page with a video.) No tracking change.
  2. `site.js`: a "Video [date]" badge turns into "Watch now" in the browser once that day's 6 pm (Qatar) go-live has passed. (Pages: home page and the unit pages /year-7/7e–7l.) Future dates stay as they are.
  - Checked with Playwright at 390, 820 and 1280 px: no JS errors, track.js loads, home shows 0 out-of-date badges (was 3), /year-7/7e shows "Watch now" for 7Ec–7Ee, /year-7/7l keeps its December dates, and the tap-to-play help appears when play does not start.
- **PostHog:** created the dashboard "Celly School weekly" with (a) lesson → video → workbook funnel, (b) game open → start → finish → report sent by game, (c) paths after /7da, (d) weekly retention.
- **Proposals for the owner:**
  1. Let the next run bring `source` up to date with `main` (the 7D games and their lesson-page buttons), so rebuilds are safe again. Then rebuild to give the 13 overdue lessons their "Carry on" status and VideoObject data for Google, and consider a daily automatic rebuild.
  2. Watch 3–5 Clarity recordings of game pages (or turn on "Require this computer" for this task) to see why visitors leave games in seconds; fix the layout shift on game pages.
  3. Exclude your own visits from the numbers (for example PostHog "filter out internal and test users"), so next week shows real families only. This is a settings change, so it needs your OK.
  4. Still open: the `/course` redirect event never fires; GA4 key events (game_finish, workbook_download, report_sent) to mark.
- **Next week:** did /7eb and other lesson pages get video plays with no rage clicks? Do home/unit pages still show any past "Video [date]" badges? Read Umami/Clarity/GA4/Search Console if a browser is available.

## 2026-12-08 — weekly review (no analytics read, third week running)
- No analytics read (no browser). GitHub token was read-only, so nothing could be pushed. Main finding: 13 lessons past their video date still showed as "coming" on home and unit pages (full entry in the Project doc "Year 7 Science/00 Website weekly review.md").

## 2026-12-01 — weekly review (no analytics read, second week running)
- No analytics read (no browser). Push to `source` was refused. Main finding: the site had not been rebuilt since 25 Nov, so new lessons still said "Coming soon" (full entry in the Project doc).

## 2026-11-24 — weekly review (no analytics read)
- **Data:** not collected. This run was in the cloud with no link to the owner's PC, so Chrome (signed in to Umami and Clarity) could not be used. No Umami or Clarity numbers this week.
- **Code checks (done):** rebuilt from `source` (258 files); build matches live `main` apart from five old `celly_voice_*2.mp3` files left in `main/play/*/media` (harmless). Playwright pass over 135 pages at 390 px and 1280 px: no JS errors, no horizontal scroll, no broken internal links. `track.js` is on every page except the two redirect pages.
- **Changed:** nothing. No evidence to act on, and tracking/consent changed on 24 Nov (no banner during testing, PostHog, GA4), so a clean before/after is better.
- **Note:** `/course` calls `umami.track("course-redirect")`, but Umami is not loaded on that page, so the event never fires. Fixing it changes tracking, so it needs the owner's OK.
- **Proposals for owner:** (1) fix the `/course` redirect event (above); (2) turn on "Require this computer" for this scheduled task so it can reach Chrome; (3) traffic action: share one lesson link (e.g. /7aa) with its workbook in a parent/tutor group this week.
- **Next week:** first real Umami/Clarity read. Compare against the 24 Nov tracking change; check that Clarity sessions rise now there is no banner.

## 2026-11-22 — baseline
- Umami + Clarity (consent-gated) went live 22 Nov. No data yet.
