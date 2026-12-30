# Saltmarsh design system: design tokens

Exported from the Figma file by the Fundational plugin (version 1, 2026-12-29). Every name is the Figma name: `background/brand/default` in Figma is `--background-brand-default` here and `{mode.background.brand.default}` in tokens.json.

## Files
- `tokens.css`: CSS custom properties, text style classes, effects and gradients. Import it once, at the root of the app.
- `tokens.json`: the same tokens in the DTCG format, for Style Dictionary, Tokens Studio or your own build (Tailwind, iOS, Android). Aliases are kept as `{references}`; every mode's value is in `$extensions["com.fundational"].modes`.
- `manifest.json`: brands, themes, breakpoints and the selectors to use.
- `CHANGELOG.md`: what changed since the previous export.

## Brands, themes, breakpoints
- Brands: set `data-brand` on the root element (`[data-brand="saltmarsh"]`, `[data-brand="kite"]`). The first brand is also the default.
- Dark mode: `data-theme="dark"` on the root element. Light is the default.
- A section in another brand (a partner's card): set both `data-brand` and `data-theme` (the page's theme) on it. One theme per page: a band that stands out uses `--background-brand-strong`, not a dark theme inside a light page.
- Breakpoints: the responsive values switch by media query (Tablet (max-width: 1023px), Mobile (max-width: 511px)), except the sizes inside the page (type sizes, line heights, letter spacing, margins, gutters, section gaps), which grow smoothly from one breakpoint's width to the next (Mobile 360px, Tablet 768px, Desktop 1440px): exactly Figma's values at those widths, in proportion in between (`--fluid-*` in tokens.css; a browser without CSS trigonometry keeps the stepped values); `data-breakpoint="tablet"` (or desktop, mobile) on an element gives it and what it holds that breakpoint's values, as a frame pinned to a mode in Figma.

## Use the semantic tokens
Style components with the semantic tokens (`--background-*`, `--foreground-*`, `--border-*`, `--surface-*`, `--space-*`, `--radius-*`, the `.text-*` classes, `--effect-*`). The primitives (`--color-*`) and the `mapped-*` routing exist so that brands and themes switch; don't use them directly.

## Components
`components.json` lists every component with the same names as Figma: its properties (variant axes, booleans, texts, swaps, slots), its anatomy (parts and nested components) and, per variant, what differs from the default. `components/<name>.css` has the look of every variant, made of the tokens above: the component is `.<name>`, a part is `.<name>__<part>`, variant axes are data attributes (`data-style="solid"`, the exact values are in components.json), Hovered / Pressed / Focused / Disabled are `:hover` / `:active` / `:focus-visible` / `:disabled`, other states `data-state`. Write the markup and the behaviour once (keyboard, focus, ARIA: see each component's description); the look follows every export. `_parts / …` are the building blocks other components use. Icons are Lucide (lucide.dev), by the names in the swaps; colour them with `currentColor`.

## Updating
Replace these files with a new export. Changed values update everywhere on their own; read CHANGELOG.md for anything removed or added.

## Not exported
Image styles (Placeholder / Light, Placeholder / Dark, Avatar/female-1, Avatar/female-2, Avatar/female-3, Avatar/female-4, Avatar/male-1, Avatar/male-2, Avatar/male-3, Avatar/male-4, Photo / Sign in, Photo / Hero, Photo / Booking, Photo / Card 1, Photo / Card 2, Photo / Card 3): photos and placeholders, not tokens.

## AI agents
`AGENTS.md` is the guide for AI agents (and people) building with this system: how brands, themes and breakpoints work, the rules, which text goes on which fill, spacing and layout, every token with its values and use, and every component with its properties. Put it where your agent reads its instructions (the project's AGENTS.md or CLAUDE.md, or attach it to the chat).
