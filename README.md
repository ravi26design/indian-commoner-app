# Indian Commoner — Mobile App Design

Clickable mobile prototype + design board for the Indian Commoner community forum
(FES / CenSE), translated from the web prototype in `../Indian Commonar`.

## Open it
- **Design board (all 70+ screens, design system, IA, flows):** open `overview.html`
- **Interactive prototype:** open `index.html` (phone frame on desktop, full-screen on a phone)
- Deep-link any screen: `index.html?embed=1&auth=1&role=Admin#/moderation`
  - `auth=0|1` signed-out / signed-in · `role=Member|Moderator|Admin` · `lang=English|हिन्दी|ಕನ್ನಡ|తెలుగు`
  - `scroll=<px>` opens scrolled · `sheet=lang|report|gate|lawfilter` opens a bottom sheet

If a browser blocks local files, serve the folder: `python3 -m http.server 8790` then visit `http://localhost:8790/overview.html`.

## Structure
- `css/app.css` — design system (tokens from the web stylesheet: leaf green #01796F, deep green #015C54, olive gold #A89C50, cream #F8F9F4; Nunito + Nunito Sans)
- `js/data.js` — all real content from the web prototype (spam entries flagged in BUILD_GUIDE.md left out)
- `js/core.js` — state, hash router, sheets, toasts, shared components
- `js/screens-a.js` — onboarding, auth, home, discuss, themes, states, thread, chat, map
- `js/screens-b.js` — resources, community, profile, notifications, account, admin, about, quiz, search

## Notes
- Map is an offline schematic of India (no tile server needed); pins are sized by discussion count.
- Language switch translates the tab bar and greeting only; all other copy is English in this design.
- Sample content (public member profiles, moderation queue items) is placeholder, as in the web prototype.
- Needs internet for fonts, Lucide icons, Leaflet, and live-site photos (they fall back to colour gradients).
