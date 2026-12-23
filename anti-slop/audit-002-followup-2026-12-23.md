# antislop audit 002: follow-up

**Approved and fixed:** 6 to 18, 20, 22. **Not touched:** 1 to 5, 19, 21, 23.

| # | Change |
|---|---|
| 6 | Contact metadata now describes the email desk. It no longer promises a form, an application or 48-hour deployment. |
| 7 | Dead "Data & Privacy" link removed from all footers. |
| 8 | Badge and email text darkened. No contrast failures measured on flat backgrounds; the gradient card on Contact was checked by eye. |
| 9 | Em dashes removed; About's list uses a drawn bullet. |
| 10, 11 | `<main>`, heading order and image sizes corrected. The first Services photo loads immediately. |
| 12 | FAQ questions are real buttons, and closed answers are hidden from assistive technology. |
| 13, 14 | Pulsing pill removed. "Vertical 01" capsules became plain sector labels; the credit process is a numbered list. |
| 15 | Monospace removed from all visible text, and the font is no longer downloaded. |
| 16, 17 | Blue stripes and the glow behind page titles removed. |
| 18 | Section headings in sentence case, one shared style with the home page. |
| 20 | "Six" removed from the Services headline and metadata. |
| 22 | Mobile drawer uses the current logo. |

**Checked in headless Chromium** at 1440, 390 and 320 px: no overflow, no script errors, no broken internal links on any of the five pages. Clicked: mobile menu (opens, closes with Escape), FAQ (Enter, Space, mouse). The home page was re-checked at 1440 and 390 px.

## Delivery Gate: FAIL

- **R-26:** "Join Locana" and "Explore Certification Courses" still lead to a page with no way to join (1).
- **R-17, R-38:** coverage numbers conflict between pages (2).
- **R-36:** response time, hubs, encryption, DPDP and API claims are unconfirmed (3, 4).
- **R-23, R-38:** photos presented as Locana's own work (5).
- **Quality Locks:** 19, 21 and 23 remain open.
