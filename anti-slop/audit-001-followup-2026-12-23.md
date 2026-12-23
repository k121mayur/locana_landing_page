# antislop audit 001: follow-up

**Approved and fixed:** 5 to 19, 22, 25, 26. **Not touched:** 1 to 4, 20, 21, 23, 24, 27.

| # | Change |
|---|---|
| 5 | Dead "Data & Privacy" link removed from the home page footer. Put it back once a privacy page exists. |
| 6 | Darker teal and gold for text, darker Reach card and placeholders. Changed pairs now measure 4.76 to 5.70. |
| 7 | Global `:focus-visible` outline; white on dark areas. |
| 8 | Mobile menu closes on Escape and returns focus; icon and `aria-expanded` stay correct. |
| 9, 14 | Local Node diagram keeps orbiting: **owner override** of 14 (R-19, R-39). It pauses on hover and stays still under reduced motion and on phones. The platform diagram moves for about 3 seconds when it appears or a pillar is chosen, and while hovered, then settles. Reduced motion shows it still. |
| 10 | Targets are at least 44 px high at widths up to 768 px. |
| 11 | Em dashes removed from page text and metadata. |
| 12 | `<main>` added, footer headings are H3, logos have dimensions. |
| 13 | Ghost labels removed from the platform diagram. |
| 15, 16 | Pulsing dot, "Verified Network" label and hero eyebrow removed. |
| 17 | Monospace removed from the home page and no longer downloaded there. |
| 18 | Coloured edge stripes removed from 18 cards. |
| 19 | Icons replaced for Verified, Government, Farmers, Tier-3/4 markets, Access and Sage. The set still has a thin-stroke library look. |
| 22 | Section headings rewritten in sentence case. |
| 25 | Mobile drawer uses the current logo. |
| 26 | Stat captions are 13 px at all sizes. |

**Checked in headless Chromium** at 1440, 800, 390 and 320 px: no overflow, no console errors, keyboard focus visible, mobile menu, platform buttons, reduced motion. The other four pages were checked for overflow, script errors and the mobile menu, because they share the CSS and JS.

## Delivery Gate: FAIL

The page is not ready to ship under antislop until these are resolved:

- **R-26, R-27:** the enquiry form still loses submissions (1).
- **R-17, R-38:** statistics are unconfirmed (2). The conflicting diagram labels are gone, but About and Services still disagree with the hero.
- **R-36:** the UN claim is unsupported (3).
- **R-23, R-38:** the hero photo is presented as real staff (4).
- **R-37 and Quality Locks:** 20, 21, 23, 24 and 27 remain open.
