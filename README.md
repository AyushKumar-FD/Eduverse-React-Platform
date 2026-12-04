# EduVerse — React build v2

React 19 · Vite 7 · Tailwind 3.4 · GSAP + ScrollTrigger · Motion · Lenis · Lottie.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build && npm run preview
```
Routes are hash-based: `#/` (home) and `#/profile` (account settings). Nothing needs server config.

## How the archive files fit together

| Archive file | Where it lives in the app |
|---|---|
| `eduverse_modern_learning_system/DESIGN.md` (primary) | Light tokens: `src/styles/theme.css` `:root`, mapped in `tailwind.config.js` |
| `eduverse_modern_learning/DESIGN.md` (secondary) | Merged into the `:root.dark` tokens. Where it conflicted with the dark HTML config, the HTML config won (it is what the screenshot shows). Added `title-lg`, `title-md`, `code-stat` type tokens and the Space Grotesk display font in dark. |
| `all_in_one_edtech_learning_platform_1` (+ `screen.png`) | Light home: Header, Hero, Dashboard, Catalog, Tools, Player, Certificates, Pricing, Proof, Footer |
| `..._platform_2` | Superset sections/states merged into the same components (nothing from either variant dropped) |
| `..._platform_dark_theme` | Dark home markup. Each section renders a light and a dark version, chosen by the theme, because the dark export is a separately restyled design (~800 differing lines), not a recolour |
| `user_profile_account_settings_1/_2/_dark_theme` | `src/pages/ProfilePage.jsx` (settings_2 is the superset; dark has its own skin) |
| `edit_profile_picture_banner_modal_light/_dark` | `src/pages/profile/MediaModal.jsx` (one component, two skins) |
| `reference/` | Both DESIGN.md files and every screenshot, for comparison |

Section components were generated from the Stitch HTML by scripts (so markup stays faithful) and then wired to state by hand. Edit the JSX directly from here on.

## Theme (Light / Dark)
`ThemeContext` toggles `html.dark`, persists to `localStorage` and defaults to the OS preference. Header toggle uses a View Transitions circular reveal (falls back to an instant switch, and under reduced motion). GSAP hooks re-run on theme change; one-shot entrances don't replay.

## Wired state (no dead links)
`AppContext` holds route, profile, catalog filter/sort/search (typed or voice), hero draft, enrolments, XP/streak, toasts and dialogs. Nav links smooth-scroll to sections (navigating home first when on the profile). Filters, tabs, pricing toggle, FAQ accordion, quiz, lecture player, workspace REPL, notifications, leaderboard, certificate PDF download, diagnostic and plan dialogs all run on real state. Profile: five tabs, form validation + save states, bio counter, 2FA/privacy/Discord/GitHub toggles, public view, share, fellowship-card download, and the avatar/banner editor (zoom, rotate, flip, upload with drag-and-drop, presets, banner themes, canvas bake).

## Animation layers
- **Lenis** (`ui/SmoothScroll`) drives smooth scroll off the GSAP ticker so ScrollTrigger stays in sync. Modals pause it.
- **GSAP + ScrollTrigger** (`hooks/useGsap.js`): hero intro timeline, section reveals, staggered grids, count/fill bars, and a scrubbed scale on the player stage. Every hook uses `gsap.context()` and reverts on unmount.
- **Motion**: `layoutId` pills and tabs, tilt/spotlight cards, magnetic CTAs, drawers, modals, accordions, progress ring, scroll progress bar.
- **21st.dev-style patterns**: `TiltCard`, `SpotlightCard`, `Magnetic`, bento-style tool grid.
- **Scrolltide-style pacing**: `ScrollRail` chapter dots, scrubbed player stage, drifting gradient orbs in the hero.
- **Lottie**: hand-built check, confetti and pulse animations in `assets/lottie`, with a static fallback.
- **Accessibility**: `prefers-reduced-motion` disables Lenis, magnetic/tilt, scrubs and view transitions. Animated elements reserve their space, so no layout shift.

## Animate UI icons
`src/components/animate-ui/` follows the [Animate UI icons](https://animate-ui.com/docs/icons) API: `<Bell animateOnHover />`, `<AnimateIcon animateOnHover asChild>…</AnimateIcon>`, and the props `animation`, `animate`, `animateOnHover/Tap/View`, `speed`, `delay`, `loop`, `loopDelay`, `size`, etc. 47 Lucide-style icons live in `icons/` (one file each) and are exported from `icons/index.js`.
- `MIcon` replaces 116 Material Symbols across the UI (header, hero, tools, certificates, profile, modals). An icon animates when its own button, link or label is hovered, focused or tapped, so every control gets a micro-interaction. Icons with no match, and the filled star and fire glyphs, stay Material.
- Presets per icon (`ring`, `pop`, `spin`, `fly`, `flicker`, `nudge-*`, …) plus the generic `path` and `path-loop` draw animations. Reduced motion disables them.
- `@` aliases `src/`, and `@animate-ui/react/icons` points at `icons/icon.jsx` (see `vite.config.js`).

## Honest limits
- **The Animate UI icons are my own implementation of its API, not the official files.** Their docs only offer a shadcn CLI install and I couldn't reach their registry here. The paths are Lucide's, but the animations are generic presets, not the official per-icon ones. For the official versions run `npx shadcn@latest add @animate-ui/icons-lucide-bell` (any name from their list); the files land at `src/components/animate-ui/icons/` and replace mine. This needs a `components.json` pointing `@` to `src`, and `lucide-react` and `typescript` installed if the CLI asks.
- The exports only draw the *Personal Information* profile tab. Academic, Security, Billing and Notifications tabs are composed by me from the same tokens (`profile/TabPanels.jsx`).
- The footer export had a paste bug (hero chips in place of the email input); it is now a real newsletter form.
- Icons are Material Symbols (as in the Stitch exports) for fidelity, not `lucide-react`.
- There is no backend: profile, enrolments and XP live in memory (theme persists in `localStorage`).
- This was verified by bundling, undefined-name checks and server-rendering both themes and both routes. I could not run `npm install` or a browser here, so run `npm run dev` and eyeball motion timing first.
