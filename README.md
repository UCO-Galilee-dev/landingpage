# UCO Galilee landing page

Plain HTML site (no build step). Hosted on GitHub Pages at
https://uco-galilee-dev.github.io/landingpage/

- `index.html` — the page (Arabic, right-to-left)
- `events.js` — where the events come from
- `assets/` — logos (add photos here too)

## Add or change an event — from your phone

Events are read from a Google Sheet, so you never touch code:

**UCO Galilee - events**
https://docs.google.com/spreadsheets/d/1GYZlYg0-X9domAkPg4B9mrIVILYC1_ogdfK9-cB4PC8/edit

One row per event. Add a row to add an event, delete a row to remove it.
The page picks the change up within a few minutes.

| Column | العمود | Notes |
|---|---|---|
| A | العنوان | Event name |
| B | التاريخ | `2026-12-07` (year-month-day) |
| C | الوقت | Free text, e.g. `19:30` or `7 - 9 PM` |
| D | المكان | Free text |
| E | الوصف | One or two sentences |
| F | رابط التسجيل | Google Form link. **Leave empty** to use the Instagram two-step flow instead |
| G | تسجيل؟ | `لا` = info only, no registration button. Anything else (or empty) = registration |

Past events hide themselves — no need to delete them.

The sheet tab is **published to the web as CSV**, which is how the site reads it.
That means everything in that tab is public: keep names, phone numbers and any
other private information out of it.

## If the sheet is ever unreachable
`events.js` falls back to the `EVENTS` list near the top of the file, so the page
never goes blank. To stop using the sheet entirely, set `SHEET_CSV = ''` and edit
that list instead.
