# Saltmarsh design system: guide for AI agents

Generated from the Figma file by the Fundational plugin (export version 1, 2026-12-30). Read it before you build a screen, a component or a page with this design system, in Figma (Plugin API, MCP) or in code. Every name below is the exact name in the file; the CSS names are the ones in `tokens.css`. Export again after the file changes: this guide follows it.

Files next to this one: `tokens.css` (CSS custom properties and `.text-*` classes), `tokens.json` (DTCG tokens with every mode), `components.json` (every component: properties, anatomy, variants), `components/<name>.css`, `manifest.json` (brands, themes, breakpoints, selectors).

## Start here

Read this summary and sections 1 to 8 before you build (about 356 lines). Sections 9 (every token, with its values and use) and 10 (every component, part and icon, with exact property names) are a reference: search them by name when you need one, don't read them through. Section 11 (library keys) is only for a file that uses this design system as a library.

- **A component for what is one, your own block for the rest** (rule 1, sections 7 and 10): a button, field, checkbox, badge or navigation is always its component (set its variants, booleans, texts and swaps, exact names, prefixes included; never detach it; texts inside nested parts are set on those parts). Content no component is (a flight result, a fare with its benefits) you design yourself from tokens and text styles, with components inside. Cards of one family sit `space/8` to `space/16` apart, not a gutter.
- **Only tokens and styles** (rules 2, 3): colours from `mode`, numbers from `space/*`, `radius/*`, `size/*`, `layout/*`, text styles, effect styles. Never a hidden variable, never a raw value.
- **Text on a fill** follows the pairings (section 3); surfaces go with their Elevation style.
- **A screen** (sections 4, 8): one frame per breakpoint with its brand, theme and breakpoint modes set, the `Grid / Responsive` grid style, every multi-column row a grid on the layout's columns with the gutter between.
- **Only the screen clips** (rule 10): `clipsContent = true` on the screen's main frame, `false` on every frame inside it.
- **One brand Solid action per view, Medium size, a visible label on every field, 24 px targets** (rules 5 to 8).
- **Patterns** (section 7): app or marketing page, panels, fields, form actions, tables, components that are already cards, navigation, statuses.
- **The Figma API details** (section 8): finding a component on its page, setting modes, binding variables and styles. **In a file that uses this design system as a library**, nothing is local: import by key (section 8, In a file that uses the library; keys in sections 10 and 11).

## 1. How the system is organised

| Collection | Modes | What it holds |
|---|---|---|
| `_primitives` | Value | Raw colour ramps and numbers. Hidden: never use them directly. |
| `brand` | Saltmarsh, Kite | One mode per brand: routes every token to that brand's colours, fonts and corners. Only the font variables are for direct use. |
| `mode` | Light, Dark | The colour tokens you apply: Light and Dark. |
| `scale` | Value | Spacing, radius, icon, border and target sizes. One value for every brand. |
| `responsive` | Desktop, Tablet, Mobile | Values that change per breakpoint: layout widths, margins, gutters, section gaps, type sizes. |

- **Brands:** Saltmarsh (default), Kite. In Figma, set the `brand` collection's mode on a frame to show it in another brand; in code, `data-brand="<slug>"` on the root (or on a section).
- **Themes:** Light, Dark. In Figma, set the `mode` collection's mode on a frame; in code, `data-theme="dark"`. Never draw a separate dark version with other tokens: the same tokens switch.
- **Breakpoints:** Desktop 1440 px, Tablet 768 px, Mobile 360 px. In Figma, set the `responsive` collection's mode on each screen frame; in code, the media queries in tokens.css (Tablet (max-width: 1023px), Mobile (max-width: 511px)); type sizes, line heights, letter spacing, margins, gutters and section gaps grow smoothly between those widths in code (exactly the Figma values at each width), so never write your own media queries for them.
- A mode set on a frame applies to everything inside it, components included. Set the theme on the screen frame; the one part pinned inside it is a band on `background/brand/strong`, always to Light (section 7). Never pin a part of a Light screen to Dark.

## 2. Rules (always)

1. **A component for what is one; the system's rules for the rest.** When the thing is a component, use that component: a button is the Button, a field is its input, a checkbox is the Checkbox, a status is a Badge, a person is an Avatar, the page's top bar is the Navigation bar. Set its variant properties, booleans, texts and swaps; never detach it, never restyle its layers. **When no component is that thing** (a flight result, a fare with its benefits, a ticket, a seat map), build it yourself from the tokens, text styles, surfaces and effects, with real components inside it (its buttons, badges, icons). Don't squeeze it into a near-miss component (a flight as a Radio card, a fare table as a List) when your own block reads better: design first, then make every value a token. Section 7 has how to build such a block.
2. **Every value is a token.** Fills and strokes: a colour token from `mode`. Padding and gaps: `space/*` (or `layout/*` for page-level spacing). Corners: `radius/*`. Icon sizes: `size/icon/*` (bind the width; the height follows). Border widths: `size/border/*`. Text: a text style. Shadows and blurs: an effect style. No raw hex, no raw numbers, except 0.
3. **Never use hidden variables.** Nothing from `_primitives` (`color/*`, `size/*`), no `color/*` routing in `brand`. They exist so brands and themes can switch; a design bound to them stops switching.
4. **Keep the pairings** (section 3). Every text token is checked for contrast against the fills it is paired with, in every brand and both themes. Text on a solid fill uses that fill's `on-*` token; text on a tint uses the role's `foreground/*/default`. Another combination is not checked and may fail.
5. **One main action per view.** One brand Solid button (the primary action) per screen or dialog; other actions are Outline, Ghost or Tonal. On a brand or strong fill the action is the Neutral Solid or an Inverse button.
6. **Size follows the control's role, then the device.** On Desktop app screens (a mouse), Small for controls that repeat or support the content: toolbars and button groups, actions on every row or card (the ⋯ menu, row buttons), filter chips, segmented controls and tabs above a list or table, pagination, icon buttons in headers, dense tables and lists (14 px text, 24 px targets, WCAG AA). Medium for form fields (inputs, selects, pickers: people type and read in them), the screen's one main action, and dialog and form footers. Tablet and Mobile (touch): Medium for everything (44 px targets; a field under 16 px makes iPhones zoom in). Marketing pages: Medium, Large for touch-first hero actions. Keep one size per row of controls.
7. **Use the variant that means it.** `State` (Hovered, Pressed, Active, Focus visible (the focus ring: never typing; Focused or Keyboard focus in files generated before 2026-12-24), Disabled, Error) is for showing a state; a screen at rest uses Enabled. Inputs show a value with `Filled = True`. A popup panel is shown with the `Dropdown` boolean. **Someone typing in a field, or a field with its list or calendar open, is `State = Active`** (the caret, the focus border and its halo). In fields the keyboard ring is `State = Keyboard focus` (older files: `Focused`): only when someone reaches the field with the Tab key, before typing; never use it to show typing. On buttons and other controls `Focused` is that same keyboard ring.
8. **Accessibility is part of the design.** Every clickable icon sits in a box of at least 24 x 24 (`size/target/min`; 44 for touch, `size/target/touch`). Every field keeps a visible label (a placeholder is not a label). An error says what went wrong in text, not only in colour. Decorative lines and colours (`*/decorative`) never mark an interactive edge or a state.
9. **Auto layout everywhere.** Frames hug or fill; no absolute positions except overlays (badges on avatars, floating buttons). Strokes are inside the frame and don't take space.
10. **Clip the screen, nothing inside it.** The screen's main frame (the top-level frame, one per breakpoint) clips: `clipsContent = true`. Every frame inside it doesn't: Figma clips new frames by default (`figma.createFrame()`, `figma.createAutoLayout()`), so set `clipsContent = false` on each one (bands, rows, cards, wrappers). Clipping cuts off shadows (the Elevation effects), focus rings, outside borders and anything that hangs over an edge. Clip only what must be cut: a photo or image area with rounded corners, a scroll area.
11. **Respect the layout grid.** Every screen frame shows the grid style, and every multi-column row is a grid on the layout's columns, each part spanning whole columns (section 4, The layout grid). No fixed widths for page columns.
12. **Text on a photo** is white (`foreground/neutral/static-white`) over the `Scrim / Bottom` paint style (`Scrim / Top` for a bar or logo at the top), so it stays readable on any image.

## 3. Colour pairings

| On this fill | Text and icons | Lines on it |
|---|---|---|
| `surface/page`, `surface/canvas`, `surface/resting`, `surface/raised`, `surface/floating` | `foreground/neutral/default`, `foreground/neutral/muted`, `foreground/brand/default` | `border/neutral/default`, `border/neutral/subtle`, `border/neutral/divider` |
| `background/brand/default`, `background/brand/hovered`, `background/brand/pressed` | `foreground/brand/on-brand` | `border/brand/on-solid` |
| `background/brand/subtle`, `background/brand/moderate`, `background/brand/alpha-default`, `background/brand/alpha-hovered`, `background/brand/alpha-pressed` | `foreground/brand/default`, `foreground/neutral/default` | `border/brand/default` |
| `background/brand/strong` | `foreground/brand/on-strong`, `foreground/neutral/on-strong` |  |
| `background/brand/strong-hovered`, `background/brand/strong-pressed` | `foreground/brand/on-strong` |  |
| `background/danger/default`, `background/danger/hovered`, `background/danger/pressed` | `foreground/danger/on-danger` | `border/danger/on-solid` |
| `background/danger/subtle`, `background/danger/moderate`, `background/danger/alpha-default`, `background/danger/alpha-hovered`, `background/danger/alpha-pressed` | `foreground/danger/default`, `foreground/neutral/default` | `border/danger/default` |
| `background/danger/strong` | `foreground/danger/on-strong`, `foreground/neutral/on-strong` |  |
| `background/warning/default`, `background/warning/hovered`, `background/warning/pressed` | `foreground/warning/on-warning` | `border/warning/on-solid` |
| `background/warning/subtle`, `background/warning/moderate`, `background/warning/alpha-default`, `background/warning/alpha-hovered`, `background/warning/alpha-pressed` | `foreground/warning/default`, `foreground/neutral/default` | `border/warning/default` |
| `background/warning/strong` | `foreground/warning/on-strong`, `foreground/neutral/on-strong` |  |
| `background/success/default`, `background/success/hovered`, `background/success/pressed` | `foreground/success/on-success` | `border/success/on-solid` |
| `background/success/subtle`, `background/success/moderate`, `background/success/alpha-default`, `background/success/alpha-hovered`, `background/success/alpha-pressed` | `foreground/success/default`, `foreground/neutral/default` | `border/success/default` |
| `background/success/strong` | `foreground/success/on-strong`, `foreground/neutral/on-strong` |  |
| `background/info/default`, `background/info/hovered`, `background/info/pressed` | `foreground/info/on-info` | `border/info/on-solid` |
| `background/info/subtle`, `background/info/moderate`, `background/info/alpha-default`, `background/info/alpha-hovered`, `background/info/alpha-pressed` | `foreground/info/default`, `foreground/neutral/default` | `border/info/default` |
| `background/info/strong` | `foreground/info/on-strong`, `foreground/neutral/on-strong` |  |
| `background/accent/default`, `background/accent/hovered`, `background/accent/pressed` | `foreground/accent/on-accent` | `border/accent/on-solid` |
| `background/accent/moderate`, `background/accent/alpha-default`, `background/accent/alpha-hovered`, `background/accent/alpha-pressed` | `foreground/accent/default`, `foreground/neutral/default` | `border/accent/default` |
| `background/neutral/strong-default`, `background/neutral/strong-hovered`, `background/neutral/strong-pressed` | `foreground/neutral/on-strong` | `border/neutral/on-solid` |
| `background/neutral/subtle`, `background/neutral/moderate`, `background/neutral/alpha-default` | `foreground/neutral/default`, `foreground/neutral/muted` | `border/neutral/default` |
| `background/inverse/default`, `surface/inverse/default` | `foreground/inverse/default`, `foreground/inverse/muted` | `border/inverse/default` |
| `background/elevated/default` | `foreground/elevated/on-elevated` | `border/neutral/elevation` |
| `surface/glass/default` | `foreground/neutral/default` | `border/glass/default` |
| `surface/glass/strong` | `foreground/neutral/default` | `border/glass/default` |
| `background/disabled` | `foreground/disabled` | `border/disabled` |

Surfaces and elevation go together: `surface/resting` + the `Elevation/Resting` effect style, `surface/raised` + the `Elevation/Raised` effect style, `surface/floating` + the `Elevation/Floating` effect style. Resting for cards on the page, raised for things lifted above them, floating for menus, popovers and dialogs. Glass is for photos and colour only: `surface/glass/default` with `border/glass/default` and the `Glass` effect style (glass buttons, cards and panels); `surface/glass/strong` for bars that stay on screen while content scrolls under them (a navigation bar, a sticky header), with the same rim and effect.

## 4. Layout and spacing

| Token | Desktop / Tablet / Mobile | Use |
|---|---|---|
| `layout/width` | 1440 / 768 / 360 | Total viewport width, changes automatically per breakpoint mode. |
| `layout/height` | 1024 / 1024 / 812 | Viewport height, changes per breakpoint. |
| `layout/min-width` | 1024 / 512 / 320 | The narrowest viewport this breakpoint covers (also the Modal and Drawer minimum). |
| `layout/max-width` | 1920 / 1023 / 511 | The widest viewport this breakpoint covers (also the Modal and Drawer maximum). |
| `layout/container-min-width` | 896 / 448 / 288 | Minimum content container width. Constrain frames to this minimum. |
| `layout/container-max-width` | 1792 / 959 / 479 | Maximum content container width. Centre the container and cap it at this value. |
| `layout/gutter` | 32 / 24 / 16 | Gap between columns: the layout grid gutter, the gap of grid auto layout rows and between page columns and separate panels (not between cards of one family: space/8 to 16). |
| `layout/margin` | 64 / 32 / 16 | Horizontal page margin. Use as left/right padding on the page frame. |
| `layout/col-width` | 80 / 37 / 70 | Calculated single column width, useful for sizing components to a column span. |
| `layout/section/gap-sm` | 48 / 40 / 32 | Small section gap: the space inside a page, between a section's title and its content, between groups of a form or a settings page, and at the top and bottom of an app page's body (Desktop 48px · Tablet 40px · Mobile 32px). |
| `layout/section/gap-md` | 80 / 56 / 40 | Medium section gap: separates primary content sections (Desktop 80px · Tablet 56px · Mobile 40px). Use for typical page section rhythm. |
| `layout/section/gap-lg` | 128 / 80 / 56 | Large section gap: for hero-to-content or prominent section breaks (Desktop 128px · Tablet 80px · Mobile 56px). Use when sections need strong visual breathing room. |
| `layout/section/gap-xl` | 160 / 96 / 64 | Extra-large section gap: for landing page hero areas and marketing layouts (Desktop 160px · Tablet 96px · Mobile 64px). Use sparingly: one per page at most. |
| `layout/panel-padding` | 64 / 40 / 24 | Panel padding: the inside of a page-level panel or band, such as a call to action or a newsletter card (Desktop 64px · Tablet 40px · Mobile 24px). |

A page screen: one frame per breakpoint at `layout/width` (min height `layout/height`), its responsive mode set to that breakpoint, auto layout vertical. Full-width bands pad their sides with `layout/margin`; their content sits in a container capped at `layout/container-max-width`, centred. Columns are `layout/gutter` apart. Sections are `layout/section/gap-md` apart (`gap-lg` around the hero and big breaks); inside a section, its title and its content are `layout/section/gap-sm` apart. A coloured band or panel pads its inside with `layout/panel-padding`. Bind `layout/breakpoint` to the Breakpoint property of a Navigation bar or Footer instance, so it follows the frame's mode.

### The layout grid

Apply the `Grid / Responsive` grid style to every screen frame (`await frame.setGridStyleIdAsync(style.id)`): its columns, gutter and margin follow the frame's responsive mode. (`Grid / Desktop`, `Grid / Tablet`, `Grid / Mobile` are the same grid fixed to one breakpoint.)
**Everything inside the margins lines up with the columns.** Build every row that has more than one column as a grid auto layout, never as a row of fixed widths:

- the row: `row.layoutMode = 'GRID'`, `row.gridColumnCount` = the breakpoint's columns (Desktop 12, Tablet 12, Mobile 4; Figma can't bind the count to `layout/columns`, so set it per breakpoint), `row.gridColumnSizes` = that many `{ type: 'FLEX', value: 1 }`, `row.gridColumnGap` and `row.gridRowGap` both bound to `layout/gutter` for page columns and separate panels (`row.setBoundVariable('gridColumnGap', gutter)`), or to `space/12` (8 to 16) for a row of cards of one family (section 4, spacing), then `row.gridRowCount` = the number of rows **before** `row.gridRowSizes` = that many `{ type: 'HUG' }` (setting the sizes first throws); the row fills the width between the margins;
- each child: `child.setGridChildPosition(row, column)` (0-based), `child.gridColumnSpan = n`, then `child.layoutSizingHorizontal = 'FILL'`;
- cards of one height in a row: the tallest hugs its content (`layoutSizingVertical = 'HUG'`), the others `'FILL'` (all of them on FILL collapses the row);
- once the cells are in: `row.layoutSizingVertical = 'HUG'`. Switching a frame to GRID makes its height fixed (100 px), so without this the content spills out and the next section draws over it.

A component's own width (a List or a card is 360 by default) never decides a column: put it in a grid cell and let it fill.

| Common layout | Desktop (12) | Tablet (12) | Mobile (4) |
|---|---|---|---|
| A side menu and the content | 3 + 9 | 3 + 9 | stacked: 4 each |
| Two cards per row | 6 + 6 | 6 + 6 | 4 (one per row) |
| Three cards per row | 4 + 4 + 4 | 4 + 4 + 4 | 4 (one per row) |
| Four stats per row | 3 + 3 + 3 + 3 | 3 + 3 + 3 + 3 | 4 (one per row) |
| A form and its summary (checkout, booking) | 8 + 4 | 8 + 4 | stacked: 4 each, the summary after the form |
| A form or reading column | 8, starting at column 3 | 8, starting at column 3 | 4 (full width) |

Inside components and panels use `space/*`: 4 to 8 between a label and its control or an icon and its text, 12 to 16 between related items and inside small cards, 24 inside cards and panels. Between page columns and separate panels (a list of results and its summary, a form and its order summary, the cards of a dashboard): `layout/gutter`, both ways (so they sit on the columns). **Between cards of one family** (a row of dates, a list of results, plans or fares side by side, a set of options): `space/8` to `space/16`, `space/12` to start with, also when that row is a grid: they belong together, and a gutter between them makes them read as separate panels. A family row whose count doesn't divide the page columns (7 dates on 12 columns) gets its own grid of that many equal columns, at that gap, filling its page column. Between groups of a page (title, stats, a row of cards, a table): `layout/section/gap-sm`; an app page's body starts and ends `layout/section/gap-sm` from the navigation and the bottom. A group's own title to its content (cards, a list, a table): `space/16`. `layout/section/gap-md` and `gap-lg` are for the bands of a marketing page, not inside an app page. It changes with the breakpoint by itself: never set a different `space/*` per breakpoint.

| Token | Value | Use |
|---|---|---|
| `space/2` | 2 | 2px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/2. |
| `space/4` | 4 | 4px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/4. |
| `space/6` | 6 | 6px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/6. |
| `space/8` | 8 | 8px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/8. |
| `space/10` | 10 | 10px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/10. |
| `space/12` | 12 | 12px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/12. |
| `space/16` | 16 | 16px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/16. |
| `space/20` | 20 | 20px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/20. |
| `space/24` | 24 | 24px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/24. |
| `space/32` | 32 | 32px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/32. |
| `space/40` | 40 | 40px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/40. |
| `space/48` | 48 | 48px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/48. |
| `space/56` | 56 | 56px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/56. |
| `space/64` | 64 | 64px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/64. |
| `space/80` | 80 | 80px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/80. |
| `space/96` | 96 | 96px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/96. |
| `space/128` | 128 | 128px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/128. |
| `space/160` | 160 | 160px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/160. |
| `space/192` | 192 | 192px spacing: use for padding, gap, and margin in components and layout frames. Aliases size/192. |
| `radius/none` | 0 | Corner radius step "none": 0px, the same for every brand. |
| `radius/xs` | 4 | Corner radius step "xs": 4px, the same for every brand. |
| `radius/sm` | 8 | Corner radius step "sm": 8px, the same for every brand. |
| `radius/md` | 12 | Corner radius step "md": 12px, the same for every brand. |
| `radius/lg` | 16 | Corner radius step "lg": 16px, the same for every brand. |
| `radius/xl` | 24 | Corner radius step "xl": 24px, the same for every brand. |
| `radius/full` | 9999 | Corner radius step "full": 999px, the same for every brand. |
| `radius/card` | 12 | Card corner radius of the brand: follows the brand mode (Sharp, Balanced or Rounded roundness). Use it for cards and card-like containers you build yourself. |
| `size/icon/xs` | 16 | Icon size, 16px: icons in Small inputs and dense rows. |
| `size/icon/sm` | 20 | Icon size, 20px: icons in Medium inputs, buttons and rows. |
| `size/icon/md` | 24 | Icon size, 24px: icons in Large controls. |
| `size/icon/lg` | 32 | Icon size, 32px: feature icons and empty states. |
| `size/border/thin` | 1 | Stroke width, 1px: every border and divider. |
| `size/border/thick` | 2 | Stroke width, 2px: the Active line of Filled and Underlined fields, selected indicators. |
| `size/border/heavy` | 4 | Stroke width, 4px: the pull quote line and other bold accents. |
| `size/target/min` | 24 | Smallest target, 24px (WCAG 2.5.8): pointer screens. |
| `size/target/touch` | 44 | Touch target, 44px: phones and tablets. |

Cards and card-like containers you build use `radius/card`: it follows each brand's roundness. The components already carry their brand corners.

## 5. Typography

- **Display**: Hero headlines on landing and marketing pages, big numbers. One per screen.
- **Heading**: Page, section and card titles. Marketing and reading pages: 2XL / XL for page titles, LG / MD for sections. App pages: SM for the page title, XS for sections, Body/LG Strong for cards and panels (section 7, App page).
- **Body**: Running text and UI text. MD is the default; SM for secondary text and dense UI; LG for lead paragraphs; XS for captions.
- **Button**: Button and link labels (the components already use them).
- **Label**: Form labels and small UI labels (the components already use them).
- **Strong** styles are the same size in the brand's strong weight: titles and emphasis. **Underline** styles are for links in running text.

| Text style | CSS class | Size (Desktop / Tablet / Mobile) |
|---|---|---|
| `Display/LG` | `.text-display-lg` | 95 / 69 / 49 |
| `Display/LG Strong` | `.text-display-lg-strong` | 95 / 69 / 49 |
| `Display/MD` | `.text-display-md` | 76 / 57 / 43 |
| `Display/MD Strong` | `.text-display-md-strong` | 76 / 57 / 43 |
| `Heading/2XL` | `.text-heading-2xl` | 61 / 48 / 37 |
| `Heading/2XL Strong` | `.text-heading-2xl-strong` | 61 / 48 / 37 |
| `Heading/XL` | `.text-heading-xl` | 49 / 40 / 32 |
| `Heading/XL Strong` | `.text-heading-xl-strong` | 49 / 40 / 32 |
| `Heading/LG` | `.text-heading-lg` | 39 / 33 / 28 |
| `Heading/LG Strong` | `.text-heading-lg-strong` | 39 / 33 / 28 |
| `Heading/MD` | `.text-heading-md` | 31 / 28 / 24 |
| `Heading/MD Strong` | `.text-heading-md-strong` | 31 / 28 / 24 |
| `Heading/SM` | `.text-heading-sm` | 25 / 23 / 21 |
| `Heading/SM Strong` | `.text-heading-sm-strong` | 25 / 23 / 21 |
| `Heading/XS` | `.text-heading-xs` | 20 / 20 / 20 |
| `Heading/XS Strong` | `.text-heading-xs-strong` | 20 / 20 / 20 |
| `Body/LG` | `.text-body-lg` | 18 / 18 / 18 |
| `Body/LG Underline` | `.text-body-lg-underline` | 18 / 18 / 18 |
| `Body/LG Strong` | `.text-body-lg-strong` | 18 / 18 / 18 |
| `Body/LG Strong Underline` | `.text-body-lg-strong-underline` | 18 / 18 / 18 |
| `Body/MD` | `.text-body-md` | 16 / 16 / 16 |
| `Body/MD Underline` | `.text-body-md-underline` | 16 / 16 / 16 |
| `Body/MD Strong` | `.text-body-md-strong` | 16 / 16 / 16 |
| `Body/MD Strong Underline` | `.text-body-md-strong-underline` | 16 / 16 / 16 |
| `Body/SM` | `.text-body-sm` | 14 / 14 / 14 |
| `Body/SM Underline` | `.text-body-sm-underline` | 14 / 14 / 14 |
| `Body/SM Strong` | `.text-body-sm-strong` | 14 / 14 / 14 |
| `Body/SM Strong Underline` | `.text-body-sm-strong-underline` | 14 / 14 / 14 |
| `Body/XS` | `.text-body-xs` | 12 / 12 / 12 |
| `Body/XS Strong` | `.text-body-xs-strong` | 12 / 12 / 12 |
| `Button/LG` | `.text-button-lg` | 18 / 18 / 18 |
| `Button/LG Underline` | `.text-button-lg-underline` | 18 / 18 / 18 |
| `Button/MD` | `.text-button-md` | 16 / 16 / 16 |
| `Button/MD Underline` | `.text-button-md-underline` | 16 / 16 / 16 |
| `Button/SM` | `.text-button-sm` | 14 / 14 / 14 |
| `Button/SM Underline` | `.text-button-sm-underline` | 14 / 14 / 14 |
| `Label/MD` | `.text-label-md` | 16 / 16 / 16 |
| `Label/SM` | `.text-label-sm` | 14 / 14 / 14 |

Apply the text style to every text layer (in Figma, `setTextStyleIdAsync`; in code, the `.text-*` class). Never set a font, size or line height by hand: the styles follow each brand's fonts and every breakpoint.

## 6. Effects and paint styles

- `Glass`: with surface/glass/default and border/glass/default: glass buttons, badges, icon tiles, cards and panels over photos; also the blur behind Tonal buttons and the Segmented control track (CSS `--effect-glass`).
- `Elevation/Resting`: with surface/resting: cards on the page (CSS `--effect-elevation-resting`).
- `Elevation/Raised`: with surface/raised: lifted cards, sticky bars, hovered cards (CSS `--effect-elevation-raised`).
- `Elevation/Floating`: with surface/floating: menus, popovers, dialogs, toasts (CSS `--effect-elevation-floating`).
- `Elevation/Overlay` (CSS `--effect-elevation-overlay`).
- `Button/Highlight` (CSS `--effect-button-highlight`).
- `Blur / Subtle` (CSS `--effect-blur-subtle`).
- `Blur / Default` (CSS `--effect-blur-default`).
- `Blur / Strong` (CSS `--effect-blur-strong`).
- `Glass / Floating` (CSS `--effect-glass-floating`).
- `Glass / Resting` (CSS `--effect-glass-resting`).
- `_Focus/Default` (CSS `--effect-focus-default`).
- `_Focus/Inverse` (CSS `--effect-focus-inverse`).
- `_Focus/Elevated` (CSS `--effect-focus-elevated`).
- `_Focus/Danger` (CSS `--effect-focus-danger`).
- `_Field/Active` (CSS `--effect-field-active`).
- `_Field/Hovered` (CSS `--effect-field-hovered`).
- `_Field/Error` (CSS `--effect-field-error`).
- `Scrim / Bottom` (paint style): under white text at the bottom of a photo.
- `Scrim / Top` (paint style): under a bar, logo or icons at the top of a photo.
- `Placeholder / Light` (paint style): an image placeholder.
- `Placeholder / Dark` (paint style): an image placeholder under white text.
- `Scrim / Top and bottom` (paint styles).
- `Avatar/female-1`, `Avatar/female-2`, `Avatar/female-3`, `Avatar/female-4`, `Avatar/male-1`, `Avatar/male-2`, `Avatar/male-3`, `Avatar/male-4` (paint styles: portrait photos for the Avatar component (Type Image)).
- `Photo / Sign in`, `Photo / Hero`, `Photo / Booking`, `Photo / Card 1`, `Photo / Card 2`, `Photo / Card 3` (paint styles: photos the preview screens use: fill an image area with one).

## 7. Patterns

- **App page or marketing page.** An app page (settings, dashboards, lists, forms): the page title in `Heading/SM Strong`, a line under it in `Body/SM` (Desktop) or `Body/MD` with `foreground/neutral/muted`, section titles in `Heading/XS Strong`, card and panel titles in `Body/LG Strong` (the type scale’s headings grow with the brand’s ratio; an app page reads calm at these steps), on `surface/canvas` with cards. A marketing or reading page: `Display` or `Heading/2XL` for the hero, `Heading/XL` / `LG` for sections, on `surface/page`.
- **A section of a form or a settings page** (a panel): a frame with `surface/resting`, the `Elevation/Resting` effect style, `radius/card`, `space/24` padding and gap; its title (`Heading/XS Strong`) and a line in `Body/SM` muted on top, a Divider under them. Side by side, panels are cells of the page grid (`layout/gutter` apart); stacked in one column, `layout/gutter` apart too.
- **Components that are already a card** (their own fill, border or shadow and `radius/card`): Table default, Table mobile card, Card, Stat card, Chart card, Pricing card, Card image, Card reveal, Checkbox card, Radio card, Switch card, Comment thread. Place them straight on the page or in a grid cell, never inside a panel (two borders).
- **A table:** a Table already has its header row (a `_parts / Table header row`, outside the Rows slot: fill its own `Columns` slot with `_parts / Table header cell`s, one per column); its `Rows` slot takes `_parts / Table row` instances, each with its own `Columns` slot holding `_parts / Table cell` instances (one per column; the cell's `Type` decides what it shows, see Parts). Build each row's cells in an auto-layout frame first, each with `layoutSizingVertical = 'FILL'` (they fill the row's height, so a Badge sits in the middle like the text) and every text set, then move them into the row's Columns slot and the finished rows into the Rows slot, last; don't edit them after. Give every row's cells the same widths per column (the header's too). The `Table toolbar` (on in the Table) has filter chips `Filter 1` to `Filter 3` (exposed): set their labels; hide one by turning its layer off. On Mobile a table becomes a stack of `Table mobile card`s, one per row, each with `_parts / Table card field`s in its Fields slot.
- **A dialog over a screen** (to show it open): the Modal is the whole overlay (its scrim plus the centred dialog): make it the last child of the screen frame, `layoutPositioning = 'ABSOLUTE'`, at x 0 / y 0, resized to the frame (a structural size, not a token) with constraints STRETCH both ways; on Mobile use a Bottom sheet the same way (its sheet sits at the bottom). Fill its `Content` slot with the form (it grows with what you put in; keep a dialog short, and give the slot a `maxHeight` and `clipsContent` only when it must scroll). The dialog is the view now: its primary action is the one Brand Solid; the page behind keeps its own, dimmed.
- **Fields.** Stack them `space/16` apart; two fields side by side are `space/16` apart and each fills half; on Mobile they stack, each full width. An input with a label is a folder of versions: `<input> / Default label` (the label above the field, on its nested label instance: see Nested on each input) and `<input> / Floating label` (the label inside the field: its `✏️ Label` text; Style Outlined, Filled or Underlined). Use one version on a screen, never both; the choosing table names the folder. Help text under a field: turn on its `Feedback Message` boolean and set the nested Feedback part to the default type with your text. An error: `State = Error` (the message shows and is required).
- **A form's actions** go at its end, right-aligned, `space/8` apart: the secondary first, the primary last (Brand Solid, "Save changes"). On a page the secondary is Neutral Outline ("Cancel"); in a dialog or drawer keep the Cancel its footer ships. A long page can repeat them in a bar at the bottom of the screen.
- **Choice cards** (Radio card, Checkbox card) for options that are a title, a line and maybe a value (a plan, a delivery speed, an extra); richer options (a flight with its times and stops, a fare with its benefits) are your own blocks. One card per option, stacked in an auto layout column `space/12` apart (side by side: a grid row on the columns), under the section's title; they are already cards, so they sit on the page, not in a panel. Radio cards are one group (exactly one Selected); in code each is a labelled radio input of one group.
- **Choosing a button style.** Every style exists for a reason; pick by how much the action matters. Brand Solid: the one main action. Tonal: the second action beside it (it also reads on photos). Outline: an action that needs a clear edge (Cancel or Back on a page, a settings row's action). Ghost: the quietest (toolbars, actions repeated in rows, cards and tables). Every action but the main one is Neutral, so the brand colour marks what matters; Danger only for actions that delete or can't be undone. Strong (when the file has it) is a brand-coloured action that isn't the main one, mostly on marketing pages: never instead of Brand Solid, never on `background/brand/strong` (Inverse there). On photos and maps: Elevated or Glass.
- **A search or filter form on a page with its own main action** (a booking step, a results page): the form's button is Tonal or Outline; the step's own action (Continue, Pay) is the one Brand Solid.
- **Your own blocks** (no component is that thing: a flight result, a fare with its benefits, a booking summary, a ticket): a frame with auto layout, `clipsContent = false`. A card: `surface/resting` with the `Elevation/Resting` effect style, or `surface/page` with a 1 px `border/neutral/subtle` stroke (the outline of a box, all four sides; a single line between two areas, such as rows, a bar against the page or a footer, is `border/neutral/divider`); `radius/card`; padding `space/16` to `space/24`; gaps from `space/*`. Text: the text styles (a key figure such as a price or a time in a Heading style, labels in Body/SM with `foreground/neutral/muted`). Inside it, the real components for what they are: Button, Badge, Divider, icons (bind their width to `size/icon/*`). A block the user selects (a flight, a fare): show the selection with `border/brand/default` (1 px) and a filled `background/brand/subtle` or the role's alpha, plus a Radio or a check inside so it isn't colour alone; hovered `border/neutral/hovered`. Build it once, check it, then repeat it for the others.
- **Totals** (an order summary, an invoice): one row per amount, the label filling the row on the left (`Body/MD`, `foreground/neutral/muted`) and the amount at the end (`Body/MD`, right-aligned), rows `space/8` apart, a Divider before the total, the total in `Body/LG Strong`. Not a Description list: its values start at a label column, for details, not amounts.
- **A list of on / off settings:** Switches with their label and description, one per row, `space/16` apart, a Divider between rows.
- **A row with an action** (a setting with a button, a connected account): the text block (title in `Body/MD Strong`, a line in `Body/SM` muted) filling the row, the button (Neutral Outline, Medium) at the end, a status as a Badge (Tonal, Small) after the title.
- **The Navigation bar** keeps its own action (Sign up, Log in, a Primary action): it doesn't count against one main action per view. Its `Link 1` is the current page by default: set `Current` on the link of the page you draw, and on none when the page isn't one of its links (a landing page, a checkout, a settings page).
- **Questions and answers (FAQ):** an Accordion group (underline or outline) with Accordion items in its `Items` slot; an open item is `State = Active`, its answer in its `Content` slot; the others closed (`Enabled`).
- **A coloured band** (a call to action, a quote) is a full-width frame inside the page: a brand band on `background/brand/strong` (titles `foreground/brand/on-strong`, text `foreground/neutral/on-strong`, the action an Inverse Solid button) or `background/brand/subtle` (the page's text tokens). Never a Dark-mode band inside a Light page: a band that should stand out is the brand strong one. **Pin a band on `background/brand/strong` to Light mode** (`setExplicitVariableModeForCollection` on the mode collection): that fill stays deep in both themes, while its on-strong texts, the Inverse action and any field on it switch with the theme and would stop reading in Dark. Pad it with `layout/panel-padding` and space it like a section (`layout/section/*`).
- **Texts that are not properties** (a Footer's column titles and links, a drawn chart's labels) are text layers inside the instance: find them by layer name and set `characters` (load the font first). Example copy in a component's default content (a chart's categories, a card's text) is only a placeholder: replace it.
- **Navigation:** the app's top navigation: Navigation bar; an app's side navigation: Sidebar; a menu of sub-pages inside a page (settings sections): List, Style Inset, with the current item Selected; sections of the same page: Tab.
- **Statuses** (On, Paid, Failed): a Badge of the matching role, Tonal, Small (as the Table and Stat card use). **Counts** on a tab or an icon: a Counter.
- **A person:** an Avatar, Type Image with a photo on its `Media` layer (an `Avatar/*` paint style), or Type Initials with the person's initials.

### Choosing a component

For what is one of these things. When your need isn't here, or the component would bend it out of shape, build your own block (Your own blocks, above) with components inside.

| When you need | Use | Not |
|---|---|---|
| A message about the whole page or app that stays until dismissed | Banner | Toast |
| A short confirmation after an action, gone by itself | Toast | Banner |
| A message about one part of the page (a form section, a card), next to it | Inline message | Banner |
| A status or category in words (Paid, Draft, New) | Badge | Chip |
| A number on something (unread, items) | Counter | Badge |
| Something the user can click to filter, a token they typed, or a suggestion | Chip | Badge |
| Pick one of 2 to 5 options, all visible | Radio group | Select |
| Pick one from a longer list | Select | Radio group |
| Pick one from a long list by typing | Combobox | Select |
| Pick several from a list | Multi-select | Select |
| Pick several of a few options, all visible | Checkbox group | Multi-select |
| A setting that takes effect at once (on / off) | Switch | Checkbox |
| A choice saved with the form (agree, include) | Checkbox | Switch |
| Change the mode or view of one area (List / Grid, Day / Week) | Segmented control | Tab |
| Move between sections of content on a page | Tab | Segmented control |
| Formatting or tool toggles (Bold, Italic, Align) | Toggle button group | Segmented control |
| Do something | Button | Link |
| Go somewhere (another page, a document) | Link | Button |
| Open a list of actions | Menu button | Select |
| A main action with a few related ones | Split button | Menu button |
| A blocking decision or a short task | Modal | Drawer |
| A dialog for a brand moment (sign in, welcome, an invitation, an upgrade) | Modal brand |  |
| A longer task beside the page, keeping it in view | Drawer | Modal |
| A panel from the bottom on a phone | Bottom sheet | Modal |
| Rich content or a few actions anchored to a control | Popover | Tooltip |
| A short text label for a control, on hover or focus (nothing to click inside) | Tooltip | Popover |
| Items with one main line each, read top to bottom | List | Table |
| Items compared across the same attributes (columns) | Table | List |
| Label and value pairs (details of one thing) | Description list | Table |
| Events in time order | Timeline | List |
| Sections that open and close in place | Accordion | Tab |
| Loading content whose layout is known | Skeleton | Spinner |
| A short wait or an action in progress, length unknown | Spinner | Progress bar |
| Progress of known length | Progress bar | Spinner |
| Nothing to show yet, with a way forward | Empty state | Inline message |
| General content: a title, text, media, actions | Card | Stat card |
| One number and its change | Stat card | Card |
| Two to four numbers on an overview | Stat group |  |
| A photo that links somewhere (a place, a product) | Card image | Card |
| A large link to a section or product, its photo shown on hover | Card reveal | Card image |
| A chart with a title and controls | Chart card | Card |
| The app's main navigation, at the top | Navigation bar | Sidebar |
| The app's main navigation, at the side, with many sections | Sidebar | Navigation bar |
| Where this page sits in a hierarchy | Breadcrumbs | Tab |
| Steps of one flow (checkout, onboarding) | Stepper | Tab |
| Pages of a long list or table | Pagination | Stepper |

These are families: a family can be one set per colour or intent (`Banner info`, `Badge success`, `Button / Text button / Neutral`) or per shape (`Skeleton item`, `Table default`): find the exact set in section 10.

## 8. Building a screen, step by step

1. Decide the breakpoints (usually all of Desktop, Tablet, Mobile) and make one frame per breakpoint, with its responsive mode, brand mode and theme set on the frame. Fill it with `surface/page` (reading pages) or `surface/canvas` (app screens made of cards).
2. Add the page structure as components: a Navigation bar or Sidebar, the content, a Footer. Use a component where the content is that thing (section 7, Choosing a component); build your own block where nothing is (section 7, Your own blocks), with components inside it.
3. Lay out with auto layout and the spacing tokens (section 4): page margins, container width, section gaps; every multi-column row as a grid on the layout's columns (section 4, The layout grid), with the grid style on the frame.
4. Fill in real content (texts, swaps, booleans). Hide what the content doesn't need through booleans; don't delete layers.
5. Check: every fill, stroke, number and text is a token or style; text sits on its paired fill; one primary action; targets 24 x 24 or larger; every breakpoint reflows (rows wrap or stack, nothing is cut).

### In Figma through the Plugin API or MCP

- Find a component set by its exact name (section 10), take the variant with `set.children.find(...)` or `createInstance()` on the default, then `instance.setProperties({ Size: 'Medium', ... })`. Boolean and text property keys carry an id suffix (`Label#12:0`): read them from `componentPropertyDefinitions`.
- Bind colours with `figma.variables.setBoundVariableForPaint(paint, 'color', variable)`, numbers with `node.setBoundVariable('paddingLeft', variable)` (also gaps, radii, stroke weights, width / height), text with `await node.setTextStyleIdAsync(style.id)`, effects with `await node.setEffectStyleIdAsync(style.id)`.
- Components live on the page named in section 10: `const pg = figma.root.children.find(p => p.name === 'Text input'); await pg.loadAsync();` then `pg.findOne(n => n.type === 'COMPONENT_SET' && n.name === 'Text input / Default label')`. Don't load every page: the file is large.
- Set modes with `frame.setExplicitVariableModeForCollection(collection, modeId)` (brand, theme, breakpoint); the collections and their mode ids come from `await figma.variables.getLocalVariableCollectionsAsync()` (`collection.modes`: `{ modeId, name }`).
- Find a variable by its name **and** its collection, and take only published ones (`!variable.hiddenFromPublishing`): a few names exist in two collections (`radius/card` is in `scale`, published, and in `brand`, hidden).
- A Navigation bar or Footer instance: set its `Breakpoint` to the frame's breakpoint (`instance.setProperties({ Breakpoint: 'Mobile' })`), then bind it so it follows the frame from then on: `instance.setProperties({ Breakpoint: { type: 'VARIABLE_ALIAS', id: variable.id } })` (the binding alone doesn't switch a variant placed through the API).
- A nested badge (in a table cell, a card) takes its colour from its set (`Badge success`, `Badge neutral`...): swap the nested instance to the role's set with `swapComponent(variant)`, keeping Style and Size.
- The screen's main frame: `clipsContent = true`. Every other frame you create: `frame.clipsContent = false` straight after creating it (Figma clips by default; rule 10).
- **A slot of an instance you placed** (a Modal's Content, a Table's Rows, a group's Options): build what goes in completely first, in an auto-layout frame of the slot's width (sizes set to Fill there, texts, variants), then remove the slot's default children and append yours, as the last step. Don't change content once it is in the slot: Figma doesn't apply sizes set there (a Text area set to Fill inside a Modal kept drawing at its default 320 px and cut its text).
- Load the fonts of the text styles you use (`figma.loadFontAsync(style.fontName)`) before you change text, including text inside instances, **and before you append, move or swap an instance that has text**: Figma lays its text out then ("unloaded font" otherwise). Loading every text style's font once at the start is simplest.
- A Checkbox, Radio or Switch sizes to its label. For a label that must wrap in a narrow column: set the instance to Fill, its `Text` and `Label` layers to Fill (`layoutSizingHorizontal = 'FILL'`) and the Label's `textAutoResize` to `'HEIGHT'`.
- Something with no property for it (one step too many in a Stepper, a navigation link you don't need): hide its layer inside the instance (`layer.visible = false`), never delete it.

### In a file that uses the library

When you build in another file with this design system enabled as a library, its pages, local variables and local styles are not in that file: the lookups above find nothing. Check first: if `figma.root.children` has no page named in section 10, you are in such a file. Then import everything by key (keys are in section 10 for components, parts and icons, and in section 11 for styles and variables):

- Components: `const set = await figma.importComponentSetByKeyAsync(key)` (a set), `await figma.importComponentByKeyAsync(key)` (a single component or an icon). Then as above: pick the variant, `createInstance()`, `setProperties`. For an icon swap, pass the imported icon's `id` as the swap value.
- Variables: `const v = await figma.variables.importVariableByKeyAsync(key)`, then bind it as above. Its collection, for the modes: `await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId)` (`collection.modes`), then `frame.setExplicitVariableModeForCollection(collection, modeId)`. Import one published variable of each collection you set a mode for: `brand` through `brand/name` (key `a5f147b986133bf5489d5343b9598d7c7e7b2695`), `mode` through `foreground/neutral/default` (key `e3305a9d5618941e0805bf39b0e5aebba1995257`), `responsive` through `layout/width` (key `58ec54cf42b4a1deb81b752f2de1393ab4b5fa6c`).
- Styles: `const s = await figma.importStyleByKeyAsync(key)`, then `setTextStyleIdAsync(s.id)`, `setEffectStyleIdAsync(s.id)`, `setFillStyleIdAsync(s.id)` or `setGridStyleIdAsync(s.id)`.
- Import each key once and keep the result: the same key imported twice gives the same node, but every import is a round trip.
- Parts (`_parts / ...`) aren't published, so they have no key. Place the component that holds one, take the nested instance's main component (`await nested.getMainComponentAsync()`) and its set (`main.parent`) for the other variants, and create more instances from those (table rows and cells, card fields, list items).
- "Component with key ... not found": the library was republished with a new component since this guide was made. Download the guide again; meanwhile find the component by name in the library (the MCP `search_design_system` tool returns its current key).
- Only published variables and styles exist in the library (section 9 lists those). Everything else in this guide is the same.

## 9. Token reference

Only the tokens you apply (published). Values: Light / Dark for colours, for the default brand (Saltmarsh; other brands switch through the brand mode).

### surface

| Token | CSS | Light / Dark | Use |
|---|---|---|---|
| `surface/canvas` | `--surface-canvas` | #fbfcfe / #0b0d13 | The canvas: the background behind cards and panels (app screens, dashboards, side areas). |
| `surface/floating` | `--surface-floating` | #ffffff / #1f2128 | Surface floating: menus, popovers, dialogs, toasts, floating windows. White in light mode, a lighter neutral in dark mode (the higher, the lighter). |
| `surface/glass/default` | `--surface-glass-default` | #ffffffbf / #111318a1 | Glass surface: see-through, for glass buttons, cards and panels over photos and colour. Light: white at 75%; dark: the neutral's dark shade (never the brand colour), its opacity set per brand so body text passes. Pair with border/glass/default and the Glass effect style. |
| `surface/glass/strong` | `--surface-glass-strong` | #ffffffe0 / #111318c2 | Glass surface, strong: a bar that stays on screen while content scrolls under it. Light: white at 88%; dark: the neutral's dark shade, a step more solid than the default. Pair with border/glass/default and the Glass effect style. |
| `surface/inverse/default` | `--surface-inverse-default` | #11131a / #e7ebf4 | Inverse surface (default): a dark panel in light mode, light in dark mode (tooltips, snackbars). |
| `surface/inverse/hovered` | `--surface-inverse-hovered` | #1f2129 / #d8dce5 | A row or area on an inverse panel on hover. |
| `surface/inverse/pressed` | `--surface-inverse-pressed` | #2e3139 / #c4c7d1 | A row or area on an inverse panel on press. |
| `surface/neutral/hovered` | `--surface-neutral-hovered` | #eef0f4 / #16181e | Surface hover: a flat row or area on the page on hover. |
| `surface/overlay/hovered` | `--surface-overlay-hovered` | #00000014 / #ffffff14 | Overlay layer (hovered): a see-through black (light) or white (dark) layer laid over content, e.g. an image or card on hover. |
| `surface/overlay/pressed` | `--surface-overlay-pressed` | #0000001f / #ffffff1f | Overlay layer (pressed): a see-through black (light) or white (dark) layer laid over content, e.g. an image or card on press. |
| `surface/overlay/scrim` | `--surface-overlay-scrim` | #0000007a / #0000007a | Scrim (48% black): dims everything behind a modal, drawer or bottom sheet. |
| `surface/overlay/scrim-heavy` | `--surface-overlay-scrim-heavy` | #000000b8 / #000000b8 | Heavy scrim (72% black): the dark end of the Scrim / Bottom paint style, or a dialog over busy content. |
| `surface/page` | `--surface-page` | #ffffff / #111318 | The page: the background of a screen and its main column (white in light mode, near black in dark). |
| `surface/raised` | `--surface-raised` | #ffffff / #1b1d23 | Surface raised: raised cards, sticky bars, hovered cards. White in light mode, a lighter neutral in dark mode (the higher, the lighter). |
| `surface/resting` | `--surface-resting` | #ffffff / #16181e | Surface resting: cards, tiles, choice cards, panels that sit on the page. White in light mode, a lighter neutral in dark mode (the higher, the lighter). |

### background

| Token | CSS | Light / Dark | Use |
|---|---|---|---|
| `background/accent/default` | `--background-accent-default` | #d04526 / #ec4d30 | Solid accent fill: the accent Solid button, filled badges and counters. |
| `background/accent/hovered` | `--background-accent-hovered` | #b82c07 / #f36e52 | Solid accent fill, hovered (an opaque colour, not a layer). |
| `background/accent/pressed` | `--background-accent-pressed` | #982000 / #f48d75 | Solid accent fill, pressed (an opaque colour, not a layer). |
| `background/accent/alpha-default` | `--background-accent-alpha-default` | #f48d751a / #e843261f | See-through accent tint (default): the Tonal accent button and badge, accent hover and press layers. |
| `background/accent/alpha-hovered` | `--background-accent-alpha-hovered` | #f48d7526 / #e8432629 | See-through accent tint (hovered): the Tonal accent button and badge, accent hover and press layers. |
| `background/accent/alpha-pressed` | `--background-accent-alpha-pressed` | #f48d7533 / #e8432633 | See-through accent tint (pressed): the Tonal accent button and badge, accent hover and press layers. |
| `background/accent/moderate` | `--background-accent-moderate` | #ffe0d9 / #4b1107 | Mid accent tint: the accent Moderate badge, counter and icon tile. |
| `background/brand/default` | `--background-brand-default` | #3a4cea / #5c79ff | Solid brand fill: the brand Solid button, filled badges and counters, checked controls, the active step or page. |
| `background/brand/hovered` | `--background-brand-hovered` | #2c32d1 / #728fff | Solid brand fill, hovered (an opaque colour, not a layer). |
| `background/brand/pressed` | `--background-brand-pressed` | #210db9 / #89a4ff | Solid brand fill, pressed (an opaque colour, not a layer). |
| `background/brand/subtle` | `--background-brand-subtle` | #f7f9ff / #10162b | Softest brand tint: a quiet brand area (banner and inline message backgrounds, highlighted rows). |
| `background/brand/moderate` | `--background-brand-moderate` | #dee6fd / #182254 | Mid brand tint: the brand Moderate badge, counter and icon tile, selected states, the outgoing chat bubble. |
| `background/brand/strong` | `--background-brand-strong` | #121445 / #d6def3 | Strongest brand fill (dark in light mode, light in dark mode): a bold band or panel (a call to action, a hero card). |
| `background/brand/alpha-default` | `--background-brand-alpha-default` | #8ea8ff1a / #5977ff1f | See-through brand tint (default): the Tonal brand button and badge, brand hover and press layers, selected rows. |
| `background/brand/alpha-hovered` | `--background-brand-alpha-hovered` | #8ea8ff26 / #5977ff29 | See-through brand tint (hovered): the Tonal brand button and badge, brand hover and press layers, selected rows. |
| `background/brand/alpha-pressed` | `--background-brand-alpha-pressed` | #8ea8ff33 / #5977ff33 | See-through brand tint (pressed): the Tonal brand button and badge, brand hover and press layers, selected rows. |
| `background/brand/strong-hovered` | `--background-brand-strong-hovered` | #121445eb / #d6def3eb | The strong brand fill, hovered: the Strong style of the brand button, icon button and floating action button. |
| `background/brand/strong-pressed` | `--background-brand-strong-pressed` | #121445d6 / #d6def3d6 | The strong brand fill, pressed: the Strong style of the brand button, icon button and floating action button. |
| `background/danger/default` | `--background-danger-default` | #db333e / #f1414a | Solid danger fill: the danger Solid button, filled badges and counters. |
| `background/danger/hovered` | `--background-danger-hovered` | #c20d29 / #f36a69 | Solid danger fill, hovered (an opaque colour, not a layer). |
| `background/danger/pressed` | `--background-danger-pressed` | #a1001e / #f28c87 | Solid danger fill, pressed (an opaque colour, not a layer). |
| `background/danger/subtle` | `--background-danger-subtle` | #fff7f6 / #2a0d0d | Softest danger tint: a quiet danger area (banner and inline message backgrounds, highlighted rows). |
| `background/danger/moderate` | `--background-danger-moderate` | #fae1e0 / #4e080e | Mid danger tint: the danger Moderate badge, counter and icon tile. |
| `background/danger/strong` | `--background-danger-strong` | #531618 / #f0d9d7 | Strongest danger fill (dark in light mode, light in dark mode): a bold band or panel (a danger notice that must stand out). |
| `background/danger/alpha-default` | `--background-danger-alpha-default` | #f28c871a / #ef2f401f | See-through danger tint (default): the Tonal danger button and badge, danger hover and press layers. |
| `background/danger/alpha-hovered` | `--background-danger-alpha-hovered` | #f28c8726 / #ef2f4029 | See-through danger tint (hovered): the Tonal danger button and badge, danger hover and press layers. |
| `background/danger/alpha-pressed` | `--background-danger-alpha-pressed` | #f28c8733 / #ef2f4033 | See-through danger tint (pressed): the Tonal danger button and badge, danger hover and press layers. |
| `background/disabled` | `--background-disabled` | #6f71771a / #a2a4aa26 | Fill of a disabled control: buttons, inputs, selects, checkboxes, chips. See-through, so it works on any surface. |
| `background/elevated/default` | `--background-elevated-default` | #ffffff / #ffffff | Elevated fill: pure white in both modes. The Elevated buttons, chips and controls that float on photos, maps or tinted areas. |
| `background/elevated/hovered` | `--background-elevated-hovered` | #eef0f4 / #eef0f4 | Elevated fill when hovered: a light grey, the same in both modes, so the control stays opaque on photos. |
| `background/elevated/pressed` | `--background-elevated-pressed` | #e6e8ef / #e6e8ef | Elevated fill when pressed: a light grey one step deeper than hovered, the same in both modes. |
| `background/elevated/disabled` | `--background-elevated-disabled` | #fbfcfe / #fbfcfe | Elevated fill when disabled (both modes). |
| `background/info/default` | `--background-info-default` | #0076d3 / #2295fe | Solid info fill: the info Solid button, filled badges and counters. |
| `background/info/hovered` | `--background-info-hovered` | #0062b1 / #57a8fc | Solid info fill, hovered (an opaque colour, not a layer). |
| `background/info/pressed` | `--background-info-pressed` | #004e8f / #7db9fb | Solid info fill, pressed (an opaque colour, not a layer). |
| `background/info/subtle` | `--background-info-subtle` | #f5f9ff / #0b1827 | Softest info tint: a quiet info area (banner and inline message backgrounds, highlighted rows). |
| `background/info/moderate` | `--background-info-moderate` | #d5e9ff / #07284c | Mid info tint: the info Moderate badge, counter and icon tile. |
| `background/info/strong` | `--background-info-strong` | #172c4b / #cde0f5 | Strongest info fill (dark in light mode, light in dark mode): a bold band or panel (a info notice that must stand out). |
| `background/info/alpha-default` | `--background-info-alpha-default` | #6eb2fa1a / #1787ee1f | See-through info tint (default): the Tonal info button and badge, info hover and press layers. |
| `background/info/alpha-hovered` | `--background-info-alpha-hovered` | #6eb2fa26 / #1787ee29 | See-through info tint (hovered): the Tonal info button and badge, info hover and press layers. |
| `background/info/alpha-pressed` | `--background-info-alpha-pressed` | #6eb2fa33 / #1787ee33 | See-through info tint (pressed): the Tonal info button and badge, info hover and press layers. |
| `background/inverse/default` | `--background-inverse-default` | #11131a / #e7ebf4 | Inverse solid fill (default): dark in light mode, light in dark mode. The Inverse buttons and controls on a strong fill (background/<role>/strong) or an inverse panel. |
| `background/inverse/hovered` | `--background-inverse-hovered` | #1f2129 / #d8dce5 | Inverse solid fill (hovered): dark in light mode, light in dark mode. The Inverse buttons and controls on a strong fill (background/<role>/strong) or an inverse panel. |
| `background/inverse/pressed` | `--background-inverse-pressed` | #2e3139 / #c4c7d1 | Inverse solid fill (pressed): dark in light mode, light in dark mode. The Inverse buttons and controls on a strong fill (background/<role>/strong) or an inverse panel. |
| `background/inverse/moderate` | `--background-inverse-moderate` | #1f2129 / #d8dce5 | Inverse mid fill: the Inverse badge and counter. |
| `background/inverse/alpha-default` | `--background-inverse-alpha-default` | #a2a4aa1c / #6f71770f | See-through inverse tint (default): a light tint in light mode, a dark one in dark mode, for controls on a strong fill. |
| `background/inverse/alpha-hovered` | `--background-inverse-alpha-hovered` | #a2a4aa26 / #6f71771a | See-through inverse tint (hovered): a light tint in light mode, a dark one in dark mode, for controls on a strong fill. |
| `background/inverse/alpha-pressed` | `--background-inverse-alpha-pressed` | #a2a4aa30 / #6f717724 | See-through inverse tint (pressed): a light tint in light mode, a dark one in dark mode, for controls on a strong fill. |
| `background/inverse/disabled` | `--background-inverse-disabled` | #ffffff14 / #00000014 | Fill of a disabled control on an inverse (dark in light mode) background. |
| `background/neutral/default` | `--background-neutral-default` | #ffffff / #111318 | Neutral base fill: the page colour (white in light mode). The light chip, the surface of controls that must look like the page. |
| `background/neutral/hovered` | `--background-neutral-hovered` | #eef0f4 / #16181e | Neutral base fill, hovered: the hovered state of a control drawn on background/neutral/default. |
| `background/neutral/pressed` | `--background-neutral-pressed` | #e6e8ef / #1b1d23 | Neutral base fill, pressed: the pressed state of a control drawn on background/neutral/default. |
| `background/neutral/subtle` | `--background-neutral-subtle` | #f6f7fa / #ffffff14 | Soft neutral fill: a quiet grey area (wells, grouped sections, incoming chat bubbles). |
| `background/neutral/moderate` | `--background-neutral-moderate` | #e2e4eb / #1b1d23 | Mid neutral fill, a step above subtle: the neutral Moderate badge, selected neutral items, media placeholders. |
| `background/neutral/strong-default` | `--background-neutral-strong-default` | #11131a / #e7ebf4 | Solid neutral fill (default): the Neutral Solid button and dark chips (near black in light mode, near white in dark mode). |
| `background/neutral/strong-hovered` | `--background-neutral-strong-hovered` | #1f2129 / #d8dce5 | Solid neutral fill (hovered): the Neutral Solid button and dark chips (near black in light mode, near white in dark mode). |
| `background/neutral/strong-pressed` | `--background-neutral-strong-pressed` | #2e3139 / #c4c7d1 | Solid neutral fill (pressed): the Neutral Solid button and dark chips (near black in light mode, near white in dark mode). |
| `background/neutral/alpha-default` | `--background-neutral-alpha-default` | #6f71770f / #a2a4aa1c | See-through neutral tint (default): Ghost and Tonal neutral fills, hover and press layers, the Borderless search field. |
| `background/neutral/alpha-hovered` | `--background-neutral-alpha-hovered` | #6f71771a / #a2a4aa26 | See-through neutral tint (hovered): Ghost and Tonal neutral fills, hover and press layers, the Borderless search field. |
| `background/neutral/alpha-pressed` | `--background-neutral-alpha-pressed` | #6f717724 / #a2a4aa30 | See-through neutral tint (pressed): Ghost and Tonal neutral fills, hover and press layers, the Borderless search field. |
| `background/neutral/alpha-faint` | `--background-neutral-alpha-faint` | #60636c05 / #8f939c12 | The faintest see-through neutral tint: a wide row (table row, list item, tree item) under the pointer. |
| `background/skeleton/default` | `--background-skeleton-default` | #6f71771a / #a2a4aa26 | Skeleton placeholder: the fill of loading placeholders (text lines, circles, rectangles). See-through, so it reads on every surface and in dark mode. |
| `background/skeleton/shimmer` | `--background-skeleton-shimmer` | #6f71770f / #a2a4aa1c | Skeleton shimmer: the lighter highlight that sweeps across loading placeholders in code (Figma can't animate it). |
| `background/success/default` | `--background-success-default` | #008652 / #009960 | Solid success fill: the success Solid button, filled badges and counters. |
| `background/success/hovered` | `--background-success-hovered` | #006e43 / #35a970 | Solid success fill, hovered (an opaque colour, not a layer). |
| `background/success/pressed` | `--background-success-pressed` | #005834 / #4cbb81 | Solid success fill, pressed (an opaque colour, not a layer). |
| `background/success/subtle` | `--background-success-subtle` | #f4fbf7 / #0c1c13 | Softest success tint: a quiet success area (banner and inline message backgrounds, highlighted rows). |
| `background/success/moderate` | `--background-success-moderate` | #d3eddc / #05311d | Mid success tint: the success Moderate badge, counter and icon tile. |
| `background/success/strong` | `--background-success-strong` | #113123 / #c7e5d2 | Strongest success fill (dark in light mode, light in dark mode): a bold band or panel (a success notice that must stand out). |
| `background/success/alpha-default` | `--background-success-alpha-default` | #59c68c1a / #179f651f | See-through success tint (default): the Tonal success button and badge, success hover and press layers. |
| `background/success/alpha-hovered` | `--background-success-alpha-hovered` | #59c68c26 / #179f6529 | See-through success tint (hovered): the Tonal success button and badge, success hover and press layers. |
| `background/success/alpha-pressed` | `--background-success-alpha-pressed` | #59c68c33 / #179f6533 | See-through success tint (pressed): the Tonal success button and badge, success hover and press layers. |
| `background/transparent` | `--background-transparent` | #ffffff00 / #ffffff00 | Solid transparent fill: the transparent Solid button, filled badges and counters. |
| `background/warning/default` | `--background-warning-default` | #be5700 / #e5690e | Solid warning fill: the warning Solid button, filled badges and counters. |
| `background/warning/hovered` | `--background-warning-hovered` | #a04800 / #ef8240 | Solid warning fill, hovered (an opaque colour, not a layer). |
| `background/warning/pressed` | `--background-warning-pressed` | #833900 / #f79b66 | Solid warning fill, pressed (an opaque colour, not a layer). |
| `background/warning/subtle` | `--background-warning-subtle` | #fff8f5 / #24130b | Softest warning tint: a quiet warning area (banner and inline message backgrounds, highlighted rows). |
| `background/warning/moderate` | `--background-warning-moderate` | #fee1d3 / #421b07 | Mid warning tint: the warning Moderate badge, counter and icon tile. |
| `background/warning/strong` | `--background-warning-strong` | #452217 / #f6d8c8 | Strongest warning fill (dark in light mode, light in dark mode): a bold band or panel (a warning notice that must stand out). |
| `background/warning/alpha-default` | `--background-warning-alpha-default` | #f490551a / #d35f171f | See-through warning tint (default): the Tonal warning button and badge, warning hover and press layers. |
| `background/warning/alpha-hovered` | `--background-warning-alpha-hovered` | #f4905526 / #d35f1729 | See-through warning tint (hovered): the Tonal warning button and badge, warning hover and press layers. |
| `background/warning/alpha-pressed` | `--background-warning-alpha-pressed` | #f4905533 / #d35f1733 | See-through warning tint (pressed): the Tonal warning button and badge, warning hover and press layers. |

### foreground

| Token | CSS | Light / Dark | Use |
|---|---|---|---|
| `foreground/accent/default` | `--foreground-accent-default` | #9b2415 / #eb947f | Accent text and icons on the page, surfaces and accent tints (4.5:1). |
| `foreground/accent/on-accent` | `--foreground-accent-on-accent` | #ffffff / #000000 | Text and icons on the solid accent fill (background/accent/default, hovered, pressed): white, black or a light tint of the colour, whichever reads (or as set in Text on buttons). |
| `foreground/brand/default` | `--foreground-brand-default` | #2c18b9 / #90a8f3 | Brand text and icons on the page, surfaces and brand tints (4.5:1). |
| `foreground/brand/hovered` | `--foreground-brand-hovered` | #2c32d1 / #89a4ff | Brand text, hovered: links and Outline / Ghost / Tonal labels on hover. |
| `foreground/brand/pressed` | `--foreground-brand-pressed` | #210db9 / #d6def3 | Brand text, pressed: links and Outline / Ghost / Tonal labels on press. |
| `foreground/brand/on-brand` | `--foreground-brand-on-brand` | #ffffff / #000000 | Text and icons on the solid brand fill (background/brand/default, hovered, pressed): white, black or a light tint of the colour, whichever reads (or as set in Text on buttons). |
| `foreground/brand/on-strong` | `--foreground-brand-on-strong` | #cdd9fc / #0e0069 | Titles and icons on the strong brand fill (background/brand/strong). |
| `foreground/brand/decorative` | `--foreground-brand-decorative` | #6583ff / #526ef2 | Brand for non-text marks: icons beside a label, status dots, rating stars (3:1). |
| `foreground/danger/default` | `--foreground-danger-default` | #a30c23 / #e9948f | Danger text and icons on the page, surfaces and danger tints (4.5:1). |
| `foreground/danger/on-danger` | `--foreground-danger-on-danger` | #ffffff / #000000 | Text and icons on the solid danger fill (background/danger/default, hovered, pressed): white, black or a light tint of the colour, whichever reads (or as set in Text on buttons). |
| `foreground/danger/on-strong` | `--foreground-danger-on-strong` | #f6d1cf / #430007 | Titles and icons on the strong danger fill (background/danger/strong). |
| `foreground/danger/decorative` | `--foreground-danger-decorative` | #f35559 / #e53340 | Danger for non-text marks: icons beside a label, status dots, rating stars (3:1). |
| `foreground/disabled` | `--foreground-disabled` | #0000003d / #ffffff3d | Text and icons of a disabled control: deliberately low contrast (disabled controls are exempt from WCAG contrast). |
| `foreground/elevated/on-elevated` | `--foreground-elevated-on-elevated` | #1f2129 / #1f2129 | Text and icons on the Elevated fill: dark in both modes, as the fill stays white. |
| `foreground/elevated/disabled` | `--foreground-elevated-disabled` | #0000003d / #0000003d | Text and icons on a disabled Elevated control. |
| `foreground/info/default` | `--foreground-info-default` | #1b5093 / #87baf1 | Info text and icons on the page, surfaces and info tints (4.5:1). |
| `foreground/info/on-info` | `--foreground-info-on-info` | #ffffff / #000000 | Text and icons on the solid info fill (background/info/default, hovered, pressed): white, black or a light tint of the colour, whichever reads (or as set in Text on buttons). |
| `foreground/info/on-strong` | `--foreground-info-on-strong` | #beddff / #001f42 | Titles and icons on the strong info fill (background/info/strong). |
| `foreground/info/decorative` | `--foreground-info-decorative` | #1d8ef7 / #297bd3 | Info for non-text marks: icons beside a label, status dots, rating stars (3:1). |
| `foreground/inverse/default` | `--foreground-inverse-default` | #fbfcfe / #111318 | Text and icons on inverse fills (default): light in light mode, dark in dark mode. |
| `foreground/inverse/hovered` | `--foreground-inverse-hovered` | #dee1eb / #282b32 | An inverse text link or text control on hover. |
| `foreground/inverse/pressed` | `--foreground-inverse-pressed` | #8a8d97 / #6a6e76 | An inverse text link or text control on press. |
| `foreground/inverse/muted` | `--foreground-inverse-muted` | #8a8d97 / #6a6e76 | Secondary text on inverse fills: captions and help text (light in light mode, dark in dark mode). |
| `foreground/inverse/disabled` | `--foreground-inverse-disabled` | #ffffff3d / #0000003d | Text and icons of a disabled control on an inverse fill. |
| `foreground/neutral/default` | `--foreground-neutral-default` | #11131a / #e7ebf4 | Body and UI text: the default text colour on the page and every surface. |
| `foreground/neutral/on-strong` | `--foreground-neutral-on-strong` | #fbfcfe / #0b0d13 | Text and icons on the solid neutral fill (background/neutral/strong-*): the Neutral Solid button, dark chips. |
| `foreground/neutral/muted` | `--foreground-neutral-muted` | #60636c / #8f939c | Secondary text: captions, help text, timestamps, metadata (4.5:1 on every surface). |
| `foreground/neutral/static-white` | `--foreground-neutral-static-white` | #ffffff / #ffffff | Pure white in both modes, for text, fills and borders. |
| `foreground/neutral/static-black` | `--foreground-neutral-static-black` | #000000 / #000000 | Pure black in both modes, for text, fills and borders. |
| `foreground/success/default` | `--foreground-success-default` | #045b3c / #63bc8a | Success text and icons on the page, surfaces and success tints (4.5:1). |
| `foreground/success/on-success` | `--foreground-success-on-success` | #ffffff / #000000 | Text and icons on the solid success fill (background/success/default, hovered, pressed): white, black or a light tint of the colour, whichever reads (or as set in Text on buttons). |
| `foreground/success/on-strong` | `--foreground-success-on-strong` | #b0e6c5 / #002715 | Titles and icons on the strong success fill (background/success/strong). |
| `foreground/success/decorative` | `--foreground-success-decorative` | #1ba066 / #1f8b5b | Success for non-text marks: icons beside a label, status dots, rating stars (3:1). |
| `foreground/warning/default` | `--foreground-warning-default` | #883b1c / #ed9f72 | Warning text and icons on the page, surfaces and warning tints (4.5:1). |
| `foreground/warning/on-warning` | `--foreground-warning-on-warning` | #ffffff / #000000 | Text and icons on the solid warning fill (background/warning/default, hovered, pressed): white, black or a light tint of the colour, whichever reads (or as set in Text on buttons). |
| `foreground/warning/on-strong` | `--foreground-warning-on-strong` | #ffd0b8 / #391200 | Titles and icons on the strong warning fill (background/warning/strong). |
| `foreground/warning/decorative` | `--foreground-warning-decorative` | #e3680f / #c15d2b | Warning for non-text marks: icons beside a label, status dots, rating stars (3:1). |

### border

| Token | CSS | Light / Dark | Use |
|---|---|---|---|
| `border/accent/default` | `--border-accent-default` | #f05a3d / #db442b | Accent border (3:1 on every surface): the accent Outline button. |
| `border/accent/hovered` | `--border-accent-hovered` | #d04526 / #ec4d30 | Accent border, hovered: the stroke of a control on hover. |
| `border/accent/pressed` | `--border-accent-pressed` | #9b2415 / #eb947f | Accent border, pressed: the stroke of a control on press. |
| `border/accent/decorative` | `--border-accent-decorative` | #f05a3d / #db442b | Accent decorative line (3:1): Outline badges and counters. |
| `border/accent/subtle` | `--border-accent-subtle` | #ffcfc4 / #db442b61 | The soft edge of a accent message box: a solid light tint in light mode, the decorative colour see-through in dark (no contrast requirement: the text and icon carry the meaning). |
| `border/accent/on-solid` | `--border-accent-on-solid` | #ffffff3d / #00000014 | A line on a solid accent fill (24% white or 8% black, the side of its label), so it shows on the default, hovered and pressed fill. |
| `border/brand/default` | `--border-brand-default` | #6583ff / #526ef2 | Brand border (3:1 on every surface): the brand Outline button, selected cards, chips and tabs. |
| `border/brand/hovered` | `--border-brand-hovered` | #3a4cea / #5c79ff | Brand border, hovered: the stroke of a control on hover. |
| `border/brand/pressed` | `--border-brand-pressed` | #2c18b9 / #90a8f3 | Brand border, pressed: the stroke of a control on press. |
| `border/brand/subtle` | `--border-brand-subtle` | #cdd9fc / #526ef257 | The soft edge of a brand message box: a solid light tint in light mode, the decorative colour see-through in dark (no contrast requirement: the text and icon carry the meaning). |
| `border/brand/decorative` | `--border-brand-decorative` | #6583ff / #526ef2 | Brand decorative line (3:1): Outline badges and counters. |
| `border/brand/on-solid` | `--border-brand-on-solid` | #ffffff3d / #00000014 | A line on a solid brand fill (24% white or 8% black, the side of its label), so it shows on the default, hovered and pressed fill. |
| `border/danger/default` | `--border-danger-default` | #f35559 / #e53340 | Danger border (3:1 on every surface): the danger Outline button, fields and cards in Error. |
| `border/danger/hovered` | `--border-danger-hovered` | #db333e / #f1414a | Danger border, hovered: the stroke of a control on hover. |
| `border/danger/pressed` | `--border-danger-pressed` | #a30c23 / #e9948f | Danger border, pressed: the stroke of a control on press. |
| `border/danger/subtle` | `--border-danger-subtle` | #f6d1cf / #e5334061 | The soft edge of a danger message box: a solid light tint in light mode, the decorative colour see-through in dark (no contrast requirement: the text and icon carry the meaning). |
| `border/danger/decorative` | `--border-danger-decorative` | #f35559 / #e53340 | Danger decorative line (3:1): Outline badges and counters. |
| `border/danger/on-solid` | `--border-danger-on-solid` | #ffffff3d / #00000014 | A line on a solid danger fill (24% white or 8% black, the side of its label), so it shows on the default, hovered and pressed fill. |
| `border/disabled` | `--border-disabled` | #00000014 / #ffffff14 | Border of a disabled control. |
| `border/focus` | `--border-focus` | #3a4cea / #5c79ff | The focus ring colour (3:1 on every surface). The Focus effect styles draw it as a 2px ring. |
| `border/glass/default` | `--border-glass-default` | #ffffff7a / #ffffff14 | Glass rim: the bright edge around a glass surface (light: white 48%; dark: white 8%). Decorative: the fill and blur carry the shape. |
| `border/info/default` | `--border-info-default` | #1d8ef7 / #297bd3 | Info border (3:1 on every surface): the info Outline button. |
| `border/info/hovered` | `--border-info-hovered` | #0076d3 / #2295fe | Info border, hovered: the stroke of a control on hover. |
| `border/info/pressed` | `--border-info-pressed` | #1b5093 / #87baf1 | Info border, pressed: the stroke of a control on press. |
| `border/info/subtle` | `--border-info-subtle` | #beddff / #297bd357 | The soft edge of a info message box: a solid light tint in light mode, the decorative colour see-through in dark (no contrast requirement: the text and icon carry the meaning). |
| `border/info/decorative` | `--border-info-decorative` | #1d8ef7 / #297bd3 | Info decorative line (3:1): Outline badges and counters. |
| `border/info/on-solid` | `--border-info-on-solid` | #ffffff3d / #00000014 | A line on a solid info fill (24% white or 8% black, the side of its label), so it shows on the default, hovered and pressed fill. |
| `border/inverse/default` | `--border-inverse-default` | #7c7f88 / #767a82 | Border on inverse fills (default): Inverse Outline controls on strong fills and inverse panels. |
| `border/inverse/hovered` | `--border-inverse-hovered` | #8a8d97 / #6a6e76 | Border on inverse fills (hovered): Inverse Outline controls on strong fills and inverse panels. |
| `border/inverse/pressed` | `--border-inverse-pressed` | #dee1eb / #282b32 | Border on inverse fills (pressed): Inverse Outline controls on strong fills and inverse panels. |
| `border/inverse/subtle` | `--border-inverse-subtle` | #2e3139 / #c4c7d1 | Quiet structural line on inverse fills: edges and rules inside an inverse panel. |
| `border/inverse/disabled` | `--border-inverse-disabled` | #ffffff1f / #0000001f | Border of a disabled control on an inverse fill. |
| `border/neutral/default` | `--border-neutral-default` | #8a8d97 / #6a6e76 | Border of controls at rest: inputs, Outline buttons, checkboxes (3:1 on every surface). |
| `border/neutral/hovered` | `--border-neutral-hovered` | #7c7f88 / #767a82 | Neutral border, hovered: the stroke of a control on hover. |
| `border/neutral/pressed` | `--border-neutral-pressed` | #60636c / #8f939c | Neutral border, pressed: the stroke of a control on press. |
| `border/neutral/subtle` | `--border-neutral-subtle` | #dee1eb / #ffffff1f | Outline of a box: all four sides of a card, a table box, a panel or a tile (no contrast requirement). |
| `border/neutral/divider` | `--border-neutral-divider` | #6f71771a / #a2a4aa26 | Hairline divider: see-through (4% black in light mode, 8% white in dark), so it darkens whatever colour it sits on and matches the edges on white. |
| `border/neutral/decorative` | `--border-neutral-decorative` | #dee1eb / #282b32 | Neutral decorative line (3:1): Outline badges and counters. |
| `border/neutral/on-solid` | `--border-neutral-on-solid` | #ffffff3d / #00000014 | A line on a solid neutral fill (24% white or 8% black, the side of its label), so it shows on the default, hovered and pressed fill. |
| `border/neutral/elevation` | `--border-neutral-elevation` | #6f71771a / #a2a4aa26 | Edge of an elevated surface, with the surface's shadow: the neutral's see-through step 2 in both modes (alpha-light-2, alpha-dark-2), so it reads on any surface. |
| `border/success/default` | `--border-success-default` | #1ba066 / #1f8b5b | Success border (3:1 on every surface): the success Outline button, fields in Success. |
| `border/success/hovered` | `--border-success-hovered` | #008652 / #009960 | Success border, hovered: the stroke of a control on hover. |
| `border/success/pressed` | `--border-success-pressed` | #045b3c / #63bc8a | Success border, pressed: the stroke of a control on press. |
| `border/success/subtle` | `--border-success-subtle` | #b0e6c5 / #1f8b5b57 | The soft edge of a success message box: a solid light tint in light mode, the decorative colour see-through in dark (no contrast requirement: the text and icon carry the meaning). |
| `border/success/decorative` | `--border-success-decorative` | #1ba066 / #1f8b5b | Success decorative line (3:1): Outline badges and counters. |
| `border/success/on-solid` | `--border-success-on-solid` | #ffffff3d / #00000014 | A line on a solid success fill (24% white or 8% black, the side of its label), so it shows on the default, hovered and pressed fill. |
| `border/warning/default` | `--border-warning-default` | #e3680f / #c15d2b | Warning border (3:1 on every surface): the warning Outline button. |
| `border/warning/hovered` | `--border-warning-hovered` | #be5700 / #e5690e | Warning border, hovered: the stroke of a control on hover. |
| `border/warning/pressed` | `--border-warning-pressed` | #883b1c / #ed9f72 | Warning border, pressed: the stroke of a control on press. |
| `border/warning/subtle` | `--border-warning-subtle` | #ffd0b8 / #c15d2b5c | The soft edge of a warning message box: a solid light tint in light mode, the decorative colour see-through in dark (no contrast requirement: the text and icon carry the meaning). |
| `border/warning/decorative` | `--border-warning-decorative` | #e3680f / #c15d2b | Warning decorative line (3:1): Outline badges and counters. |
| `border/warning/on-solid` | `--border-warning-on-solid` | #ffffff3d / #00000014 | A line on a solid warning fill (24% white or 8% black, the side of its label), so it shows on the default, hovered and pressed fill. |

### component

| Token | CSS | Light / Dark | Use |
|---|---|---|---|
| `component/input/bg` | `--component-input-bg` | #ffffff / #8f939c12 | The fill of every field (light mode the page's white, dark mode a faint see-through tint, so it sits one step above any surface), empty or with a value, at rest, hovered, in use or focused: only the border and the text tell the states apart. Also the unchecked checkbox and radio and the off switch track. |
| `component/input/border` | `--component-input-border` | #8a8d97 / #6a6e76 | Field border at rest (3:1 on every surface). |
| `component/input/border-hovered` | `--component-input-border-hovered` | #7c7f88 / #767a82 | Field border on hover: one neutral step darker than the resting border. Brand stays the sign of a field in use (Active). |
| `component/input/foreground` | `--component-input-foreground` | #11131a / #e7ebf4 | Text typed into a field: its value (4.5:1). |
| `component/input/placeholder` | `--component-input-placeholder` | #60636c / #8f939c | Placeholder text in an empty field: the typed text (component/input/foreground) at the lowest opacity that keeps 4.5:1 on every field background. |
| `component/input/selected-bg` | `--component-input-selected-bg` | #3a4cea / #5c79ff | Fill of a checked checkbox, a selected radio and an on switch track (the brand solid fill). |
| `component/input/selected-fg` | `--component-input-selected-fg` | #ffffff / #000000 | The check mark, radio dot or switch thumb on a checked control. |
| `component/input/selected-bg-hovered` | `--component-input-selected-bg-hovered` | #2c32d1 / #728fff | Fill of a checked control on hover. |
| `component/input/selected-bg-pressed` | `--component-input-selected-bg-pressed` | #210db9 / #89a4ff | Fill of a checked control on press. |
| `component/input/border-error` | `--component-input-border-error` | #f35559 / #e53340 | Field border in the Error state (the danger border, 3:1). |

### palette

| Token | CSS | Light / Dark | Use |
|---|---|---|---|
| `palette/blue/subtle` | `--palette-blue-subtle` | #f7f9ff / #0e172b | Palette colour blue (charts, illustration, categories), subtle: the lightest tint (dark mode: a deep one). |
| `palette/blue/moderate` | `--palette-blue-moderate` | #dce7ff / #122453 | Palette colour blue (charts, illustration, categories), moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/blue/default` | `--palette-blue-default` | #5686f2 / #4a7cfb | Palette colour blue (charts, illustration, categories): the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/blue/strong` | `--palette-blue-strong` | #2841d7 / #8caaea | Palette colour blue (charts, illustration, categories), strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |
| `palette/cyan/subtle` | `--palette-cyan-subtle` | #f2fbfc / #0c1a1d | Palette colour cyan (charts, illustration, categories), subtle: the lightest tint (dark mode: a deep one). |
| `palette/cyan/moderate` | `--palette-cyan-moderate` | #d0ecef / #062e34 | Palette colour cyan (charts, illustration, categories), moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/cyan/default` | `--palette-cyan-default` | #009eaf / #1ba5b6 | Palette colour cyan (charts, illustration, categories): the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/cyan/strong` | `--palette-cyan-strong` | #0e5e6c / #71c6d2 | Palette colour cyan (charts, illustration, categories), strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |
| `palette/fuchsia/subtle` | `--palette-fuchsia-subtle` | #fdf7ff / #201123 | Palette colour fuchsia (charts, illustration, categories), subtle: the lightest tint (dark mode: a deep one). |
| `palette/fuchsia/moderate` | `--palette-fuchsia-moderate` | #f4e0f9 / #3b1642 | Palette colour fuchsia (charts, illustration, categories), moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/fuchsia/default` | `--palette-fuchsia-default` | #b865cb / #bb5fd0 | Palette colour fuchsia (charts, illustration, categories): the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/fuchsia/strong` | `--palette-fuchsia-strong` | #930ca5 / #c89bd3 | Palette colour fuchsia (charts, illustration, categories), strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |
| `palette/green/subtle` | `--palette-green-subtle` | #f3fbf4 / #0b1c10 | Palette colour green (charts, illustration, categories), subtle: the lightest tint (dark mode: a deep one). |
| `palette/green/moderate` | `--palette-green-moderate` | #d0eed7 / #053117 | Palette colour green (charts, illustration, categories), moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/green/default` | `--palette-green-default` | #00a855 / #19af5c | Palette colour green (charts, illustration, categories): the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/green/strong` | `--palette-green-strong` | #006335 / #76ce90 | Palette colour green (charts, illustration, categories), strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |
| `palette/lime/subtle` | `--palette-lime-subtle` | #f8faf3 / #16190a | Palette colour lime (charts, illustration, categories), subtle: the lightest tint (dark mode: a deep one). |
| `palette/lime/moderate` | `--palette-lime-moderate` | #e1ebc8 / #252c04 | Palette colour lime (charts, illustration, categories), moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/lime/default` | `--palette-lime-default` | #819800 / #889f17 | Palette colour lime (charts, illustration, categories): the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/lime/strong` | `--palette-lime-strong` | #525a01 / #adc16a | Palette colour lime (charts, illustration, categories), strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |
| `palette/neutral/subtle` | `--palette-neutral-subtle` | #f6f7fa / #16181e | Neutral palette colour, subtle: the lightest tint (dark mode: a deep one). |
| `palette/neutral/moderate` | `--palette-neutral-moderate` | #e2e4eb / #282b32 | Neutral palette colour, moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/neutral/default` | `--palette-neutral-default` | #8a8d97 / #6a6e76 | Neutral palette colour: the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/neutral/strong` | `--palette-neutral-strong` | #11131a / #e7ebf4 | Neutral palette colour, strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |
| `palette/ochre/subtle` | `--palette-ochre-subtle` | #fdf8f2 / #1e160a | Palette colour ochre (charts, illustration, categories), subtle: the lightest tint (dark mode: a deep one). |
| `palette/ochre/moderate` | `--palette-ochre-moderate` | #f3e5d0 / #372406 | Palette colour ochre (charts, illustration, categories), moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/ochre/default` | `--palette-ochre-default` | #b68100 / #bf8a19 | Palette colour ochre (charts, illustration, categories): the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/ochre/strong` | `--palette-ochre-strong` | #7c491a / #d8b16e | Palette colour ochre (charts, illustration, categories), strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |
| `palette/orange/subtle` | `--palette-orange-subtle` | #fff8f5 / #24130a | Palette colour orange (charts, illustration, categories), subtle: the lightest tint (dark mode: a deep one). |
| `palette/orange/moderate` | `--palette-orange-moderate` | #fee1d4 / #421b06 | Palette colour orange (charts, illustration, categories), moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/orange/default` | `--palette-orange-default` | #db640e / #e1691d | Palette colour orange (charts, illustration, categories): the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/orange/strong` | `--palette-orange-strong` | #903b19 / #ec9d74 | Palette colour orange (charts, illustration, categories), strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |
| `palette/rose/subtle` | `--palette-rose-subtle` | #fff7f7 / #280f11 | Palette colour rose (charts, illustration, categories), subtle: the lightest tint (dark mode: a deep one). |
| `palette/rose/moderate` | `--palette-rose-moderate` | #fedfe0 / #4a0f19 | Palette colour rose (charts, illustration, categories), moderate: a mid tint for bands, pills, tiles and stickers. |
| `palette/rose/default` | `--palette-rose-default` | #e05768 / #e64e64 | Palette colour rose (charts, illustration, categories): the series colour. 3:1 on the page and every surface, in light and dark (WCAG 1.4.11). |
| `palette/rose/strong` | `--palette-rose-strong` | #ab0839 / #e3969a | Palette colour rose (charts, illustration, categories), strong: two steps past default, 4.5:1 on every surface and on its subtle and moderate tints. |

### chart

| Token | CSS | Light / Dark | Use |
|---|---|---|---|
| `chart/1` | `--chart-1` | #00a855 / #19af5c | Series 1: the chart colour for the 1st series (the same as palette/green/default). |
| `chart/2` | `--chart-2` | #b865cb / #bb5fd0 | Series 2: the chart colour for the 2nd series (the same as palette/fuchsia/default). |
| `chart/3` | `--chart-3` | #819800 / #889f17 | Series 3: the chart colour for the 3rd series (the same as palette/lime/default). |
| `chart/4` | `--chart-4` | #5686f2 / #4a7cfb | Series 4: the chart colour for the 4th series (the same as palette/blue/default). |
| `chart/5` | `--chart-5` | #db640e / #e1691d | Series 5: the chart colour for the 5th series (the same as palette/orange/default). |
| `chart/6` | `--chart-6` | #009eaf / #1ba5b6 | Series 6: the chart colour for the 6th series (the same as palette/cyan/default). |
| `chart/7` | `--chart-7` | #b68100 / #bf8a19 | Series 7: the chart colour for the 7th series (the same as palette/ochre/default). |
| `chart/8` | `--chart-8` | #e05768 / #e64e64 | Series 8: the chart colour for the 8th series (the same as palette/rose/default). |
| `chart/sequential/1` | `--chart-sequential-1` | #dee6fd / #182254 | Brand sequential step 1 of 5 (1 = lowest, 5 = highest). |
| `chart/sequential/2` | `--chart-sequential-2` | #6583ff / #526ef2 | Brand sequential step 2 of 5 (1 = lowest, 5 = highest). |
| `chart/sequential/3` | `--chart-sequential-3` | #3a4cea / #5c79ff | Brand sequential step 3 of 5 (1 = lowest, 5 = highest). |
| `chart/sequential/4` | `--chart-sequential-4` | #2c18b9 / #89a4ff | Brand sequential step 4 of 5 (1 = lowest, 5 = highest). |
| `chart/sequential/5` | `--chart-sequential-5` | #121445 / #90a8f3 | Brand sequential step 5 of 5 (1 = lowest, 5 = highest). |

### Fonts (per brand)

| Token | Saltmarsh / Kite |
|---|---|
| `brand/name` | Saltmarsh / Kite |
| `brand/url` | www.saltmarsh.com / www.kite.com |
| `round-side/button` | false / true |
| `round-side/badge` | true / true |
| `typography/font-family/body` | Manrope / DM Sans |
| `typography/font-family/button` | Manrope / DM Sans |
| `typography/font-family/heading` | Fraunces / DM Serif Display |
| `typography/font-family/display` | Manrope / DM Sans |
| `typography/font-style/body/regular` | Regular / Regular |
| `typography/font-style/body/strong` | SemiBold / SemiBold |
| `typography/font-style/heading/regular` | Regular / Regular |
| `typography/font-style/heading/strong` | SemiBold / Regular |
| `typography/font-style/display/regular` | Regular / Regular |
| `typography/font-style/display/strong` | SemiBold / SemiBold |
| `typography/font-style/button` | Medium / Medium |
| `typography/font-style/label` | Medium / Medium |
| `color/palette/green` | #00a855 / #00a855 |
| `color/palette/fuchsia` | #b865cb / #b865cb |
| `color/palette/lime` | #819800 / #819800 |
| `color/palette/blue` | #5686f2 / #5686f2 |
| `color/palette/orange` | #db640e / #db640e |
| `color/palette/cyan` | #009eaf / #009eaf |
| `color/palette/ochre` | #b68100 / #b68100 |
| `color/palette/rose` | #e05768 / #e05768 |

## 10. Components

Exact names as in the file. **Property names are printed exactly as Figma has them, prefixes included** (`✏️ Label` is a text, `↳ Leading Icon` an icon swap, a plain `Label` a boolean). The list a name is in says what it is (Booleans, Texts, Swaps): a few texts have no prefix (the Button's text is `Label`, under Texts); in the API every key also ends in an id (`✏️ Label#3:30`): match the start of the key. Variant values: the default first, marked *. Booleans show their default. **Nested** lists the instances inside a component that carry their own texts or are exposed (shown in Figma's properties panel): set those properties on that nested instance (find it by its layer name inside the instance you placed), not on the component. Full detail (anatomy, every variant's look) is in `components.json`.

### Accordion
One accordion item: a header that opens its content.
- Page: Accordion · Key: `9bee2dd121713d49d1022cd795129b94fac1bf11`
- Variants: Size = Medium* | Small; Style = Underline* | Outline; State = Enabled* | Hovered | Active | Focus visible | Disabled
- Booleans: Icon (off), Badge (off)
- Texts: `✏️ Title`
- Swaps: `✏️ Icon` (default Lucide Icons / AlignLeft)
- Slots: Content (put any content in them)
- Nested: "Icon" = Lucide Icons / AlignLeft (exposed)
- Nested: "Badge" = Badge brand (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)

### Accordion group outline
Vertical stack of Outline accordion items with 4px spacing between each card.
- Page: Accordion · Key: `9f2e134634e6b10d3c0a655845b4c05c492d9870`
- Slots: Items (put any content in them)

### Accordion group underline
Vertical stack of Underline accordion items.
- Page: Accordion · Key: `052df9df2d288415813001b6e1d2e25ccfb4d30f`
- Slots: Items (put any content in them)

### Avatar
A visual representation of a user or entity: photo, initials, or icon.
- Page: Avatar · Key: `b7306efbc2a5835f0d82cd223ec2aaa1c3511c65`
- Variants: Size = Medium* | XSmall | Small | Large; Type = Initials - Neutral* | Initials - Brand | Image | Icon - Neutral | Icon - Brand | Overflow
- Booleans: Ring (off), Status (off), Counter (off)
- Texts: `✏️ Count`, `✏️ Initials`
- Nested: "Status" = _parts / Status dot (exposed); variants Status (their values: that component's own entry)
- Nested: "Counter" = Counter danger (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)

### Avatar group
A row of overlapping avatars representing a group of people: team members, collaborators, or participants.
- Page: Avatar · Key: `fbcababb2c972397127d846bdd04ac80ca14292e`
- Variants: Size = Medium* | XSmall | Small | Large
- Booleans: Overflow (off)
- Nested: "Avatar 1", "Avatar 2", "Avatar 3", "Avatar 4", "Avatar 5", "Avatar 6" and 2 more = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)

### Badge accent
Text badge for the brand’s second colour, for labels that should stand out next to brand ones: "New", "Pro", promotions, highlights.
- Page: Badge · Key: `8d110830be14f2e2f36291e9e9c57d5785dedc35`
- Variants: Style = Solid* | Moderate | Tonal | Outline; Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge brand
Text badge for brand-owned labels and highlights: "New", "Featured", "Pro", plan tiers, promoted items.
- Page: Badge · Key: `6390787b8963fe95525d1d39930b87473c4f1c81`
- Variants: Style = Solid* | Strong | Moderate | Tonal | Outline; Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge danger
Text badge for error or critical status: "Failed", "Overdue", "Blocked", "Expired", "Rejected".
- Page: Badge · Key: `56701fbb41539166d1c44e4be1e8a2026930eb4b`
- Variants: Style = Solid* | Moderate | Tonal | Outline; Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge elevated
Badge for elevated surfaces: images, map tiles, coloured cards, overlays.
- Page: Badge · Key: `7f3d43473b742109ebb779d12b327d8967cd4266`
- Variants: Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge glass
Badge for photos and colour: see-through glass (surface/glass/default) with a light rim and a background blur (the Glass effect).
- Page: Badge · Key: `b3e51d3156b3b3e23b47c2f12ad40f6c45a5d487`
- Variants: Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge info
Text badge for informational status: "In review", "Beta", "Scheduled", "Updated".
- Page: Badge · Key: `9b0a0b95e8f9ba8ee61eb9e148f12de880e228de`
- Variants: Style = Solid* | Moderate | Tonal | Outline; Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge inverse
Text badge for labels placed on dark or coloured surfaces: hero sections, imagery, dark panels, coloured cards.
- Page: Badge · Key: `d7e4e68b06e63c957e2d2657d2d6a2e9b2b8071b`
- Variants: Style = Solid* | Moderate | Tonal | Outline; Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge neutral
Text badge for low-emphasis labels and metadata: categories, tags, "Draft", version numbers, generic status.
- Page: Badge · Key: `0393ca7a6ce13a686389bcd81cf894f156a7345c`
- Variants: Style = Solid* | Moderate | Tonal | Outline; Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge success
Text badge for positive or completed status: "Active", "Paid", "Approved", "Live", "Verified".
- Page: Badge · Key: `1ccf90ffde07504ce44b43df01b9e30c745d57aa`
- Variants: Style = Solid* | Moderate | Tonal | Outline; Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Badge warning
Text badge for caution that needs attention but is not blocking: "Pending", "Low stock", "Deprecated", "Action needed".
- Page: Badge · Key: `f7291f56f7ed0618a926095b11ab46c5f7afee92`
- Variants: Style = Solid* | Moderate | Tonal | Outline; Size = Medium* | Small
- Booleans: Icon (off)
- Texts: `Label`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)

### Banner danger
Full-width page-level notice: sits between navigation and page content to communicate a system state, policy update, or persistent alert.
- Page: Banner · Key: `2693a654d4d851aae239a5decda112f693ee0461`
- Variants: Style = Subtle* | Moderate | Solid; Breakpoint = Desktop* | Tablet | Mobile
- Booleans: Title (off), Actions (off), Action 2 (on), Pager (off), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`, `✏️ Pager`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Banner info
Full-width page-level notice: sits between navigation and page content to communicate a system state, policy update, or persistent alert.
- Page: Banner · Key: `1d6d95aea3b23dee0b3e236321fc975a7cf19134`
- Variants: Style = Subtle* | Moderate | Solid; Breakpoint = Desktop* | Tablet | Mobile
- Booleans: Title (off), Actions (off), Action 2 (on), Pager (off), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`, `✏️ Pager`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Banner neutral
Full-width page-level notice: sits between navigation and page content to communicate a system state, policy update, or persistent alert.
- Page: Banner · Key: `fc670184c1f4850b63b5f39ef332e82b4bee5761`
- Variants: Style = Subtle* | Moderate | Solid; Breakpoint = Desktop* | Tablet | Mobile
- Booleans: Title (off), Actions (off), Action 2 (on), Pager (off), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`, `✏️ Pager`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Banner success
Full-width page-level notice: sits between navigation and page content to communicate a system state, policy update, or persistent alert.
- Page: Banner · Key: `ab8e71e791a08a493d2fe93ff5c1396bd18237e0`
- Variants: Style = Subtle* | Moderate | Solid; Breakpoint = Desktop* | Tablet | Mobile
- Booleans: Title (off), Actions (off), Action 2 (on), Pager (off), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`, `✏️ Pager`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Banner warning
Full-width page-level notice: sits between navigation and page content to communicate a system state, policy update, or persistent alert.
- Page: Banner · Key: `d601e564ee9ed84a987701c6b222590dbb43ed02`
- Variants: Style = Subtle* | Moderate | Solid; Breakpoint = Desktop* | Tablet | Mobile
- Booleans: Title (off), Actions (off), Action 2 (on), Pager (off), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`, `✏️ Pager`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Bottom navigation
An app's main sections, at the bottom of a phone screen: 3 to 5, always visible, one of them current.
- Page: Bottom navigation · Key: `7df3a88ce630659d9924bc872f9f2d15662fd989`
- Variants: Style = Floating* | Attached
- Booleans: Item 4 (on), Item 5 (off), Home indicator (on), Fade (on)
- Nested: "Item 1", "Item 2", "Item 3", "Item 4", "Item 5" = _parts / Bottom navigation item (exposed); texts `✏️ Label`; variants Current, State (their values: that component's own entry)

### Bottom sheet
A panel that slides up from the bottom of a phone screen: action sheets, filters, a short form, details next to a map.
- Page: Bottom sheet · Key: `d7a7637e5d24b306a6d6776fa95908445f49f317`
- Variants: Height = Auto* | Half | Full
- Booleans: Handle (on), Actions (off), Safe area (on)
- Slots: Content (put any content in them)
- Nested: "Header" = _parts / Bottom sheet header (exposed); texts `✏️ Title`, `✏️ Description`; variants Align, Back (their values: that component's own entry)
- Nested: "Cancel" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Apply" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Handle" = _parts / Bottom sheet handle (exposed); variants State (their values: that component's own entry)

### Breadcrumbs
A trail of links back up the hierarchy.
- Page: Breadcrumbs · Key: `e778936483975e02177b0352b5c41dac2bd03fed`
- Variants: Separator = Chevron* | Slash; Size = Medium* | Small
- Booleans: Level 2 (on), Level 3 (on), Level 4 (off), Level 5 (off)
- Nested: "Item", "Current page" = _parts / Breadcrumbs item (exposed); texts `✏️ Label`; variants Type, State, Size (their values: that component's own entry)

### Browser bar
A browser window's top bar for mock-ups, not tied to any browser: a tab and the address field.
- Page: Device · Key: `0393bcf0dcbd0634da030fc07247a479f490da9d`
- Variants: Breakpoint = Desktop* | Tablet | Mobile
- Texts: `✏️ Tab title`, `✏️ URL`

### Button / Icon button / Accent
- Page: Button · Key: `19c68aa6a14b0c60cbd1e7d9ed3992d9bb974ed2`
- Variants: Style = Solid* | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Button / Icon button / Brand
Actions in the brand colour.
- Page: Button · Key: `a03b7a4f6852ea3af39ff28dc7c72cea2cb392b9`
- Variants: Style = Solid* | Strong | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Button / Icon button / Danger
Destructive or irreversible actions (delete, remove, disconnect).
- Page: Button · Key: `891b7e53107fa8309b1da60147c845a8be9b46e7`
- Variants: Style = Solid* | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Button / Icon button / Elevated
For buttons placed over images or busy / complex backgrounds - the elevation shadow lifts the button so it stays legible and pops from the content behind it.
- Page: Button · Key: `ada369207ca85a4fb1c52670917497242b25773d`
- Variants: Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Button / Icon button / Glass
A see-through button for photos, video and colourful backgrounds: surface/glass/default (light 75%, dark 50%; hovered and pressed a little more opaque) with border/glass/default and the Glass effect (a background blur).
- Page: Button · Key: `0aefd9897f496bfbcf3207771113b016e41e1ffa`
- Variants: Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Button / Icon button / Inverse
For actions on dark or inverted surfaces (dark panels, imagery).
- Page: Button · Key: `f4d6e6fcb5af0a0a8025a63ce711c914f05873e9`
- Variants: Style = Solid* | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Button / Icon button / Neutral
Secondary / lower-emphasis actions on a normal surface.
- Page: Button · Key: `0f3e54b7a6828d8182b460ec08af7011156526a4`
- Variants: Style = Solid* | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Button / Text button / Accent
- Page: Button · Key: `66391c425f29b224da38eb3b506cde60142c4139`
- Variants: Style = Solid* | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)

### Button / Text button / Brand
Actions in the brand colour.
- Page: Button · Key: `22fcd0d41540826a4bcf995de0d5a044490b504e`
- Variants: Style = Solid* | Strong | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)

### Button / Text button / Danger
Destructive or irreversible actions (delete, remove, disconnect).
- Page: Button · Key: `a01079ddfa65209984db570442c4ec84bf2927c8`
- Variants: Style = Solid* | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)

### Button / Text button / Elevated
For buttons placed over images or busy / complex backgrounds - the elevation shadow lifts the button so it stays legible and pops from the content behind it.
- Page: Button · Key: `0ee6b9fe71fa2374c4619a51b7e75cf6328fe785`
- Variants: Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)

### Button / Text button / Glass
A see-through button for photos, video and colourful backgrounds: surface/glass/default (light 75%, dark 50%; hovered and pressed a little more opaque) with border/glass/default and the Glass effect (a background blur).
- Page: Button · Key: `31fc84ec4b0014fa82ac4ac74c865dbc759e330c`
- Variants: Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)

### Button / Text button / Inverse
For actions on dark or inverted surfaces (dark panels, imagery).
- Page: Button · Key: `b2b6c99facd67fbfd29a8f2ed911da0835de30fd`
- Variants: Style = Solid* | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)

### Button / Text button / Neutral
Secondary / lower-emphasis actions on a normal surface.
- Page: Button · Key: `1e6bad49ab3dd390e132924dab4e4a688202ad03`
- Variants: Style = Solid* | Tonal | Ghost | Outline; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Loading | Disabled | Focus visible
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)

### Button group / Accent
Related actions joined together: an icon toolbar, a few actions on one item, an action and its count, an action and its menu.
- Page: Button group · Key: `c9e78b784d48f4fce96bf5e2ea5b914e73350e29`
- Variants: Orientation = Horizontal* | Vertical; Style = Solid* | Tonal | Outline; Size = Medium* | Small
- Booleans: Button 2 (on), Button 3 (off), Button 4 (off)
- Nested: "Button 1", "Button 2", "Button 3", "Button 4", "Button last" = _parts / Button group item accent (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)

### Button group / Brand
Related actions joined together: an icon toolbar, a few actions on one item, an action and its count, an action and its menu.
- Page: Button group · Key: `876dc880e80e5223727e0becc0671a86b0dcdae9`
- Variants: Orientation = Horizontal* | Vertical; Style = Solid* | Strong | Tonal | Outline; Size = Medium* | Small
- Booleans: Button 2 (on), Button 3 (off), Button 4 (off)
- Nested: "Button 1", "Button 2", "Button 3", "Button 4", "Button last" = _parts / Button group item brand (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)

### Button group / Elevated
Related actions joined together: an icon toolbar, a few actions on one item, an action and its count, an action and its menu.
- Page: Button group · Key: `27562de3fb50f10cd43b7dce9777c0d1019e2013`
- Variants: Orientation = Horizontal* | Vertical; Size = Medium* | Small
- Booleans: Button 2 (on), Button 3 (off), Button 4 (off)
- Nested: "Button 1", "Button 2", "Button 3", "Button 4", "Button last" = _parts / Button group item elevated (exposed); texts `✏️ Label`; variants Type, State, Size (their values: that component's own entry)

### Button group / Neutral
Related actions joined together: an icon toolbar, a few actions on one item, an action and its count, an action and its menu.
- Page: Button group · Key: `89f697bc53512a82e052982040ff92ce80c297fc`
- Variants: Orientation = Horizontal* | Vertical; Style = Solid* | Tonal | Outline; Size = Medium* | Small
- Booleans: Button 2 (on), Button 3 (off), Button 4 (off)
- Nested: "Button 1", "Button 2", "Button 3", "Button 4", "Button last" = _parts / Button group item neutral (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)

### Calendar
A date-picking panel: displayed inline or inside a Date picker dropdown.
- Page: Calendar · Key: `59f02a55a07656296c8b5c2b3c1875cc20454f22`
- Variants: View = Day* | Day Range | Day Prices | Day Range Prices | Day + Time | Day + Time 12h | Day + Time + Presets | Day + Time + Presets 12h | Dual Month + Presets | Month | Year | Decade; Size = Medium* | Small
- Booleans: Extra Footer (off)
- Texts: `✏️ Extra Footer Text`
- Nested: "Month", "Today", "OK", "Now", "Year", "Range" = Button / Text button / Neutral (not exposed: find it by layer name); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6" and 36 more = _parts / Date day cell (not exposed: find it by layer name); texts `✏️ Day`; variants Size, State (their values: that component's own entry)
- Nested: "Time columns" = _parts / Time columns (exposed); variants Format (their values: that component's own entry)
- Nested: "Preset 1", "Preset 2", "Preset 3", "Preset 4", "Preset 5", "Month 1" and 35 more = _parts / Calendar option (not exposed: find it by layer name); texts `✏️ Label`; variants Type, State (their values: that component's own entry)

### Card
A card: the surface, an optional Media, a Card header and one Content slot.
- Page: Card · Key: `a01739d0f8ac2e19b2042d566247a54ad1ab28ab`
- Variants: Style = Outline* | Elevated | Filled; Layout = Vertical* | Horizontal; Padding = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Focus visible
- Booleans: Media (on), Header (on), Slot (on), Arrow (off)
- Slots: Content (put any content in them)
- Nested: "Card header" = Card header (exposed); texts `✏️ Weekday`, `✏️ Day`, `✏️ Eyebrow`, `✏️ Title`, `✏️ Subtitle`, `✏️ Meta`; variants Size (their values: that component's own entry)

### Card header
The heading row of a panel, for the top of a Card container: on the left an Icon tile, an Avatar or a Date (weekday + day), then Eyebrow, Title and Subtitle, then on the right a Meta text, a Badge, a Link, a Button or a Menu.
- Page: Card · Key: `a46735b755ada5b3b3ea7d20be8403a3657d86f5`
- Variants: Size = Medium* | Small
- Booleans: Icon tile (off), Avatar (off), Date (off), Eyebrow (off), Subtitle (off), Meta (off), Badge (off), Link (off), Button (off), Menu (off)
- Texts: `✏️ Weekday`, `✏️ Day`, `✏️ Eyebrow`, `✏️ Title`, `✏️ Subtitle`, `✏️ Meta`
- Nested: "Icon tile" = Icon tile neutral (exposed); variants Style, Size, Shape (their values: that component's own entry)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Badge" = Badge neutral (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "Link" = Link (exposed); texts `✏️ Label`; variants State, Size (their values: that component's own entry)
- Nested: "Button" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Menu" = Menu button / Neutral (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)

### Card image
A photo card with the text on it: a destination, a deal, a story.
- Page: Card · Key: `8bcab5bd4e41a85eae29fade6a3dfd539aec8915`
- Variants: Size = Medium* | Large; Text = Light* | Dark; State = Enabled* | Hovered | Focus visible
- Booleans: Badge (off), Eyebrow (on), Description (on), Chevron (on)
- Texts: `✏️ Eyebrow`, `✏️ Title`, `✏️ Description`
- Nested: "Badge" = Badge glass (exposed); texts `Label`; variants Size (their values: that component's own entry)

### Card reveal
A large link card that shows its photo when it is hovered or focused: quiet at rest (a label in the brand colour, a title and an underlined link on background/neutral/subtle), then the photo rises in under the Shade and Scrim / Top and bottom layers and the text turns white (every text keeps AA on a
- Page: Card · Key: `d49f95ff662c4a54d848994d256d75ad6987c6f3`
- Variants: Size = Medium* | Large; State = Enabled* | Hovered | Focus visible
- Booleans: Label (on), Link (on)
- Texts: `✏️ Label`, `✏️ Title`, `✏️ Link`

### Carousel cards
A row of cards that pages sideways: products, articles, features.
- Page: Carousel · Key: `a2fb27f7e0ffa152c55b8630b8f0e9dcfa1afa24`
- Booleans: View all (off), Arrows (on), Dots (on)
- Texts: `✏️ Title`
- Slots: Slides (put any content in them)
- Nested: "View all" = Link (exposed); texts `✏️ Label`; variants State, Size (their values: that component's own entry)
- Nested: "Previous", "Next" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Dots" = Pagination dots (exposed); texts `✏️ Label`; variants Style, Size (their values: that component's own entry)

### Carousel hero
A hero carousel: one slide at a time on a home or landing page.
- Page: Carousel · Key: `ded0b14f60eb9dbf5eecd23e7183b063d3eb2438`
- Variants: State = Enabled* | Hovered; Autoplay = Off* | Playing | Paused
- Booleans: Description (on), Arrows (on)
- Texts: `✏️ Title`, `✏️ Description`
- Nested: "Action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Previous", "Next", "Pause", "Play" = Button / Icon button / Glass (exposed); variants Size, State (their values: that component's own entry)
- Nested: "Dots" = Pagination dots (exposed); texts `✏️ Label`; variants Style, Size (their values: that component's own entry)

### Chart area
A mirror of an Apache ECharts chart: in code every chart is drawn by Apache ECharts, the open source charting library, with the system's colours and text.
- Page: Chart · Key: `00c16d13f4551dbca559a9f2cf3c4094e54fa184`
- Booleans: Header (on), Legend (on)
- Nested: "Sign-ups" = _parts / Chart legend item (not exposed: find it by layer name); texts `✏️ Label`; variants Shape (their values: that component's own entry)

### Chart bar
A mirror of an Apache ECharts chart: in code every chart is drawn by Apache ECharts, the open source charting library, with the system's colours and text.
- Page: Chart · Key: `438af426ff96687a7b1508b52adc5244942bfeb3`
- Booleans: Header (on), Legend (on)
- Nested: "Product A", "Product B", "Product C" = _parts / Chart legend item (not exposed: find it by layer name); texts `✏️ Label`; variants Shape (their values: that component's own entry)

### Chart card
A card for one chart, with its controls.
- Page: Chart · Key: `e12e40e9948c3a2ef5e0741449c32e015bf96753`
- Variants: Style = Outline* | Elevated
- Booleans: Description (on), View switch (off), Period (on), Menu (on), Summary (off), Footer (off)
- Texts: `✏️ Title`, `✏️ Description`, `✏️ Value`, `✏️ Updated`
- Slots: Chart (put any content in them)
- Nested: "View switch" = Segmented control (exposed); variants Style, Shape, Size (their values: that component's own entry)
- Nested: "Period", "Menu" = Menu button / Neutral (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)
- Nested: "Change" = Badge success (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "Link" = Link (exposed); texts `✏️ Label`; variants State, Size (their values: that component's own entry)

### Chart donut
A mirror of an Apache ECharts chart: in code every chart is drawn by Apache ECharts, the open source charting library, with the system's colours and text.
- Page: Chart · Key: `693ef8943a8e731d4a5cbd69ee2b15a4b225815e`
- Booleans: Header (on), Legend (on)
- Nested: "Direct 42%", "Search 24%", "Social 16%", "Email 9%", "Referral 5%", "Other 4%" = _parts / Chart legend item (not exposed: find it by layer name); texts `✏️ Label`; variants Shape (their values: that component's own entry)

### Chart heat map
A mirror of an Apache ECharts chart: in code every chart is drawn by Apache ECharts, the open source charting library, with the system's colours and text.
- Page: Chart · Key: `838733421a51b40de60b802c94633855a8f9b91e`
- Booleans: Header (on), Legend (on)

### Chart line
A mirror of an Apache ECharts chart: in code every chart is drawn by Apache ECharts, the open source charting library, with the system's colours and text.
- Page: Chart · Key: `3c4a3b1dba159d7cd64ed81e5b394a2d21a4138d`
- Booleans: Header (on), Legend (on)
- Nested: "Product A", "Product B", "Product C" = _parts / Chart legend item (not exposed: find it by layer name); texts `✏️ Label`; variants Shape (their values: that component's own entry)

### Chart stacked bar
A mirror of an Apache ECharts chart: in code every chart is drawn by Apache ECharts, the open source charting library, with the system's colours and text.
- Page: Chart · Key: `f7c8a22eedfca2f8c9fbcf652f398a8daee0bd5d`
- Booleans: Header (on), Legend (on)
- Nested: "Online", "Retail", "Partners", "Other" = _parts / Chart legend item (not exposed: find it by layer name); texts `✏️ Label`; variants Shape (their values: that component's own entry)

### Chat conversation
One conversation in an inbox: who, the last message and when.
- Page: Chat · Key: `e6bc173f88bef810c8848fa0fee080505a2d2da0`
- Variants: Unread = False* | True; State = Enabled* | Hovered | Selected | Focus visible
- Texts: `✏️ Name`, `✏️ Time`, `✏️ Message`
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Counter" = Counter brand (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)

### Chat message
One message in a conversation, a full-width row (set it to Fill).
- Page: Chat · Key: `8117b2abd8d25a07ab2490fbbda402e56a189d70`
- Variants: Direction = Incoming* | Outgoing; Content = Text* | Attachment
- Booleans: Meta (on), Avatar (on), Name (off), Caption (off)
- Texts: `✏️ Text`, `✏️ Name`, `✏️ File name`, `✏️ File size`, `✏️ Caption`
- Swaps: `Icon` (default Lucide Icons / File)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Meta" = _parts / Chat message meta (exposed); texts `✏️ Time`; variants Status (their values: that component's own entry)

### Chat message box
Where a message is written: Attach (on: a Plus icon button), a Text input (its label off: an aria-label names it, the placeholder says "Message"), Voice (off: a Mic icon button) and Send (a brand icon button).
- Page: Chat · Key: `20ee8b968c6eb119def1ea2979b196daee4cb68d`
- Variants: Filled = False* | True; State = Enabled* | Active | Focus visible | Disabled
- Booleans: Attach (on), Voice (off)
- Nested: "Attach", "Voice" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Text input" = Text input / Default label (exposed); texts `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Input Text`, `↳ ✏️ Suffix`; variants State, Filled, Size (their values: that component's own entry)
- Nested: "Send" = Button / Icon button / Brand (exposed); variants Style, Size, State (their values: that component's own entry)

### Chat typing indicator
Shows that the other person is typing: their avatar and a neutral bubble with three dots.
- Page: Chat · Key: `051560a8e65ef2234d721401137e4d4c3fcd0623`
- Booleans: Avatar (on)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)

### Chat window
A ready-to-use chat: a support chat on a website or an app.
- Page: Chat · Key: `d8e59615274d56f971f95f991bf34c7a829af23a`
- Variants: Type = Floating* | Fullscreen; Footer = Composer* | Ended
- Booleans: Back (on), Menu (on), Close (on), Notice (off)
- Texts: `✏️ Name`, `✏️ Status`, `✏️ Ended text`
- Slots: Messages (put any content in them)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Menu" = Menu button / Neutral (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)
- Nested: "Close", "Back" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Inline message" = Inline message info (exposed); texts `✏️ Title`, `✏️ Message`; variants Style, Size (their values: that component's own entry)
- Nested: "Message box" = Chat message box (exposed); variants Filled, State (their values: that component's own entry)
- Nested: "Start a new chat" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Checkbox
Checkboxes allow users to select one or more items from a list, or to turn an option on or off.
- Page: Checkbox · Key: `14cbc56550149851876255304d453402e8e9bf35`
- Variants: Checked = Unchecked* | Checked | Indeterminate; State = Enabled* | Hovered | Pressed | Focus visible | Error | Read Only | Disabled; Size = Medium* | Small
- Booleans: Label (on), Description (off), Feedback Message (off)
- Texts: `✏️ Label`, `✏️ Description`
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Checkbox card
A checkbox card: the whole card is the target.
- Page: Checkbox · Key: `9ae3de7e6d2fe92f14b4b6c1251681c4d6a051ec`
- Variants: Style = Outline* | Elevated; Selected = Off* | On; State = Enabled* | Hovered | Error | Focus visible | Disabled; Size = Medium* | Small
- Booleans: Icon (off), Description (on), Value (off), Feedback Message (off)
- Texts: `✏️ Title`, `✏️ Description`, `✏️ Value`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Checkbox group
A form field for picking any number of options under one question ("Notifications": Email, SMS, Push).
- Page: Checkbox · Key: `4bad762aecb437a5168faa1ba33eb85a792f4a88`
- Variants: Size = Medium* | Small; Orientation = Vertical* | Horizontal
- Booleans: Feedback Message (off)
- Slots: Options (put any content in them)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Chip filter
Filter chips let users refine content: a compact row of filters, e.g.
- Page: Chip · Key: `a8b8514c15b9dd21418d6c972d4d1ed90ca0babe`
- Variants: Type = Toggle* | Dropdown | Category; Style = Tonal* | Outlined | Elevated; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Selected = False* | True
- Booleans: Leading Icon (on), Count (off)
- Texts: `✏️ Label`, `✏️ Count`
- Swaps: `↳ Leading Icon` (default Lucide Icons / CirclePlus)

### Chip input
Input chips represent discrete values entered by the user: email addresses in a To field, tags in a tagging input, or applied filter conditions.
- Page: Chip · Key: `679407fed2977d7a7d2c503278e93e9a2f4edcc5`
- Variants: Leading = None* | Icon | Avatar; Style = Tonal* | Tonal Brand | Outlined | Elevated; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Focus visible | Disabled
- Booleans: Dismissible (on)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)

### Chip suggestion
Suggestion chips present contextual, AI-generated, or system-suggested options to narrow the user's intent or speed up a task.
- Page: Chip · Key: `2715a81fd549797c044c71f515d3f811542cd7bc`
- Variants: Style = Tonal* | Outlined | Elevated; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Selected = False* | True
- Booleans: Leading Icon (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)

### Combobox / Default label
A combobox combines a text input with a dropdown list: users can type to filter options or select from the full list.
- Page: Combobox · Key: `ae1b52b3d2530e13b1dc1a0dbaf80dbb6186bbe0`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (on), Leading Icon (off), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Placeholder`, `✏️ Value`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Clear", "Chevron button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Listbox" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Combobox / Floating label
Combobox with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Combobox · Key: `aaf8af60f7469e68dc84a2edc7eb0e31ca49e9d3`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True
- Booleans: Leading Icon (off), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Label`, `✏️ Placeholder`, `✏️ Value`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Clear", "Chevron button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Listbox" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Comment
One comment: who wrote it, when, and what.
- Page: Comment thread · Key: `542cc7455a3c82da03c64207a008c5643b37838b`
- Variants: Type = Comment* | Reply
- Booleans: Badge (off), React (off), Resolve (off), Menu (off), Line (off)
- Texts: `✏️ Name`, `✏️ Time`, `✏️ Text`
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Badge" = Badge neutral (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "React", "Resolve" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Menu" = Menu button / Neutral (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)

### Comment composer
Where a comment or a reply is written: the writer's avatar, a Text area (its label off: the placeholder says what to do, and in code an aria-label names it) and the Cancel / Comment buttons.
- Page: Comment thread · Key: `550f115563b0d9e28327e42666e04dca7a4ad3b8`
- Variants: Filled = False* | True
- Booleans: Cancel (on)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Text area" = Text area / Default label (exposed); texts `✏️ Placeholder`, `✏️ Input Text`; variants State, Filled, Size (their values: that component's own entry)
- Nested: "Cancel" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Comment" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Comment thread
A comment and its replies on a card.
- Page: Comment thread · Key: `f0eac23b67c21625635f2c2db656279780e0e86f`
- Variants: Resolved = False* | True
- Booleans: Replies (on), More replies (off), Reply 2 (on), Reply box (on)
- Texts: `✏️ Resolved text`
- Nested: "Comment", "Reply 1", "Reply 2" = Comment (exposed); texts `✏️ Name`, `✏️ Time`, `✏️ Text`; variants Type (their values: that component's own entry)
- Nested: "Link" = Link (exposed); texts `✏️ Label`; variants State, Size (their values: that component's own entry)
- Nested: "Reply box" = Comment composer (exposed); variants Filled (their values: that component's own entry)
- Nested: "Reopen" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Counter accent
A numeric badge that shows counts: unread messages, pending tasks, notifications, or cart items.
- Page: Counter · Key: `aca06cca49c71f7cebecb821998aebeb3b55e00e`
- Variants: Style = Solid* | Moderate | Outline; Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Counter brand
A numeric badge that shows counts: unread messages, pending tasks, notifications, or cart items.
- Page: Counter · Key: `03f8ccbe4d251efb44d1283bd0946d4415134053`
- Variants: Style = Solid* | Moderate | Outline | Strong; Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Counter danger
A numeric badge that shows counts: unread messages, pending tasks, notifications, or cart items.
- Page: Counter · Key: `d3b736fdac4d62435dedf1f231ef629e16e1eb9c`
- Variants: Style = Solid* | Moderate | Outline | Dot; Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Counter elevated
Numeric badge for elevated surfaces: images, map tiles, coloured cards, overlays.
- Page: Counter · Key: `6d248906f4ba82ba43a7227a022d4e23766cb0f5`
- Variants: Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Counter info
A numeric badge that shows counts: unread messages, pending tasks, notifications, or cart items.
- Page: Counter · Key: `0c83445f76b29433fd087aa18f86406505075881`
- Variants: Style = Solid* | Moderate | Outline; Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Counter inverse
A numeric badge that shows counts: unread messages, pending tasks, notifications, or cart items.
- Page: Counter · Key: `edffcb57c724cf24edf94bca283fc68d8742edc9`
- Variants: Style = Solid* | Moderate | Outline; Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Counter neutral
A numeric badge that shows counts: unread messages, pending tasks, notifications, or cart items.
- Page: Counter · Key: `30e878ec07d3d8cad3182744e27a5592e6d06faa`
- Variants: Style = Solid* | Moderate | Outline; Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Counter success
A numeric badge that shows counts: unread messages, pending tasks, notifications, or cart items.
- Page: Counter · Key: `9ed907a42e76369fc4d34ec060619fd5fe1aba10`
- Variants: Style = Solid* | Moderate | Outline; Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Counter warning
A numeric badge that shows counts: unread messages, pending tasks, notifications, or cart items.
- Page: Counter · Key: `0e1ba3a48ba891e31d3d72bf8e7c6173a453eff0`
- Variants: Style = Solid* | Moderate | Outline; Size = Medium* | Small | Large
- Booleans: Ring (off)
- Texts: `✏️ Count`

### Date picker / Default label
A date picker field: a Select-style trigger that opens a Calendar panel to let users choose a date.
- Page: Date picker · Key: `e78b1284250941852f419ab24891244eeda7ee11`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (on), Leading Icon (off), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Placeholder`, `✏️ Value`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Clear", "Calendar button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Calendar" = Calendar (exposed); texts `✏️ Extra Footer Text`; variants View, Size (their values: that component's own entry)

### Date picker / Floating label
Date picker with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Date picker · Key: `1853ea1d04da9df63261670faadb9899248186ce`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True
- Booleans: Leading Icon (off), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Label`, `✏️ Placeholder`, `✏️ Value`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Clear", "Calendar button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Calendar" = Calendar (exposed); texts `✏️ Extra Footer Text`; variants View, Size (their values: that component's own entry)

### Description list
Label / value pairs for details pages and side panels (order details, profiles, file info, ticket sidebars).
- Page: Description list · Key: `cff5b4e91cf640dad76915a923d075f82a86e9bb`
- Booleans: Title (on), Action (off)
- Texts: `✏️ Title`
- Slots: Rows (put any content in them)
- Nested: "Edit" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Description list item
One label / value pair.
- Page: Description list · Key: `6f979eea66604ffb94b988190625e450ad11f39b`
- Variants: Layout = Inline* | Stacked; Size = Medium* | Small
- Booleans: Divider (on)
- Texts: `✏️ Label`
- Slots: Value (put any content in them)

### Device overlay
Phone chrome to put on top of a screen: the Status bar pinned to the top and the Home indicator to the bottom, in a transparent frame (iOS 393 x 852 · Android 412 x 915).
- Page: Device · Key: `70d8a16cb7d48e9b8e95427986e78305e132384e`
- Variants: Platform = iOS* | Android; Content = Auto* | Dark | Light
- Nested: "Status bar" = Status bar (exposed); variants Platform, Content (their values: that component's own entry)
- Nested: "Home indicator" = Home indicator (exposed); variants Platform, Content (their values: that component's own entry)

### Divider
A thin line that separates groups of content.
- Page: Divider · Key: `d63ef4d8a95596aabd8d1afb80c120b5a0e7825b`
- Variants: Orientation = Horizontal* | Vertical; Label = None* | Start | Center | End; Style = Subtle* | Strong
- Texts: `✏️ Label`

### Drawer
Side-panel overlay for longer tasks and forms: a full-height panel that slides in from the left or right.
- Page: Drawer · Key: `eed850d44512ce2bc40a5505664e883c2c8bbd72`
- Variants: Size = Medium* | Large | Small; Position = Left* | Right
- Booleans: Description (off), Actions (on), Cancel (on)
- Texts: `✏️ Title`, `✏️ Description`
- Slots: Content (put any content in them)
- Nested: "Cancel" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Empty state error
What a list, table, search or page shows when there is nothing to show.
- Page: Empty state · Key: `75b3c650abadc2a3049177eb47751d42d496ac15`
- Variants: Size = Medium* | Small | Large
- Booleans: Icon (on), Illustration (off), Description (on), Actions (on), Primary action (on), Secondary action (off)
- Texts: `✏️ Title`, `✏️ Description`
- Nested: "Icon" = Icon tile danger (exposed); variants Style, Size, Shape (their values: that component's own entry)
- Nested: "Primary action", "Secondary action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Empty state first use
What a list, table, search or page shows when there is nothing to show.
- Page: Empty state · Key: `53ca48e2dc309b0812659f8c7cc2d3ec23a1211c`
- Variants: Size = Medium* | Small | Large
- Booleans: Icon (on), Illustration (off), Description (on), Actions (on), Primary action (on), Secondary action (off)
- Texts: `✏️ Title`, `✏️ Description`
- Nested: "Icon" = Icon tile neutral (exposed); variants Style, Size, Shape (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Secondary action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Empty state no access
What a list, table, search or page shows when there is nothing to show.
- Page: Empty state · Key: `bf7b6917d7d32d6185157a13d2edbafbf445d164`
- Variants: Size = Medium* | Small | Large
- Booleans: Icon (on), Illustration (off), Description (on), Actions (on), Primary action (on), Secondary action (off)
- Texts: `✏️ Title`, `✏️ Description`
- Nested: "Icon" = Icon tile neutral (exposed); variants Style, Size, Shape (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Secondary action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Empty state no results
What a list, table, search or page shows when there is nothing to show.
- Page: Empty state · Key: `80a1f3908a5b6d8002a424f9756afee2ad44758a`
- Variants: Size = Medium* | Small | Large
- Booleans: Icon (on), Illustration (off), Description (on), Actions (on), Primary action (on), Secondary action (off)
- Texts: `✏️ Title`, `✏️ Description`
- Nested: "Icon" = Icon tile neutral (exposed); variants Style, Size, Shape (their values: that component's own entry)
- Nested: "Primary action", "Secondary action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Feature item
One feature or benefit: an Icon tile, a title and a short description.
- Page: Feature item · Key: `d6d6372f4e409a6ef5e9b8a245e942dccbda194d`
- Variants: Size = Medium* | Large; Layout = Inline* | Stacked
- Booleans: Icon tile (on), Description (on)
- Texts: `✏️ Title`, `✏️ Description`
- Nested: "Icon tile" = Icon tile brand (exposed); variants Style, Size, Shape (their values: that component's own entry)

### File upload
File upload lets users attach one or more files by clicking to browse or dragging and dropping onto a zone.
- Page: File upload · Key: `1e4180b634ccb5afcc8a18138bf4063b4f50f747`
- Variants: State = Default* | Hovered | Focus visible | Disabled | Error
- Booleans: Label (on), Has files (off), Feedback Message (off)
- Slots: Files (put any content in them)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Flag
Country flag: SVG vector art, for mock-ups: the 30 most used countries.
- Page: Flag · Key: `dabb4ba82c6dc3a2541a7f04472345169881cc27`
- Variants: Country = United States* | United Kingdom | Canada | Australia | Germany | France | Spain | Italy | Netherlands | Portugal | Brazil | Mexico | India | Japan | China | South Korea | Singapore | UAE | Sweden | Norway | Denmark | Finland | Switzerland | Austria | Poland | Belgium | Ireland | Greece | Turkey | South Africa; Shape = Circle* | Rectangle; Size = Medium* | XSmall | Small

### Floating action button
The main action of a screen, floating over the content at the bottom right: compose, add, open the chat.
- Page: Floating action button · Key: `32367c48468f0828b16f975cbab7e7d096604cd1`
- Variants: Type = Icon* | Extended; Size = Medium* | Small | Large; Color = Brand* | Brand strong | Elevated; State = Enabled* | Hovered | Pressed | Focus visible | Disabled
- Booleans: Notification (off)
- Texts: `✏️ Label`
- Swaps: `Icon` (default Lucide Icons / Plus)
- Nested: "Notification" = Counter danger (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)

### Footer
The site footer: the logo and a short intro, up to three columns of links, and a legal row.
- Page: Footer · Key: `324b6e41619f2efab2b99b72dcb87ee13a92bc9d`
- Variants: Style = Default* | Strong; Breakpoint = Desktop* | Tablet | Mobile
- Booleans: Column 3 (on), Legal links (on)
- Texts: `✏️ Intro`, `✏️ Copyright`
- Nested: "Logo" = Logo (exposed); variants Type, Tone (their values: that component's own entry)

### Home indicator
The bottom gesture bar for mock-ups: iOS home indicator (134 x 5 pill in the 34px safe area) · Android gesture handle (108 x 4 in 24px).
- Page: Device · Key: `e9d01bf9bcfa3ccd0a59b9d6042c0d96b901c393`
- Variants: Platform = iOS* | Android; Content = Auto* | Dark | Light

### Icon tile accent
An icon on an accent tile, for the brand’s second colour, next to brand tiles that should stand apart.
- Page: Icon tile · Key: `5487482a24d57e4e9baf5be5bdcf5fe30b6a4747`
- Variants: Style = Moderate* | Tonal | Solid; Size = Medium* | XSmall | Small | Large | XLarge; Shape = Square* | Circle
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Icon tile brand
An icon on a brand tile, for brand features and highlights: a feature list, a summary card, an onboarding step.
- Page: Icon tile · Key: `51c0d3357026fc46e86c0f0658c0a94e2ca55073`
- Variants: Style = Moderate* | Tonal | Solid | Strong; Size = Medium* | XSmall | Small | Large | XLarge; Shape = Square* | Circle
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Icon tile danger
An icon on a danger tile, for errors and destructive things: a failed step, a blocked item.
- Page: Icon tile · Key: `f1168e587801c68e0788a024dfcc587d1525e357`
- Variants: Style = Moderate* | Tonal | Solid; Size = Medium* | XSmall | Small | Large | XLarge; Shape = Square* | Circle
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Icon tile glass
An icon on a glass tile, for photos and colourful backgrounds: see-through glass (surface/glass/default) with a light rim and a background blur (the Glass effect).
- Page: Icon tile · Key: `7a5e0282ca8f556bf6028d052aa821129d445541`
- Variants: Size = Medium* | XSmall | Small | Large | XLarge; Shape = Square* | Circle
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Icon tile info
An icon on an info tile, for neutral information: a tip, an update, a scheduled event.
- Page: Icon tile · Key: `dc86249954b1c69509d5edacd3ddaa4c7966e023`
- Variants: Style = Moderate* | Tonal | Solid; Size = Medium* | XSmall | Small | Large | XLarge; Shape = Square* | Circle
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Icon tile neutral
An icon on a neutral tile, for quiet icons that only label: categories, settings rows, file types.
- Page: Icon tile · Key: `2fd5d6770f3055d333a22c33b9bd611a56837ad6`
- Variants: Style = Moderate* | Tonal | Solid; Size = Medium* | XSmall | Small | Large | XLarge; Shape = Square* | Circle
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Icon tile success
An icon on a success tile, for done and positive things: a completed step, a payment received.
- Page: Icon tile · Key: `36fd6ef6170459fb3676102fc6c1dca2489eceab`
- Variants: Style = Moderate* | Tonal | Solid; Size = Medium* | XSmall | Small | Large | XLarge; Shape = Square* | Circle
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Icon tile warning
An icon on a warning tile, for things that need attention: a pending review, low stock.
- Page: Icon tile · Key: `da943829b89a5ee12c55a5eb408b2eafda8e83ba`
- Variants: Style = Moderate* | Tonal | Solid; Size = Medium* | XSmall | Small | Large | XLarge; Shape = Square* | Circle
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Inline message danger
Inline contextual notification for errors, warnings, tips, and confirmations.
- Page: Inline message · Key: `627be634c07fbedd8202f62fb3eb2d248221fc3d`
- Variants: Style = Subtle* | Moderate | Outline | Solid | Bare; Size = Medium* | Small
- Booleans: Title (off), Actions (off), Action 2 (on), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Inline message info
Inline contextual notification for errors, warnings, tips, and confirmations.
- Page: Inline message · Key: `f996b4a63e02b70ea368e579130e987668891576`
- Variants: Style = Subtle* | Moderate | Outline | Solid | Bare; Size = Medium* | Small
- Booleans: Title (off), Actions (off), Action 2 (on), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Inline message neutral
Inline contextual notification for errors, warnings, tips, and confirmations.
- Page: Inline message · Key: `56f5a3ac59d2974c698342be5945f4d0c043bfc5`
- Variants: Style = Subtle* | Moderate | Outline | Solid | Bare; Size = Medium* | Small
- Booleans: Title (off), Actions (off), Action 2 (on), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Inline message success
Inline contextual notification for errors, warnings, tips, and confirmations.
- Page: Inline message · Key: `787849b6888ac49b86b5d69d7627d092eb58c905`
- Variants: Style = Subtle* | Moderate | Outline | Solid | Bare; Size = Medium* | Small
- Booleans: Title (off), Actions (off), Action 2 (on), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Inline message warning
Inline contextual notification for errors, warnings, tips, and confirmations.
- Page: Inline message · Key: `518bd9dde161ecd877f8ddc8d75e396c3d0176d4`
- Variants: Style = Subtle* | Moderate | Outline | Solid | Bare; Size = Medium* | Small
- Booleans: Title (off), Actions (off), Action 2 (on), Dismiss (off)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action 1", "Action 2" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 1", "Action 2" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Keyboard
A mobile keyboard for mock-ups (a close approximation, not Apple / Google artwork).
- Page: Keyboard · Key: `ac7fe4b5c5b1b7f3e3695466d1b3a15a3d4d5f94`
- Variants: Platform = iOS* | Android; Layout = Letters* | Number pad; Return = Default* | Action
- Booleans: Mic (on)
- Texts: `✏️ Return label`

### Link
A standalone text link ("Forgot password?", "Learn more", footer links).
- Page: Link · Key: `554de154796bc1c42fca75487023d1841792c0de`
- Variants: State = Enabled* | Hovered | Pressed | Focus visible; Size = Medium* | Small | Large
- Booleans: Icon (off)
- Texts: `✏️ Label`
- Swaps: `↳ Icon` (default Lucide Icons / ExternalLink)

### Link Inverse
The Link for inverse (dark) surfaces: foreground/inverse/default / hovered / pressed, Focus/Inverse ring.
- Page: Link · Key: `711d6e63f9813dac1275419ba5c07e68e7137783`
- Variants: State = Enabled* | Hovered | Pressed | Focus visible; Size = Medium* | Small | Large
- Booleans: Icon (off)
- Texts: `✏️ Label`
- Swaps: `↳ Icon` (default Lucide Icons / ExternalLink)

### List
A list of List items.
- Page: List item · Key: `30dfd86b4d0b89e2738b91600a6b615a143069c1`
- Variants: Style = Plain* | Inset; Size = Medium* | Small | Large
- Booleans: Header (off), Item 6 (off), Item 7 (off), Item 8 (off)
- Texts: `✏️ Header`
- Nested: "Item 1", "Item 2", "Item 3", "Item 4", "Item 5" = List item (not exposed: find it by layer name); texts `✏️ Title`, `✏️ Subtitle`, `✏️ Value`; variants State, Size, Tone (their values: that component's own entry)

### List item
One row of a List: settings, contacts, notifications, search results.
- Page: List item · Key: `7fefbb94f91c17423895009fd92444693877f36c`
- Variants: State = Enabled* | Hovered | Pressed | Focus visible | Selected | Disabled | Static; Size = Medium* | Small | Large; Tone = Default* | Danger
- Booleans: Icon (on), Avatar (off), Checkbox (off), Radio (off), Subtitle (on), Value (off), Badge (off), Counter (off), Switch (off), Menu (off), Chevron (on), Divider (off)
- Texts: `✏️ Title`, `✏️ Subtitle`, `✏️ Value`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Checkbox" = Checkbox (exposed); texts `✏️ Label`, `✏️ Description`; variants Checked, State, Size (their values: that component's own entry)
- Nested: "Radio" = Radio (exposed); texts `✏️ Label`, `✏️ Description`; variants Selected, State, Size (their values: that component's own entry)
- Nested: "Badge" = Badge neutral (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "Counter" = Counter neutral (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)
- Nested: "Switch" = Switch (exposed); texts `✏️ Label`, `✏️ Description`; variants Selected, State, Size (their values: that component's own entry)
- Nested: "Menu" = _parts / List item action (exposed); variants State (their values: that component's own entry)

### Listbox
The dropdown list of Select, Combobox, Multi-select and Phone input, and the action menu.
- Page: Listbox · Key: `91315dc027123f681c157dc01a4643e00e1bbb78`
- Variants: Size = Medium* | Large; Empty = False* | True
- Booleans: Search (off), Loading (off), Item 1 (on), Item 2 (on), Item 3 (on), Item 4 (on), Item 5 (on), Item 6 (on), Item 7 (on), Item 8 (on), Item 9 (off), Item 10 (off), Scrollbar (off)
- Texts: `✏️ Loading`
- Nested: "Search" = _parts / Listbox search (exposed); texts `✏️ Placeholder`, `✏️ Value`; variants Size, State, Filled (their values: that component's own entry)
- Nested: "Item 1", "Item 2", "Item 3", "Item 4", "Item 5", "Item 6" and 4 more = _parts / Listbox option (exposed); texts `✏️ Label`, `✏️ Description`, `✏️ Value`; variants Size, Tone, Selected, State (their values: that component's own entry)
- Nested: "Empty" = Empty state no results (exposed); texts `✏️ Title`, `✏️ Description`; variants Size (their values: that component's own entry)

### Logo
The product logo, used by the Navigation bar, the Sidebar and the preview screens.
- Page: Logo · Key: `6dbc0c5c4884d9038865b778da9e3d051870381b`
- Variants: Type = Full* | Mark; Tone = Default* | On dark

### Menu button / Brand
A button that opens a menu, on the Button's rules (sizes 36 / 44 / 56, colours, focus rings) Text: the button's side padding and one label row (leading icon, label, chevron, 8 apart), the round-side room on pill brands; Icon: the Icon Button's square.
- Page: Menu button · Key: `f53663f800cc656f613737f37c6911a6cd39dd79`
- Variants: Type = Text* | Icon; Style = Ghost* | Tonal | Outline | Solid | Strong; State = Enabled* | Hovered | Open | Focus visible | Disabled; Size = Medium* | Small | Large
- Booleans: Leading Icon (off), Dropdown (off)
- Texts: `✏️ Label`
- Swaps: `Icon` (default Lucide Icons / Ellipsis), `↳ Leading Icon` (default Lucide Icons / Plus)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Menu button / Neutral
A button that opens a menu, on the Button's rules (sizes 36 / 44 / 56, colours, focus rings) Text: the button's side padding and one label row (leading icon, label, chevron, 8 apart), the round-side room on pill brands; Icon: the Icon Button's square.
- Page: Menu button · Key: `aeb9341fc2e72bcf3e2c12b7660f123aa543dcbb`
- Variants: Type = Text* | Icon; Style = Ghost* | Tonal | Outline | Solid; State = Enabled* | Hovered | Open | Focus visible | Disabled; Size = Medium* | Small | Large
- Booleans: Leading Icon (off), Dropdown (off)
- Texts: `✏️ Label`
- Swaps: `Icon` (default Lucide Icons / Ellipsis), `↳ Leading Icon` (default Lucide Icons / Plus)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Modal
Focused overlay for blocking decisions, short forms, and quick-edits.
- Page: Modal · Key: `fc2b5783f3d76e621c2061c80c3e2d2503171da5`
- Variants: Size = Medium* | Large | Small; Type = Default* | Destructive
- Booleans: Title (on), Icon (off), Description (on), Slot (on), Actions (on), Note (off), Cancel (on)
- Texts: `✏️ Title`, `✏️ Description`, `✏️ Note`
- Swaps: `✏️ Icon` (default Lucide Icons / Info)
- Slots: Content (put any content in them)
- Nested: "Cancel" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Danger (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Modal brand
A Modal with a bold brand header: the Logo, the title and a description on background/brand/strong, the content and actions below.
- Page: Modal · Key: `67a1fcdbe23234f4ebcbfc7637eb37cd93670906`
- Variants: Size = Medium* | Large | Small
- Booleans: Logo (on), Description (on), Slot (on), Actions (on), Note (off), Cancel (on)
- Texts: `✏️ Title`, `✏️ Description`, `✏️ Note`
- Slots: Content (put any content in them)
- Nested: "Logo" = Logo (exposed); variants Type, Tone (their values: that component's own entry)
- Nested: "Cancel" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Multi-select / Default label
A multi-select field lets users pick multiple options from a dropdown: selections appear as removable chips inside the trigger.
- Page: Multi-select · Key: `b3d4da0f77f06501cbff97497bb41f0de0c9db36`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (on), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Placeholder`
- Slots: Chips (put any content in them)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Clear", "Chevron button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Listbox" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Multi-select / Floating label
Multi-select with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Multi-select · Key: `0d1014e42d316bd462b973a3a241232c1a5b54f4`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True
- Booleans: Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Label`, `✏️ Placeholder`
- Slots: Chips (put any content in them)
- Nested: "Clear", "Chevron button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Listbox" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Navigation bar
The app's top bar. Set it to Fill the page width.
- Page: Navigation bar · Key: `17ad4f3b1c53eb8cb355160074b78be288e2891d`
- Variants: Breakpoint = Desktop* | Tablet | Mobile; Style = Default* | Elevated | Floating; Logged in = True* | False
- Booleans: Banner (off), Link 6 (off), Link 7 (off), Link 8 (off), Search (on), Sign up (on), Notifications (on), Unread (on), Account (on), Primary action (off)
- Swaps: `Logo` (default Logo)
- Nested: "Banner" = Banner info (exposed); texts `✏️ Title`, `✏️ Message`, `✏️ Pager`; variants Style, Breakpoint (their values: that component's own entry)
- Nested: "Logo" = Logo (exposed); variants Type, Tone (their values: that component's own entry)
- Nested: "Link 1", "Link 2", "Link 3", "Link 4", "Link 5", "Link 6" and 3 more = _parts / Navigation bar item (exposed); texts `✏️ Label`; variants Size, State, Current (their values: that component's own entry)
- Nested: "Search" = Search input (exposed); texts `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Input Text`, `↳ ✏️ Suffix`; variants Style, State, Filled, Size (their values: that component's own entry)
- Nested: "Bell", "Search", "Menu" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Account" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Primary action", "Sign up" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Sign in" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Navigation bar mobile menu
The open menu under the Mobile Navigation bar (the bar's Menu button swapped to X).
- Page: Navigation bar · Key: `0cd95da85ddf981ba222b3da3376f5eeae9fe0b1`
- Variants: Logged in = True* | False
- Booleans: Link 6 (off), Link 7 (off), Link 8 (off), Primary action (on)
- Nested: "Link 1", "Link 2", "Link 3", "Link 4", "Link 5", "Link 6" and 2 more = _parts / Navigation bar item (exposed); texts `✏️ Label`; variants Size, State, Current (their values: that component's own entry)
- Nested: "Primary action", "Sign up" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Sign in" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Navigation menu
What a Navigation bar link opens: a floating glass panel under the bar, its links in groups, a featured column that cross-sells, and a footer of quick links.
- Page: Navigation bar · Key: `b027dac70d0c9c723461143faf1dc54167a65521`
- Variants: Layout = 1 column* | 2 columns | 3 columns | Mobile
- Booleans: Group titles (on), Item 4 (off), Featured (on), Footer (on)
- Nested: "Item 1", "Item 2", "Item 3", "Item 4" = _parts / Navigation menu item (exposed); texts `✏️ Title`, `✏️ Description`; variants State (their values: that component's own entry)
- Nested: "Featured" = _parts / Navigation menu featured (exposed); texts `✏️ Eyebrow`, `✏️ Title`, `✏️ Text`, `✏️ Link`; variants Style (their values: that component's own entry)
- Nested: "Link 1", "Link 2", "Link 3", "All" = Link (exposed); texts `✏️ Label`; variants State, Size (their values: that component's own entry)

### Nested checkbox group
A parent checkbox over a list of child checkboxes ("Select all" over Email, SMS, Push).
- Page: Checkbox · Key: `bc132b921175150a397052698daabfe87a8b783b`
- Booleans: Feedback Message (off)
- Slots: Children (put any content in them)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Parent" = Checkbox (exposed); texts `✏️ Label`, `✏️ Description`; variants Checked, State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Number input / Default label
Number fields let people enter an exact number: a price, a quantity, a percentage, an age.
- Page: Number input · Key: `eca07a6ad1e843980c9e60293fd23ee2e6e9b4e8`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (on), Leading Icon (off), Prefix (off), Suffix (off), Clear (off), Trailing Icon (off), Stepper (on), Feedback Message (off)
- Texts: `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Value`, `↳ ✏️ Suffix`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Minus", "Plus" = _parts / Input stepper button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Number input / Floating label
Number input with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Number input · Key: `ab8219d30e273a232726143cd2cd2b704eae76dc`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True
- Booleans: Leading Icon (off), Prefix (off), Suffix (off), Clear (off), Trailing Icon (off), Stepper (on), Feedback Message (off)
- Texts: `✏️ Label`, `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Value`, `↳ ✏️ Suffix`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)
- Nested: "Minus", "Plus" = _parts / Input stepper button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Number stepper
Number steppers (spinners) let users increment or decrement a value with − and + buttons, or by typing directly.
- Page: Number stepper · Key: `30cbc36ea35346a1eb6f623934c3a73603acbf19`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Size = Medium* | Small; Limit = None* | Min | Max
- Booleans: Label (on), Feedback Message (off)
- Texts: `✏️ Value`
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Minus", "Plus" = _parts / Input stepper button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### OTP
OTP (one-time password) or PIN input: a row of single-character boxes for entering short numeric or alphanumeric codes.
- Page: OTP · Key: `f2a81cc1690c8f26c06ed3e55e358e9cc751ff05`
- Variants: Size = Medium* | Small
- Booleans: Label (on), Feedback Message (off)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Digit 1", "Digit 2", "Digit 3", "Digit 4", "Digit 5", "Digit 6" = _parts / Input OTP digit (exposed); texts `✏️ Character`; variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Pagination
Numbered pagination: helps users navigate large data sets one page at a time.
- Page: Pagination · Key: `e278a75aa12901727cb5018197007e94be91f9e4`
- Variants: Size = Medium* | Small; Color = Brand* | Neutral; State = First* | Current | Last
- Booleans: First and last (on)
- Nested: "Page 1", "Page 2", "Page 3", "Page 4", "Page 5", "Ellipsis" and 5 more = _parts / Pagination button (exposed); texts `✏️ Label`; variants Size, Color, State (their values: that component's own entry)

### Pagination dots
Page indicator for carousels, galleries and onboarding: where you are and how many there are, without numbers.
- Page: Pagination · Key: `2f9f0f6af85c207444341ba74e952d4c5f1c25bf`
- Variants: Style = Default* | On image; Size = Medium* | Small
- Booleans: Pause (off), Arrows (off), Dot 3 (on), Dot 4 (on), Dot 5 (on), Dot 6 (off), Dot 7 (off), Dot 8 (off), Label (off)
- Texts: `✏️ Label`
- Nested: "Pause", "Previous", "Next" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Pause", "Previous", "Next" = Button / Icon button / Elevated (exposed); variants Size, State (their values: that component's own entry)

### Pagination jumper
Compact pagination with a page-jump input: combines Prev/Next arrows with a direct page number entry.
- Page: Pagination · Key: `985ed2f50b444115d2555a745f85f78039fd4df7`
- Variants: Size = Medium* | Small; State = First* | Middle | Last
- Booleans: First and last (on)
- Texts: `✏️ Total pages`
- Nested: "Page input" = Text input / Default label (exposed); texts `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Input Text`, `↳ ✏️ Suffix`; variants State, Filled, Size (their values: that component's own entry)

### Pagination progressive
Progressive loading pagination: replaces numbered pages with a "Load more" button and a count summary.
- Page: Pagination · Key: `8ed3b7ae40a00b1fbb3f05070c1fc5a7972a3b4e`
- Variants: Size = Medium* | Small
- Texts: `✏️ Showing text`
- Swaps: `↳ Button` (default Button / Text button / Neutral)
- Nested: "Load more" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Pagination table
Full table pagination footer: combines rows-per-page control with page navigation in one bar.
- Page: Pagination · Key: `851b292e15f58f6fcd6bfe46544af795d67165fa`
- Variants: Size = Medium* | Small
- Nested: "Rows select" = Select / Default label (exposed); texts `✏️ Placeholder`, `✏️ Value`; variants State, Filled, Size (their values: that component's own entry)
- Nested: "Page navigation" = Pagination jumper (exposed); texts `✏️ Total pages`; variants Size, State (their values: that component's own entry)

### Password input / Default label
Password fields let people enter a secret value, with a reveal toggle to check what they typed.
- Page: Password input · Key: `aa625801b7b8db5041c161fa505a6dd09631d46c`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Revealed = False* | True; Size = Medium* | Small
- Booleans: Label (on), Leading Icon (off), Clear (on), Password strength (off), Forgot link (off), Feedback Message (off)
- Texts: `✏️ Input Text`, `✏️ Placeholder`, `✏️ Forgot link text`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Reveal button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Strength" = _parts / Input password strength (exposed); variants Level (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Password input / Floating label
Password input with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Password input · Key: `4d3e789f5817d2743955a0dd53dee51b64d760ea`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Revealed = False* | True
- Booleans: Leading Icon (off), Clear (on), Password strength (off), Forgot link (off), Feedback Message (off)
- Texts: `✏️ Label`, `✏️ Input Text`, `✏️ Placeholder`, `✏️ Forgot link text`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Reveal button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Strength" = _parts / Input password strength (exposed); variants Level (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Phone input / Default label
A phone number input: one field with the country selector at the start (flag + chevron, a divider after it) and the number after the dial code.
- Page: Phone input · Key: `1fd605b2ce32e49a784c61195f705d5053cf51f8`
- Variants: Size = Medium* | Small; State = Enabled* | Hovered - Country | Hovered - Field | Active - Country | Active - Field | Read Only | Disabled | Error | Success | Focus visible - Country | Focus visible - Field; Filled = False* | True
- Booleans: Label (on), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Country code`, `✏️ Value`, `✏️ Placeholder`
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Flag" = Flag (exposed); variants Country, Shape, Size (their values: that component's own entry)
- Nested: "Clear" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Listbox" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Phone input / Floating label
Phone input with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Phone input · Key: `46466b5f40b22d89c4abe4bcfd3a23a9688992b8`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered - Country | Hovered - Field | Active - Country | Active - Field | Read Only | Disabled | Error | Success | Focus visible - Country | Focus visible - Field; Filled = False* | True
- Booleans: Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Label`, `✏️ Country code`, `✏️ Value`, `✏️ Placeholder`
- Nested: "Flag" = Flag (exposed); variants Country, Shape, Size (their values: that component's own entry)
- Nested: "Clear" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Listbox" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Popover
A small overlay anchored to a button: a title, a short description, an optional link and actions.
- Page: Popover · Key: `59e0047b25bf40814a05b389894f86b2b1c30ec3`
- Variants: Placement = Top* | Bottom | Left | Right; Align = Left* | Center | Right; Theme = Default* | Brand Subtle
- Booleans: Close (on), Media (off), Link (off), Actions (off), Secondary action (on), Arrow (on)
- Texts: `✏️ Title`, `✏️ Description`
- Nested: "Button" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Link" = Link (exposed); texts `✏️ Label`; variants State, Size (their values: that component's own entry)
- Nested: "Secondary action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Pricing card
One pricing plan: name, description, price and unit, what it includes, and the button to choose it.
- Page: Pricing card · Key: `9ae391f705129a26f041974cabcf4c7096f6d45c`
- Variants: Highlighted = False* | True
- Booleans: Description (on), Badge (off), Feature 4 (off), Feature 5 (off), Button (on)
- Texts: `✏️ Name`, `✏️ Description`, `✏️ Price`, `✏️ Unit`, `✏️ Feature 1`, `✏️ Feature 2`, `✏️ Feature 3`, `✏️ Feature 4`, `✏️ Feature 5`
- Nested: "Badge" = Badge inverse (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "Button" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Progress bar
Progress bars communicate the completion status of a long-running operation or a multi-step process.
- Page: Progress bar · Key: `a4200eb53f77c9d5b4d0716a83d7e928f4fd7613`
- Variants: Size = Medium* | Small | Large; Color = Brand* | Neutral | Success | Danger | Warning | Palette; Value = 0%* | 10% | 20% | 30% | 40% | 50% | 60% | 70% | 80% | 90% | 100%
- Booleans: Label (on), Info (on), Percentage (on)
- Texts: `✏️ Info text`
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)

### Quote
Someone's words, set apart from the text around them.
- Page: Quote · Key: `ef221110d4ae91ecc1146f19c4193e1250874e4f`
- Variants: Style = Pull quote* | Testimonial; Size = Medium* | Small | Large
- Booleans: Quote mark (on), Avatar (on), Role (on)
- Texts: `✏️ Quote`, `✏️ Name`, `✏️ Role`
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)

### Radio
Radio buttons allow users to select exactly one option from a visible list of mutually exclusive choices.
- Page: Radio · Key: `acb01f093a72913a4b1fcd1e3f0e16545a25b92e`
- Variants: Selected = Off* | On; State = Enabled* | Hovered | Pressed | Focus visible | Error | Read Only | Disabled; Size = Medium* | Small
- Booleans: Label (on), Description (off)
- Texts: `✏️ Label`, `✏️ Description`

### Radio card
A radio card: the whole card is the target.
- Page: Radio · Key: `77bc3b87aa70307773e3f09d0fa715a0df27a207`
- Variants: Style = Outline* | Elevated; Selected = Off* | On; State = Enabled* | Hovered | Error | Focus visible | Disabled; Size = Medium* | Small
- Booleans: Icon (off), Description (on), Value (off), Feedback Message (off)
- Texts: `✏️ Title`, `✏️ Description`, `✏️ Value`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Radio group
A form field for picking exactly one option under one question ("Delivery": Standard, Express).
- Page: Radio · Key: `d77fe790ba08f520789e4e07272c67c249a67040`
- Variants: Size = Medium* | Small; Orientation = Vertical* | Horizontal
- Booleans: Feedback Message (off)
- Slots: Options (put any content in them)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Rating
A score out of 5 in stars.
- Page: Rating · Key: `652694741268db6df11096b16e0a732c6aa10f76`
- Variants: Value = 0* | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5; Size = Medium* | Small | Large
- Booleans: Value text (on), Count (off)
- Texts: `✏️ Count`
- Nested: "Star 1", "Star 2", "Star 3", "Star 4", "Star 5" = _parts / Rating star (exposed); variants Fill, State, Size (their values: that component's own entry)

### Rating field
A Rating as a form input: the inputs' Label (Required / Optional / Info), a Medium Rating (set its Value on the exposed Rating; whole stars) and the Feedback message (off; on Error it always shows, e.g.
- Page: Rating · Key: `414ab9deb27e6d110a7b37cad282cdc6f5c34738`
- Variants: State = Enabled* | Error | Read Only | Disabled
- Booleans: Feedback Message (off)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Rating" = Rating (exposed); texts `✏️ Count`; variants Value, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Schedule day
The Schedule for one day: hours down the side (08:00 to 18:00, 64 px an hour), the day's events in its Day 1 slot (a Schedule event each, placed by position: top = start time, height = length), and the now line (in the slot: move it or remove it).
- Page: Schedule · Key: `3b9e1c82937b560e72a64c4ee39f7115f953434e`
- Slots: Day 1 (put any content in them)
- Nested: "Day 1" = _parts / Schedule day header (exposed); texts `✏️ Weekday`, `✏️ Date`; variants Today (their values: that component's own entry)

### Schedule event
One event in the day and week views of the Schedule.
- Page: Schedule · Key: `2c2c8b466b5bcea046ae3079a58ddf5f083af842`
- Variants: State = Enabled* | Hovered | Pressed | Selected | Focus visible
- Booleans: Detail (on)
- Texts: `✏️ Title`, `✏️ Detail`

### Schedule event compact
One event on a line, for the month view of the Schedule: a dot, the time and the title.
- Page: Schedule · Key: `ea29b1079c2f8df9592e9305126be17f0f672da0`
- Variants: State = Enabled* | Hovered | Pressed | Selected | Focus visible
- Booleans: Time (on)
- Texts: `✏️ Time`, `✏️ Title`

### Schedule month
The Schedule for a month: the weekdays, then five weeks of day cells (exposed, each with an Events slot of Schedule event compact; Today in the brand circle, Outside for the days around the month).
- Page: Schedule · Key: `bc5c235e3e0cee46f58b3fb57edbd1126ab88be7`
- Nested: "Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6" and 29 more = _parts / Schedule month cell (exposed); texts `✏️ Date`, `✏️ More`; variants Day (their values: that component's own entry)

### Schedule week
The Schedule for a week: seven day columns (Day 1 to Day 7 slots) under their headers, hours down the side, the now line in today's slot (move it to another day or remove it).
- Page: Schedule · Key: `e16a6207e005e8e394f132545c141fc44ca151d7`
- Slots: Day 1, Day 2, Day 3, Day 4, Day 5, Day 6, Day 7 (put any content in them)
- Nested: "Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6" and 1 more = _parts / Schedule day header (exposed); texts `✏️ Weekday`, `✏️ Date`; variants Today (their values: that component's own entry)

### Search input
Search fields let people find content by typing a query.
- Page: Search input · Key: `fdda4ad8720b104358cca7a1e5f097709732dede`
- Variants: Style = Borderless* | Outline; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (off), Leading Icon (on), Prefix (off), ↳ Prefix Chevron (off), Suffix (off), ↳ Suffix Chevron (off), Clear (on), Action button (on), Feedback Message (off)
- Texts: `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Input Text`, `↳ ✏️ Suffix`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Search)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Action button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Section header
The heading that opens a page section: an eyebrow, a title, a lead and an optional action.
- Page: Section header · Key: `0f580594f5e071d8b673bf176c4ca020f24b0555`
- Variants: Size = Medium* | Large; Layout = Inline* | Stacked | Centered
- Booleans: Eyebrow (on), Lead (on), Actions (on), Link (off), Button (on)
- Texts: `✏️ Eyebrow`, `✏️ Title`, `✏️ Lead`
- Nested: "Link" = Link (exposed); texts `✏️ Label`; variants State, Size (their values: that component's own entry)
- Nested: "Button" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Segmented control
A row of mutually exclusive options: switch a view, period, or value in place (All / 7D / 1M, Monthly / Annual).
- Page: Segmented control · Key: `09b248723528766ffddf1d986b3d95c876e8ea96`
- Variants: Style = Neutral* | Brand; Shape = Default* | Pill; Size = Medium* | Small
- Nested: "Segment 1", "Segment 2", "Segment 3" = _parts / Segmented item (not exposed: find it by layer name); texts `✏️ Label`; variants Style, Shape, Size, State (their values: that component's own entry)

### Select / Default label
Select fields let users choose exactly one option from a dropdown list.
- Page: Select · Key: `6901734393e11037ede7f20d17251abf429f5a8f`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (on), Leading Icon (off), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Placeholder`, `✏️ Value`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Clear" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Listbox" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Select / Floating label
Select with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Select · Key: `3d19ccd9c7de6d4672f1bc72ca5dcc631b98dfe0`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True
- Booleans: Leading Icon (off), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Label`, `✏️ Placeholder`, `✏️ Value`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Clear" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Listbox" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Sidebar
App side navigation. Set it to Fill the page height.
- Page: Sidebar · Key: `2f6d9bea0c441bfc3ff928fcdd636fbd822d12a9`
- Variants: Collapsed = False* | True
- Booleans: Primary action (on), Account (on)
- Swaps: `Logo` (default Logo)
- Slots: Scroll area (put any content in them)
- Nested: "Logo" = Logo (exposed); variants Type, Tone (their values: that component's own entry)
- Nested: "Collapse" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Account" = _parts / Sidebar account (exposed); texts `✏️ Name`, `✏️ Plan`; variants State (their values: that component's own entry)
- Nested: "Primary action" = Button / Icon button / Brand (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Account" = _parts / Sidebar rail account (exposed); variants State (their values: that component's own entry)

### Skeleton card
A Card loading. Same size and layout as Card (Elevated, Vertical, Medium): media, title, two description lines and a button.
- Page: Skeleton · Key: `fdb8a8d6e3c9ad46bb2d95fa8086fc3f2f1858f1`

### Skeleton item
A loading placeholder shape, filled with background/skeleton/default.
- Page: Skeleton · Key: `1bb95cbd35887d6f922c8505dd00332f548442ea`
- Variants: Shape = Text* | Circle | Rectangle; Size = Medium* | Small | Large

### Skeleton list item
A list row loading: a Circle (Medium, an avatar) and two lines (title, subtitle).
- Page: Skeleton · Key: `ec467a6eee32622e552fb13351da5a4329bdfcaf`

### Skeleton paragraph
A paragraph loading: three Skeleton text lines, the last one shorter.
- Page: Skeleton · Key: `06ac5214dd1bf163914506aa61bee7bfdfe27c49`
- Variants: Size = Medium* | Small | Large
- Booleans: Line 2 (on), Line 3 (on)

### Slider
Sliders let users select a single value from a continuous or stepped range by dragging a thumb along a track.
- Page: Slider · Key: `ca9c94cfb35c183a8a385207e15e698b1e965708`
- Variants: Size = Medium* | Small; Value = 0%* | 25% | 50% | 75% | 100%; Layout = Inline* | Stacked; State = Enabled* | Disabled | Error
- Booleans: Label (off), Value range (on), Stops (on), Input (on), Feedback Message (off)
- Texts: `✏️ Min`, `✏️ Max`
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Slider Controls" = _parts / Slider Control Medium (exposed)
- Nested: "Field" = Number input / Default label (exposed); texts `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Value`, `↳ ✏️ Suffix`; variants State, Filled, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Slider Controls" = _parts / Slider Control Small (exposed)

### Slider Range
Range sliders let users select a minimum and maximum value simultaneously by dragging two thumbs along a shared track.
- Page: Slider · Key: `03508d0528919b83fa1232c5542712444632aa51`
- Variants: Size = Medium* | Small; Value = 0% - 25%* | 0% - 50% | 0% - 75% | 0% - 100% | 25% - 50% | 25% - 75% | 25% - 100% | 50% - 75% | 50% - 100% | 75% - 100%; Layout = Inline* | Stacked; State = Enabled* | Disabled | Error
- Booleans: Label (off), Input (on), Value range (on), Stops (on), Feedback Message (off)
- Texts: `✏️ Min`, `✏️ Max`
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Min field", "Max field" = Number input / Default label (exposed); texts `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Value`, `↳ ✏️ Suffix`; variants State, Filled, Size (their values: that component's own entry)
- Nested: "Slider Controls" = _parts / Slider Range control Medium (exposed)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)
- Nested: "Slider Controls" = _parts / Slider Range control Small (exposed)

### Spinner brand
A loading indicator: a quarter ring turning on a full track.
- Page: Spinner · Key: `fcef36e18b24d880733c562296ba0641a976e327`
- Variants: Size = Medium* | XSmall | Small | Large
- Booleans: Track (on), Label (off)
- Texts: `✏️ Label`

### Spinner inverse
The Spinner for inverse (dark) surfaces: background/inverse/alpha-default track, foreground/inverse/default indicator.
- Page: Spinner · Key: `04638118ec3d876db2502f27728fd4e74bf6efee`
- Variants: Size = Medium* | XSmall | Small | Large
- Booleans: Track (on), Label (off)
- Texts: `✏️ Label`

### Spinner neutral
The Spinner in neutral (foreground/neutral/muted indicator, background/neutral/alpha-default track): loading inside neutral content, a tree row, a list.
- Page: Spinner · Key: `ff3621127f3805d959aeff45f8e6184001c66bf3`
- Variants: Size = Medium* | XSmall | Small | Large
- Booleans: Track (on), Label (off)
- Texts: `✏️ Label`

### Split button / Accent
A main action with a separate menu of related actions ("Save" + Save as / Save and close): two halves in one shape, the action and the chevron that opens the menu.
- Page: Split button · Key: `805a8db7f687c2448c766f2a53ada5070c4c1357`
- Variants: Style = Solid* | Tonal | Outline; State = Enabled* | Hovered - Action | Hovered - Menu | Pressed - Action | Open | Disabled | Focus visible - Action | Focus visible - Menu; Size = Medium* | Small
- Booleans: Leading Icon (off), Dropdown (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Plus)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Split button / Brand
A main action with a separate menu of related actions ("Save" + Save as / Save and close): two halves in one shape, the action and the chevron that opens the menu.
- Page: Split button · Key: `1683f29707b9a29d67e28339e8744e37ffc00ded`
- Variants: Style = Solid* | Tonal | Outline | Strong; State = Enabled* | Hovered - Action | Hovered - Menu | Pressed - Action | Open | Disabled | Focus visible - Action | Focus visible - Menu; Size = Medium* | Small
- Booleans: Leading Icon (off), Dropdown (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Plus)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Split button / Elevated
A Split button for images and busy backgrounds: the Button's Elevated look (white surface, dark label) with one Elevation/Resting shadow under both halves and a border/neutral/divider line at the joint.
- Page: Split button · Key: `5040d2fb086392cb564b01464e5af0d50cc01da1`
- Variants: State = Enabled* | Hovered - Action | Hovered - Menu | Pressed - Action | Open | Disabled | Focus visible - Action | Focus visible - Menu; Size = Medium* | Small
- Booleans: Leading Icon (off), Dropdown (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Plus)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Split button / Neutral
A main action with a separate menu of related actions ("Save" + Save as / Save and close): two halves in one shape, the action and the chevron that opens the menu.
- Page: Split button · Key: `b94ff8c53e7e60a8d1c59f5e26c0e51eb3714c04`
- Variants: Style = Solid* | Tonal | Outline; State = Enabled* | Hovered - Action | Hovered - Menu | Pressed - Action | Open | Disabled | Focus visible - Action | Focus visible - Menu; Size = Medium* | Small
- Booleans: Leading Icon (off), Dropdown (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Plus)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### Stat card
One metric at a glance for dashboards: a label, the value, the change and what it is compared with.
- Page: Stat card · Key: `b797f479d9d7a811f2dad36a4a371eca67100e00`
- Variants: Trend = Positive* | Negative | Neutral; Style = Plain* | Outline | Elevated | Filled; Size = Medium* | Small | Large
- Booleans: Change (on), Comparison (on), Icon (off), Icon tile (off), Info (off), Menu (off), Goal (off)
- Texts: `✏️ Label`, `✏️ Value`, `✏️ Change`, `✏️ Comparison`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)
- Nested: "Icon tile" = Icon tile brand (exposed); variants Style, Size, Shape (their values: that component's own entry)
- Nested: "Progress bar" = Progress bar (not exposed: find it by layer name); texts `✏️ Info text`; variants Size, Color, Value (their values: that component's own entry)

### Stat group
Two to four figures on one surface, divided by lines: the calm way to show the numbers of a dashboard (in place of a row of Stat cards).
- Page: Stat card · Key: `9c58e4dd633ac83c6a70541f30aef8594d5beaea`
- Booleans: Stat 3 (on), Stat 4 (on)
- Nested: "Stat" = Stat card (exposed); texts `✏️ Label`, `✏️ Value`, `✏️ Change`, `✏️ Comparison`; variants Trend, Style, Size (their values: that component's own entry)

### Status bar
The phone status bar for mock-ups (a close approximation, not Apple / Google artwork).
- Page: Device · Key: `ea0ae0d7b819c59631dfb550f99f9ad96ecf0e07`
- Variants: Platform = iOS* | Android; Content = Auto* | Dark | Light

### Stepper
Progress through a task split into steps: checkout, onboarding, sign-up, setup.
- Page: Stepper · Key: `a91beac682a41e86931a1286d4b7cd879347f536`
- Variants: Layout = Horizontal* | Vertical; Size = Medium* | Small
- Booleans: Step 5 (off), Step 6 (off)
- Nested: "Step 1", "Step 2", "Step 3", "Step 4" = _parts / Stepper step (not exposed: find it by layer name); texts `✏️ Label`, `✏️ Number`, `✏️ Description`; variants Layout, Status, Size (their values: that component's own entry)

### Stepper compact
The Stepper on mobile: "Step 2 of 4", the current step's label, and one segment per step (Filled=True up to and including the current step).
- Page: Stepper · Key: `2221a637462b054f5e1da013a1ee2651cbf28bb9`
- Booleans: Step 5 (off), Step 6 (off)
- Texts: `✏️ Counter`, `✏️ Label`

### Switch
Switches let users toggle a single setting on or off: the change takes effect immediately.
- Page: Switch · Key: `3b929223d37edeb96a027012af2573a812e7ed09`
- Variants: Selected = Off* | On; State = Enabled* | Hovered | Pressed | Focus visible | Error | Read Only | Disabled; Size = Medium* | Small
- Booleans: Label (on), Description (off)
- Texts: `✏️ Label`, `✏️ Description`

### Switch card
A switch card: the whole card is the target.
- Page: Switch · Key: `052f75964c0a26669cb29d45752333e6929e3423`
- Variants: Style = Outline* | Elevated; Selected = Off* | On; State = Enabled* | Hovered | Error | Focus visible | Disabled; Size = Medium* | Small
- Booleans: Icon (off), Description (on), Value (off), Feedback Message (off)
- Texts: `✏️ Title`, `✏️ Description`, `✏️ Value`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Tab
Tabs let users navigate between related views or panels of content without leaving the page.
- Page: Tabs · Key: `84f991245a3ba594c6ec989b95c3cf5c36af4dfe`
- Variants: Style = Underline* | Pill; Size = Medium* | Small | Large
- Nested: "Tab 1", "Tab 2", "Tab 3", "Tab 4", "Tab 5", "Tab 6" and 1 more = _parts / Tab item (exposed); texts `✏️ Label`; variants Style, Size, State, Current (their values: that component's own entry)

### Table bulk actions
The bar shown above a table while rows are selected, in place of the Table toolbar: Clear selection (X) · "3 selected" · up to three icon-button actions (Export · Archive · Delete in Danger).
- Page: Table · Key: `a77e31a851e037364a1bbc3daa6c1245104bb8a3`
- Booleans: Action 2 (on), Action 3 (on)
- Texts: `✏️ Count`
- Nested: "Clear selection", "Action 1", "Action 2" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Action 3" = Button / Icon button / Danger (exposed); variants Style, Size, State (their values: that component's own entry)

### Table default
A data table: toolbar, header row, rows and a pagination footer.
- Page: Table · Key: `c1c8278c5ea07005141d764c2f56492ddc9554a6`
- Variants: Size = Medium* | Small | Large; Style = Plain* | Outline
- Booleans: Toolbar (on), Footer (on)
- Slots: Rows (put any content in them)

### Table empty
No data yet: an Empty state (Kind=First use, layer "Message") instead of rows, no footer.
- Page: Table · Key: `baffc26306d7129cca4f4c198fb38e4d1089cad2`
- Variants: Size = Medium* | Small | Large; Style = Plain* | Outline
- Booleans: Toolbar (on)
- Slots: Rows (put any content in them)

### Table error
Loading failed: an Empty state (Kind=Error, layer "Message") instead of rows, no footer.
- Page: Table · Key: `721c70895fcd5552228d0b87e3847f8a3aa92f59`
- Variants: Size = Medium* | Small | Large; Style = Plain* | Outline
- Booleans: Toolbar (on)
- Slots: Rows (put any content in them)

### Table loading
Loading: data cells are Skeleton, checkboxes Disabled.
- Page: Table · Key: `7874076d09cce0c328c734bbb6fede69de57fa5a`
- Variants: Size = Medium* | Small | Large; Style = Plain* | Outline
- Booleans: Toolbar (on), Footer (on)
- Slots: Rows (put any content in them)

### Table mobile card
A table row on mobile.
- Page: Table · Key: `18d59f9b139158791d2d2ff3a90622c4927969e4`
- Variants: State = Enabled* | Pressed | Selected | Focus visible | Disabled
- Booleans: Checkbox (off), Avatar (on), Status (on), Actions (on)
- Texts: `✏️ Title`, `✏️ Subtitle`
- Slots: Fields (put any content in them)
- Nested: "Checkbox" = Checkbox (exposed); texts `✏️ Label`, `✏️ Description`; variants Checked, State, Size (their values: that component's own entry)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Status" = Badge neutral (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "More actions" = Menu button / Neutral (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)

### Table selection
Rows selected: two Selected rows, the select-all checkbox Indeterminate, and Table bulk actions in place of the toolbar.
- Page: Table · Key: `68877eb958931f63380c9dbadaa2aa71971015c0`
- Variants: Size = Medium* | Small | Large; Style = Plain* | Outline
- Booleans: Toolbar (on), Footer (on)
- Slots: Rows (put any content in them)
- Nested: "Toolbar" = Table bulk actions (not exposed: find it by layer name); texts `✏️ Count`

### Table toolbar
The bar above a table: Search · filter Chips (Selected = an active filter) · Density switch (Segmented control: Small · Medium · Large) · Columns (opens a column picker: a Listbox with checkbox options) · Columns and Export as icon buttons · the Primary action as a labelled Brand Solid button (Small
- Page: Table · Key: `1ec249ce95045abf8fcc45d23222dd67d1c84b06`
- Booleans: Filters (on), Density switch (off), Columns (on), Export (on), Primary action (on)
- Nested: "Search" = Search input (exposed); texts `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Input Text`, `↳ ✏️ Suffix`; variants Style, State, Filled, Size (their values: that component's own entry)
- Nested: "Filter 1", "Filter 2", "Filter 3" = Chip filter (exposed); texts `✏️ Label`, `✏️ Count`; variants Type, Style, Size, State, Selected (their values: that component's own entry)
- Nested: "Density" = Segmented control (exposed); variants Style, Shape, Size (their values: that component's own entry)
- Nested: "Columns", "Export" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "Primary action" = Button / Text button / Brand (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Text area / Default label
Text areas let users write longer, multi-line text such as comments, notes, descriptions, or messages.
- Page: Text area · Key: `ccfaa0e730a8df25c42c20ae440aace4b92a2bdd`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (on), Feedback Message (off)
- Texts: `✏️ Placeholder`, `✏️ Input Text`
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Text area / Floating label
Text area with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Text area · Key: `a1359b127cf9ead511243ee37479e81e4ae16a1a`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True
- Booleans: Feedback Message (off)
- Texts: `✏️ Label`, `✏️ Placeholder`, `✏️ Input Text`
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Text input / Default label
Text fields let people enter and edit a single line of text, such as a name, email, or search query.
- Page: Text input · Key: `0bdd29fdfbd61bdd8a0aa8ea850dc313ca5ed3e8`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (on), Leading Icon (off), Prefix (off), ↳ Prefix Chevron (off), Suffix (off), ↳ Suffix Chevron (off), Clear (on), Action button (off), Trailing Icon (off), Feedback Message (off)
- Texts: `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Input Text`, `↳ ✏️ Suffix`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Action button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Text input / Floating label
Text input with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Text input · Key: `7f3780208563021d4fb70f2c4adc4c84c0f7bffb`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True
- Booleans: Leading Icon (off), Prefix (off), ↳ Prefix Chevron (off), Suffix (off), ↳ Suffix Chevron (off), Clear (on), Action button (off), Trailing Icon (off), Feedback Message (off)
- Texts: `↳ ✏️ Prefix`, `✏️ Label`, `✏️ Placeholder`, `✏️ Input Text`, `↳ ✏️ Suffix`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)
- Nested: "Action button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Time panel
The dropdown of a Time picker: the shared _parts / Time columns on a floating surface (surface/floating, radius/popover, Elevation/Floating), with a Footer (Now, Clear, OK; neutral, so the selected time is the one brand mark).
- Page: Time picker · Key: `2dae136f068394e685695587849bf9ae503da65c`
- Booleans: Footer (on), Clear (on)
- Nested: "Time columns" = _parts / Time columns (exposed); variants Format (their values: that component's own entry)
- Nested: "Now", "Clear", "OK" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Time picker / Default label
A time field with a Clock button that opens a Time panel (scroll columns).
- Page: Time picker · Key: `c7406274188b4fbd12bc3d7a2bb2cd6c0311e643`
- Variants: State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True; Size = Medium* | Small
- Booleans: Label (on), Leading Icon (off), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Placeholder`, `✏️ Value`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Label" = _parts / Input label (exposed); texts `✏️ Label`; variants Size (their values: that component's own entry)
- Nested: "Clear", "Clock button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Time panel" = Time panel (exposed)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Time picker / Floating label
Time picker with a floating label: the label sits inside the field, at body size while the field is empty and not focused, and moves up above the value once it has one or has focus (Filled and the Active / Focused states show it).
- Page: Time picker · Key: `4f429a0b8a17738811d9c8a2bff6b36027d0dce5`
- Variants: Style = Outlined* | Filled | Underlined; State = Enabled* | Hovered | Active | Focus visible | Read Only | Disabled | Error | Success; Filled = False* | True
- Booleans: Leading Icon (off), Clear (off), Feedback Message (off), Dropdown (off)
- Texts: `✏️ Label`, `✏️ Placeholder`, `✏️ Value`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Clear", "Clock button" = _parts / Input button (exposed); variants State, Size (their values: that component's own entry)
- Nested: "Time panel" = Time panel (exposed)
- Nested: "Feedback" = _parts / Input feedback message (exposed); texts `✏️ Feedback`, `↳ ✏️ Counter`; variants Type (their values: that component's own entry)

### Timeline
A vertical list of events in time order (order tracking, activity, a history).
- Page: Timeline · Key: `7b4f1d3ed0d040e89def0260929a5846c0827451`
- Slots: Items (put any content in them)

### Timeline item
One event on a timeline.
- Page: Timeline · Key: `71522ccc8b002db3fd1d0d3945e648d393886851`
- Variants: Marker = Dot* | Icon | Avatar; Status = Neutral* | Brand | Success | Warning | Danger; Size = Medium* | Small
- Booleans: Description (on), Time (on), Line (on)
- Texts: `✏️ Title`, `✏️ Time`, `✏️ Description`
- Slots: Content slot (put any content in them)
- Nested: "Marker" = Icon tile neutral (exposed); variants Style, Size, Shape (their values: that component's own entry)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)

### Toast danger
Floating notification that overlays content: appears in response to a user action or system event, optionally auto-dismisses.
- Page: Toast · Key: `d8e46b0dfa44ca35f4937452347aa8464cfdf9b1`
- Variants: Style = Elevated* | Subtle | Moderate | Solid; Size = Medium* | Small
- Booleans: Title (off), Action (off), Dismiss (on)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Toast info
Floating notification that overlays content: appears in response to a user action or system event, optionally auto-dismisses.
- Page: Toast · Key: `3c885a85cf052cb2c52cf6b68a14267fbb579aa5`
- Variants: Style = Elevated* | Subtle | Moderate | Solid; Size = Medium* | Small
- Booleans: Title (off), Action (off), Dismiss (on)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Toast neutral
Floating notification that overlays content: appears in response to a user action or system event, optionally auto-dismisses.
- Page: Toast · Key: `a48982395ad979e42e43dcc8dd923409a567a382`
- Variants: Style = Elevated* | Subtle | Moderate | Solid; Size = Medium* | Small
- Booleans: Title (off), Action (off), Dismiss (on)
- Texts: `✏️ Title`, `✏️ Message`
- Swaps: `Icon` (default Lucide Icons / Info)
- Nested: "Action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Toast success
Floating notification that overlays content: appears in response to a user action or system event, optionally auto-dismisses.
- Page: Toast · Key: `d7c1f8eecb33525af976b65b57186a3a640536a6`
- Variants: Style = Elevated* | Subtle | Moderate | Solid; Size = Medium* | Small
- Booleans: Title (off), Action (off), Dismiss (on)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Toast warning
Floating notification that overlays content: appears in response to a user action or system event, optionally auto-dismisses.
- Page: Toast · Key: `7520f32afa47fe72132e30e4ffb65b67b0d0244a`
- Variants: Style = Elevated* | Subtle | Moderate | Solid; Size = Medium* | Small
- Booleans: Title (off), Action (off), Dismiss (on)
- Texts: `✏️ Title`, `✏️ Message`
- Nested: "Action" = Button / Text button / Neutral (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)
- Nested: "Action" = Button / Text button / Inverse (exposed); texts `Label`; variants Style, Size, State (their values: that component's own entry)

### Toggle button / Icon
One toggle button: stays on until pressed again.
- Page: Toggle button · Key: `41e0881c05ee7f0eafadad50b79f524e42335143`
- Variants: Color = Neutral* | Brand; Variant = Outlined* | Ghost; Selected = False* | True; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Size = Medium* | Small | Large
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### Toggle button / Text
One toggle button: stays on until pressed again.
- Page: Toggle button · Key: `ca574b96d26e4f3edce22fe6d912ae65cd36a12c`
- Variants: Color = Neutral* | Brand; Variant = Outlined* | Ghost; Selected = False* | True; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Size = Medium* | Small | Large
- Texts: `✏️ Label`

### Toggle button group
Toggle buttons that stay on, as in an editor toolbar.
- Page: Toggle button · Key: `18894ec14eca5484f0665a719639cd5f8a86cfe5`
- Variants: Style = Joined* | Ghost | Elevated; Color = Neutral* | Brand; Type = Icon* | Text; Orientation = Horizontal* | Vertical; Size = Medium* | Small | Large
- Booleans: Button 3 (on), Button 4 (off), Button 5 (off)
- Nested: "Button 1", "Button 2", "Button 3", "Button 4", "Button 5" = Toggle button / Icon (exposed); variants Color, Variant, Selected, State, Size (their values: that component's own entry)
- Nested: "Button 1", "Button 2", "Button 3", "Button 4", "Button 5" = Toggle button / Text (exposed); texts `✏️ Label`; variants Color, Variant, Selected, State, Size (their values: that component's own entry)

### Tooltip
Tooltips display a short, informative text label when a user hovers over, focuses on, or long-presses an element.
- Page: Tooltip · Key: `f5ea8e1f73e26b751ff95d99ee16decfe3968db2`
- Variants: Placement = Top* | Bottom | Left | Right; Align = Left* | Center | Right
- Booleans: Arrow (off)
- Texts: `✏️ Label`

### Tree
A tree of rows you expand, collapse and select: files, folders, categories, permissions.
- Page: Tree view · Key: `fdaad6c288698c733a0022b56049815773385aa2`
- Slots: Items (put any content in them)

### Tree item
One row of a Tree. Fills the tree; 32 high (Medium, Body/MD) or 28 (Small, Body/SM).
- Page: Tree view · Key: `d88b3c71cc14ecb49566d47523b2275c48bafe2b`
- Variants: Level = 1* | 2 | 3 | 4; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Selected = False* | True; Size = Medium* | Small
- Booleans: Guides (on), Disclosure (on), Checkbox (off), Leading Icon (on), Meta (off), Counter (off), Actions (on)
- Texts: `✏️ Label`, `✏️ Meta`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Folder)
- Nested: "Disclosure" = _parts / Tree disclosure (exposed); variants Open (their values: that component's own entry)
- Nested: "Checkbox" = Checkbox (exposed); texts `✏️ Label`, `✏️ Description`; variants Checked, State, Size (their values: that component's own entry)
- Nested: "Counter" = Counter neutral (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)
- Nested: "Action" = _parts / Tree action (exposed); variants State (their values: that component's own entry)

### Parts

Building blocks the components above are made of (`_parts / ...`). They appear inside components as nested instances: change them there. Place one on its own only to fill a slot the way the component does (table rows and cells, table card fields, listbox options). A set-level boolean or swap can belong to only some of a part's variants (a table cell's `Leading Icon` shows only in the Types that have an icon): check the result.

### _parts / Bottom navigation item
One section in the Bottom navigation: its icon over its name.
- Page: Bottom navigation
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Current = False* | True; State = Enabled* | Hovered | Pressed | Focus visible
- Booleans: Counter (off)
- Texts: `✏️ Label`
- Swaps: `Icon` (default Lucide Icons / BoxSelect)
- Nested: "Counter" = Counter danger (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)

### _parts / Bottom sheet handle
The drag handle of a Bottom sheet: a 32 x 4 pill (border/neutral/default, 3:1) in an 80 x 24 band (size/target/min) on the sheet's top edge, outside the flow.
- Page: Bottom sheet
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Focus visible

### _parts / Bottom sheet header
The header of a Bottom sheet, exposed in it: set its Align, Back and texts on the sheet's Header.
- Page: Bottom sheet
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Align = Left* | Center; Back = False* | True
- Booleans: Description (off), Close (on)
- Texts: `✏️ Title`, `✏️ Description`
- Nested: "Close", "Back" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)

### _parts / Breadcrumbs item
One level of a Breadcrumbs trail.
- Page: Breadcrumbs
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Link* | Current | Overflow; State = Enabled* | Hovered | Pressed | Focus visible | Disabled | Open; Size = Medium* | Small
- Booleans: Leading Icon (off), Dropdown (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### _parts / Button group item accent
One button of a Button group / Accent, on the Button's rules (sizes 36 / 44, colours per Style and State, focus ring).
- Page: Button group
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Text* | Icon | Count; Style = Solid* | Tonal | Outline; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Size = Medium* | Small
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Plus), `↳ Trailing Icon` (default Lucide Icons / ChevronDown)

### _parts / Button group item brand
One button of a Button group / Brand, on the Button's rules (sizes 36 / 44, colours per Style and State, focus ring).
- Page: Button group
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Text* | Icon | Count; Style = Solid* | Strong | Tonal | Outline; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Size = Medium* | Small
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Plus), `↳ Trailing Icon` (default Lucide Icons / ChevronDown)

### _parts / Button group item elevated
One button of a Button group / Elevated, on the Button's rules (sizes 36 / 44, colours per Style and State, focus ring).
- Page: Button group
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Text* | Icon | Count; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Size = Medium* | Small
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Plus), `↳ Trailing Icon` (default Lucide Icons / ChevronDown)

### _parts / Button group item neutral
One button of a Button group / Neutral, on the Button's rules (sizes 36 / 44, colours per Style and State, focus ring).
- Page: Button group
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Text* | Icon | Count; Style = Solid* | Tonal | Outline; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Size = Medium* | Small
- Booleans: Leading Icon (off), Trailing Icon (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / Plus), `↳ Trailing Icon` (default Lucide Icons / ChevronDown)

### _parts / Calendar option
Type=Picker: month/year/decade grid cell (88x48, centred, brand Selected).
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Picker* | Preset; State = Default* | Hovered | Focus visible | Selected | Disabled
- Texts: `✏️ Label`

### _parts / Chart legend item
One legend entry: a 12px swatch in the series colour + its label (Body/SM).
- Page: Chart
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Shape = Square* | Line | Circle
- Texts: `✏️ Label`

### _parts / Chat message meta
The line under a chat bubble: the Time and, for your own messages, the Status as an icon and a word (never colour alone).
- Page: Chat
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Status = None* | Sending | Sent | Read | Failed
- Texts: `✏️ Time`

### _parts / Date day cell
Calendar day cell. Size: Medium (44, touch) · Small (36, pointer).
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Small; State = Default* | Hovered | Pressed | Focus visible | Selected | Today | Disabled | Outside-month | In-range | In-range-left | In-range-right | Range start | Range end
- Booleans: Price (off)
- Texts: `✏️ Day`
- Nested: "Price" = _parts / Date day price (exposed); texts `✏️ Price`; variants Best (their values: that component's own entry)

### _parts / Date day price
The price under a calendar day.
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Best = False* | True
- Texts: `✏️ Price`

### _parts / File item
A single file row inside the File upload component: shows the file name, upload progress, and status.
- Page: File upload
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Uploading* | Complete | Error | Disabled
- Booleans: Removable (on)
- Texts: `✏️ File name`, `✏️ File size`
- Nested: "Progress bar" = Progress bar (exposed); texts `✏️ Info text`; variants Size, Color, Value (their values: that component's own entry)
- Nested: "Remove", "Retry" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)

### _parts / Input OTP digit
OTP / PIN digit box. State: Enabled / Active / Focused / Error / Success / Disabled.
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Active | Focus visible | Error | Success | Disabled; Size = Medium* | Small
- Booleans: Filled (off)
- Texts: `✏️ Character`

### _parts / Input button
A button inside a field: Clear, Show password, the Action button, the Calendar, Clock and list buttons.
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Size = Medium* | Small
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### _parts / Input feedback message
The helper or validation message that appears below a form field.
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Default* | Error | Success
- Booleans: Message (on), Counter (off)
- Texts: `✏️ Feedback`, `↳ ✏️ Counter`

### _parts / Input label
The label that sits above a form field, identifying what the user should enter.
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Small
- Booleans: Required (off), Optional (off), Info icon (off)
- Texts: `✏️ Label`

### _parts / Input password strength
A visual indicator of password strength shown below the Password input as the user types.
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Level = Weak* | Medium | Strong

### _parts / Input stepper button
The − / + button of the Number input (at its right end) and the Number stepper (at both ends).
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Size = Medium* | Small
- Swaps: `Icon` (default Lucide Icons / Minus)

### _parts / List item action
The "..." button on a List item: 24px visual (size/target/min, WCAG 2.5.8) with a 44px touch Target around it (size/target/touch), like the Checkbox.
- Page: List item
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Focus visible
- Swaps: `Icon` (default Lucide Icons / Ellipsis)

### _parts / Listbox divider
A line between groups of options in a Listbox.
- Page: Listbox
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Large

### _parts / Listbox option
One option in a Listbox (Select, Combobox, Multi-select, Phone input) or an item in an action menu.
- Page: Listbox
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Large; Tone = Default* | Danger; Selected = False* | True; State = Enabled* | Hovered | Pressed | Focus visible | Disabled
- Booleans: Icon (off), Avatar (off), Flag (off), Checkbox (off), Radio (off), Description (off), Value (off), Badge (off), Check (on), Submenu (off)
- Texts: `✏️ Label`, `✏️ Description`, `✏️ Value`
- Swaps: `↳ Icon` (default Lucide Icons / BoxSelect)
- Nested: "Checkbox" = Checkbox (exposed); texts `✏️ Label`, `✏️ Description`; variants Checked, State, Size (their values: that component's own entry)
- Nested: "Radio" = Radio (exposed); texts `✏️ Label`, `✏️ Description`; variants Selected, State, Size (their values: that component's own entry)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Flag" = Flag (exposed); variants Country, Shape, Size (their values: that component's own entry)
- Nested: "Badge" = Badge neutral (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)

### _parts / Listbox search
The filter row on top of a Listbox (turn on the Listbox's Search, then set this exposed instance).
- Page: Listbox
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Large; State = Enabled* | Hovered | Focus visible | Disabled; Filled = False* | True
- Texts: `✏️ Placeholder`, `✏️ Value`

### _parts / Listbox section header
A heading for a group of options in a Listbox.
- Page: Listbox
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Large
- Texts: `✏️ Label`

### _parts / Navigation bar item
One navigation link. Used for the Navigation bar's links (Medium) and the Mobile menu (Large: a full-width 48px row).
- Page: Navigation bar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Large; State = Enabled* | Hovered | Pressed | Open | Focus visible | Disabled; Current = False* | True
- Booleans: Leading Icon (off), Counter (off), Chevron (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Counter" = Counter neutral (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)

### _parts / Navigation menu featured
The featured column of a Navigation menu: where the menu cross-sells.
- Page: Navigation bar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Style = Offer* | Story
- Booleans: Text (on)
- Texts: `✏️ Eyebrow`, `✏️ Title`, `✏️ Text`, `✏️ Link`

### _parts / Navigation menu item
One link of a Navigation menu: a tile with its Icon (the item's own Icon property), the title, one line of description and an optional Badge (exposed, e.g.
- Page: Navigation bar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Focus visible
- Booleans: Icon tile (on), Badge (off), Description (on)
- Texts: `✏️ Title`, `✏️ Description`
- Swaps: `Icon` (default Lucide Icons / BoxSelect)
- Nested: "Badge" = Badge brand (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)

### _parts / Pagination button
Individual page number button used inside the Pagination component.
- Page: Pagination
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Small; Color = Brand* | Neutral; State = Enabled* | Hovered | Pressed | Focus visible | Disabled | Selected
- Texts: `✏️ Label`

### _parts / Pagination dot
One page indicator dot.
- Page: Pagination
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Style = Default* | On image; Size = Medium* | Small; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Current = False* | True

### _parts / Rating star
One star of a Rating.
- Page: Rating
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Fill = Empty* | Half | Full; State = Enabled* | Hovered | Focus visible | Error | Disabled; Size = Medium* | Small | Large

### _parts / Schedule day header
A day column's heading in the Schedule: the weekday and the date; Today puts the date in the brand circle.
- Page: Schedule
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Today = False* | True
- Texts: `✏️ Weekday`, `✏️ Date`

### _parts / Schedule month cell
A day of the Schedule month: its date (Today in the brand circle, Outside for the days of the months around it) and an Events slot of Schedule event compact.
- Page: Schedule
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Day = Default* | Today | Outside
- Booleans: More (off)
- Texts: `✏️ Date`, `✏️ More`
- Slots: Events (put any content in them)

### _parts / Segmented item
One segment of a Segmented control.
- Page: Segmented control
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Style = Neutral* | Brand; Shape = Default* | Pill; Size = Medium* | Small; State = Enabled* | Hovered | Active | Focus visible | Disabled
- Booleans: Leading Icon (off), Counter (off), Badge (off), Trailing Icon (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / ChevronRight)
- Nested: "Counter" = Counter neutral (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)
- Nested: "Badge" = Badge neutral (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "Counter" = Counter brand (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)
- Nested: "Badge" = Badge brand (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)

### _parts / Sidebar account
The account row at the bottom of the Sidebar: avatar, name, plan, and a chevron (the account menu opens upwards).
- Page: Sidebar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Open | Focus visible
- Booleans: Dropdown (off)
- Texts: `✏️ Name`, `✏️ Plan`
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### _parts / Sidebar action
A small icon button on a Sidebar row ("..." more options) or section heading (Plus).
- Page: Sidebar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Focus visible
- Swaps: `Icon` (default Lucide Icons / Ellipsis)

### _parts / Sidebar disclosure
The open / closed chevron on the right of a parent row (Open=False: ChevronRight, Open=True: ChevronDown).
- Page: Sidebar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Open = False* | True

### _parts / Sidebar item
One Sidebar row. 40 high, fills the sidebar.
- Page: Sidebar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Level = 1* | 2 | 3; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Current = False* | True
- Booleans: Leading Icon (on), Counter (off), Actions (on), Disclosure (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Nested: "Counter" = Counter neutral (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)
- Nested: "Disclosure" = _parts / Sidebar disclosure (exposed); variants Open (their values: that component's own entry)
- Nested: "Action" = _parts / Sidebar action (exposed); variants State (their values: that component's own entry)

### _parts / Sidebar rail account
The account in the collapsed Sidebar rail: the avatar alone, 40 x 40 like a rail item.
- Page: Sidebar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Open | Focus visible
- Booleans: Dropdown (off)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Menu list" = Listbox (exposed); texts `✏️ Loading`; variants Size, Empty (their values: that component's own entry)

### _parts / Sidebar rail item
One icon in the collapsed Sidebar rail.
- Page: Sidebar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Current = False* | True
- Swaps: `Icon` (default Lucide Icons / BoxSelect)

### _parts / Sidebar section
A heading that groups Sidebar rows (Starred, Recents).
- Page: Sidebar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Booleans: Add (off), Collapsible (off)
- Texts: `✏️ Label`
- Nested: "Add" = _parts / Sidebar action (exposed); variants State (their values: that component's own entry)
- Nested: "Disclosure" = _parts / Sidebar disclosure (exposed); variants Open (their values: that component's own entry)

### _parts / Slider Control Medium
Part: the track, range and thumb of a Slider.
- Page: Slider
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Nested: "Right Thumb" = _parts / Slider Thumb Medium (exposed); variants State (their values: that component's own entry)

### _parts / Slider Control Small
Part: the track, range and thumb of a Slider.
- Page: Slider
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Nested: "Right Thumb" = _parts / Slider Thumb Small (exposed); variants State (their values: that component's own entry)

### _parts / Slider Range control Medium
Part: the track, range and two thumbs of a Slider Range.
- Page: Slider
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Nested: "Right Thumb", "Left Thumb" = _parts / Slider Thumb Medium (exposed); variants State (their values: that component's own entry)

### _parts / Slider Range control Small
Part: the track, range and two thumbs of a Slider Range.
- Page: Slider
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Nested: "Right Thumb", "Left Thumb" = _parts / Slider Thumb Small (exposed); variants State (their values: that component's own entry)

### _parts / Slider Thumb Medium
Slider thumb part. State: Enabled (1px brand border) / Hovered (halo + tooltip) / Active (pressed halo) / Focused (2px border + the Focus/Default ring, for the keyboard) / Disabled (a solid disc in foreground/disabled, as the filled track, no shadow) / Error (red border, shadow).
- Page: Slider
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Active | Focus visible | Disabled | Error
- Nested: "Tooltip" = Tooltip (exposed); texts `✏️ Label`; variants Placement, Align (their values: that component's own entry)

### _parts / Slider Thumb Small
Slider thumb part. State: Enabled (1px brand border) / Hovered (halo + tooltip) / Active (pressed halo) / Focused (2px border + the Focus/Default ring, for the keyboard) / Disabled (a solid disc in foreground/disabled, as the filled track, no shadow) / Error (red border, shadow).
- Page: Slider
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Active | Focus visible | Disabled | Error
- Nested: "Tooltip" = Tooltip (exposed); texts `✏️ Label`; variants Placement, Align (their values: that component's own entry)

### _parts / Status dot
Presence indicator pinned to the bottom-right of an Avatar.
- Page: Avatar
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Status = Online* | Away | Busy | Offline

### _parts / Stepper indicator
The circle of one step.
- Page: Stepper
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Status = Upcoming* | Current | Completed | Error | Disabled; Size = Medium* | Small
- Texts: `✏️ Number`

### _parts / Stepper segment
One segment of Stepper compact: Filled=True for completed steps and the current one, False for the rest.
- Page: Stepper
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Filled = False* | True

### _parts / Stepper step
One step of a Stepper.
- Page: Stepper
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Layout = Horizontal* | Vertical; Status = Upcoming* | Current | Completed | Error | Disabled; Size = Medium* | Small
- Booleans: Description (off), Optional (off), Connector (on)
- Texts: `✏️ Label`, `✏️ Number`, `✏️ Description`
- Nested: "Indicator" = _parts / Stepper indicator (exposed); texts `✏️ Number`; variants Status, Size (their values: that component's own entry)

### _parts / Tab item
One tab inside Tab. Style: Underline shows a 2px bottom indicator · Pill shows a filled background.
- Page: Tabs
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Style = Underline* | Pill; Size = Medium* | Small | Large; State = Enabled* | Hovered | Pressed | Focus visible | Disabled; Current = False* | True
- Booleans: Leading Icon (off), Trailing Icon (off), Counter (off)
- Texts: `✏️ Label`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect), `↳ Trailing Icon` (default Lucide Icons / BoxSelect)
- Nested: "Counter" = Counter neutral (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)
- Nested: "Counter" = Counter brand (exposed); texts `✏️ Count`; variants Style, Size (their values: that component's own entry)

### _parts / Table card field
One column of a row, shown as "label : value" inside a Table mobile card.
- Page: Table
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Text* | Badge | Progress; State = Enabled* | Disabled
- Texts: `✏️ Label`, `✏️ Value`
- Nested: "Badge" = Badge neutral (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "Progress bar" = Progress bar (exposed); texts `✏️ Info text`; variants Size, Color, Value (their values: that component's own entry)

### _parts / Table cell
One table cell. Used in a Table row's Columns slot (and the Header row for checkbox / blank columns).
- Page: Table
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Type = Text* | Text + description | Number | Link | Badge | Avatar + name | Progress | Checkbox | Expand | Actions | Input | Skeleton | Custom; Size = Medium* | Small | Large
- Booleans: Description (off), Leading Icon (off), Column divider (off), Sticky edge (off), Focused (off)
- Texts: `✏️ Text`, `✏️ Description`
- Swaps: `↳ Leading Icon` (default Lucide Icons / BoxSelect)
- Slots: Content (put any content in them)
- Nested: "Badge" = Badge neutral (exposed); texts `Label`; variants Style, Size (their values: that component's own entry)
- Nested: "Avatar" = Avatar (exposed); texts `✏️ Count`, `✏️ Initials`; variants Size, Type (their values: that component's own entry)
- Nested: "Progress bar" = Progress bar (exposed); texts `✏️ Info text`; variants Size, Color, Value (their values: that component's own entry)
- Nested: "Checkbox" = Checkbox (exposed); texts `✏️ Label`, `✏️ Description`; variants Checked, State, Size (their values: that component's own entry)
- Nested: "Expand" = Button / Icon button / Neutral (exposed); variants Style, Size, State (their values: that component's own entry)
- Nested: "More actions" = Menu button / Neutral (exposed); texts `✏️ Label`; variants Type, Style, State, Size (their values: that component's own entry)
- Nested: "Input" = Text input / Default label (exposed); texts `↳ ✏️ Prefix`, `✏️ Placeholder`, `✏️ Input Text`, `↳ ✏️ Suffix`; variants State, Filled, Size (their values: that component's own entry)

### _parts / Table header cell
Column header. Used inside the Header row.
- Page: Table
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Small | Large; Align = Start* | End; Sort = None* | Ascending | Descending; State = Enabled* | Hovered
- Booleans: Sort icon (on), Column divider (off), Sticky edge (off), Resize handle (off), Focused (off)
- Texts: `✏️ Label`

### _parts / Table header row
The table's header row.
- Page: Table
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Small | Large; Style = Filled* | Plain
- Booleans: Select (on), Actions (on), Sticky (off)
- Slots: Columns (put any content in them)
- Nested: "Select" = _parts / Table cell (not exposed: find it by layer name); texts `✏️ Text`, `✏️ Description`; variants Type, Size (their values: that component's own entry)

### _parts / Table row
One table row. Owns the fill and the state; the cells inside stay transparent.
- Page: Table
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Size = Medium* | Small | Large; State = Enabled* | Hovered | Selected | Focus visible | Disabled; Style = Divider* | Striped | Plain
- Booleans: Select (on), Actions (on), Expanded (off)
- Slots: Columns, Details (put any content in them)
- Nested: "Select" = _parts / Table cell (not exposed: find it by layer name); texts `✏️ Text`, `✏️ Description`; variants Type, Size (their values: that component's own entry)

### _parts / Time cell
A value in a time column: a rounded pill inset in the column.
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Default* | Hovered | Pressed | Focus visible | Selected
- Texts: `✏️ Value`

### _parts / Time columns
The time columns alone (no surface): used inside the Calendar's Day + Time views and the Time panel.
- Page: _Input parts
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Format = 24h* | 12h
- Booleans: Headers (on)
- Nested: "14", "15", "16", "17", "18", "19" and 31 more = _parts / Time cell (not exposed: find it by layer name); texts `✏️ Value`; variants State (their values: that component's own entry)

### _parts / Tree action
A small icon button on a Tree row ("..." more options).
- Page: Tree view
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: State = Enabled* | Hovered | Pressed | Focus visible
- Swaps: `Icon` (default Lucide Icons / Ellipsis)

### _parts / Tree disclosure
The open / closed chevron of a parent row in a Tree (Open=False: ChevronRight, Open=True: ChevronDown), 24px box.
- Page: Tree view
- Not published: in a file that uses the library, reach it through a component that holds it (section 8).
- Variants: Open = False* | True

### Icons

Only these icons exist in the file (Lucide, on the Icons page, named `Lucide Icons / <Name>`). Use one of them for every icon swap; a name that isn't here does nothing. Colour icons with the text token of what they sit beside; size them with `size/icon/*`.

`Accessibility`, `Activity`, `AlignCenter`, `AlignJustify`, `AlignLeft`, `AlignRight`, `Archive`, `Armchair`, `ArrowBigUp`, `ArrowDown`, `ArrowDownToLine`, `ArrowDownWideNarrow`, `ArrowLeft`, `ArrowLeftRight`, `ArrowRight`, `ArrowUp`, `ArrowUpDown`, `ArrowUpFromLine`, `ArrowUpNarrowWide`, `ArrowUpRight`, `AtSign`, `BadgeCheck`, `Ban`, `Banknote`, `BedDouble`, `Bell`, `BellOff`, `Bold`, `Book`, `BookOpen`, `Bookmark`, `Box`, `BoxSelect`, `Briefcase`, `Building2`, `Bus`, `Calculator`, `Calendar`, `CalendarCheck`, `CalendarClock`, `CalendarDays`, `CalendarPlus`, `Camera`, `Car`, `ChartColumn`, `ChartPie`, `Check`, `ChevronDown`, `ChevronFirst`, `ChevronLast`, `ChevronLeft`, `ChevronRight`, `ChevronUp`, `ChevronsLeft`, `ChevronsRight`, `ChevronsUpDown`, `CircleAlert`, `CircleCheck`, `CircleCheckBig`, `CircleHelp`, `CircleMinus`, `CirclePlay`, `CirclePlus`, `CircleUser`, `CircleX`, `Clipboard`, `ClipboardCheck`, `Clock`, `Cloud`, `CloudDownload`, `Code`, `CodeXml`, `Coffee`, `Compass`, `Copy`, `CornerDownLeft`, `CreditCard`, `Database`, `Delete`, `DollarSign`, `Download`, `Ellipsis`, `EllipsisVertical`, `Euro`, `ExternalLink`, `Eye`, `EyeOff`, `Facebook`, `File`, `FilePlus`, `FileText`, `Files`, `Filter`, `Fingerprint`, `Flag`, `Folder`, `FolderOpen`, `FolderPlus`, `Forward`, `Gauge`, `Gift`, `Globe`, `GraduationCap`, `GripVertical`, `Hand`, `Heart`, `HeartPulse`, `History`, `Hospital`, `Hotel`, `House`, `Image`, `ImagePlus`, `Inbox`, `Info`, `Instagram`, `Italic`, `Key`, `Landmark`, `Languages`, `Laptop`, `Layers`, `LayoutDashboard`, `LayoutGrid`, `LayoutList`, `Lightbulb`, `Link`, `Link2`, `Linkedin`, `List`, `ListChecks`, `ListFilter`, `ListOrdered`, `ListTodo`, `LoaderCircle`, `Lock`, `LockOpen`, `LogIn`, `LogOut`, `Luggage`, `Mail`, `Map`, `MapPin`, `Maximize2`, `Megaphone`, `Menu`, `MessageCircle`, `MessageSquare`, `MessagesSquare`, `Mic`, `Minimize2`, `Minus`, `Monitor`, `Moon`, `Newspaper`, `Package`, `Paintbrush`, `Palette`, `PanelLeft`, `PanelLeftOpen`, `Paperclip`, `Pause`, `Pencil`, `Percent`, `Phone`, `PhoneCall`, `PiggyBank`, `Pill`, `Plane`, `PlaneLanding`, `PlaneTakeoff`, `Play`, `Plus`, `Power`, `Printer`, `QrCode`, `Receipt`, `Redo2`, `RefreshCcw`, `RefreshCw`, `Reply`, `RotateCcw`, `RotateCw`, `Save`, `Search`, `Send`, `SendHorizontal`, `Server`, `Settings`, `Settings2`, `Share2`, `Shield`, `ShieldCheck`, `ShoppingBag`, `ShoppingCart`, `SlidersHorizontal`, `Smartphone`, `Smile`, `Sparkles`, `SquarePen`, `Star`, `StarFilled`, `StarHalf`, `Store`, `Strikethrough`, `Sun`, `Table`, `Tablet`, `Tag`, `ThumbsDown`, `ThumbsUp`, `Ticket`, `Tiktok`, `Timer`, `TrainFront`, `Trash`, `TrendingDown`, `TrendingUp`, `TriangleAlert`, `Truck`, `Underline`, `Undo2`, `Unlink`, `Upload`, `UploadCloud`, `User`, `UserCheck`, `UserMinus`, `UserPlus`, `Users`, `Utensils`, `Video`, `Volume2`, `VolumeX`, `Wallet`, `Wifi`, `WifiOff`, `X`, `XLogo`, `Youtube`, `Zap`, `ZoomIn`, `ZoomOut`

Keys, for a file that uses this design system as a library (`importComponentByKeyAsync`): Accessibility `5d42a3ccf642b2170b88de44ad7a5659991b41a3`, Activity `94247634fa5353da352844f2432afb7ee7029e6d`, AlignCenter `89db4574324550fa97d612d41d065576c1930e7e`, AlignJustify `55ccdd3fd9901393ce4c3076b31b46476866341b`, AlignLeft `5e7c8fd70e673f346d2f9b54e4b6452b132c088b`, AlignRight `0acf64c388009579bbc9c48e45e7e373c950bf5f`, Archive `231074a15fc559e6c3ad07dbb3dffa1e04eb73b8`, Armchair `bcdf3bed1fcff94a02b6ea6d3f3a40ff57948573`, ArrowBigUp `9d8d3c3806303c4b71000f5b15889e119a945411`, ArrowDown `962c8a834e22c92bbda4782e0f4b957e90512562`, ArrowDownToLine `083181378e597383ba0d9b40a4fc4137909e50c0`, ArrowDownWideNarrow `90cffc153b3c88ac5c7bd7eb7dcf55163bf7d29e`, ArrowLeft `d4765bf6182969cad815b34b3aea36e5c582e4db`, ArrowLeftRight `4f6fd6846f9f8943b521558889bcd9546f1892b7`, ArrowRight `3881c7f22ebd2ad790bbc38b339ab4cbe23a4731`, ArrowUp `2be6c5d8eb1d5f9eb712f25092f3b05186ba3846`, ArrowUpDown `3e12d7251f552559de9b728313e687b08da3c08c`, ArrowUpFromLine `dba93013b356e5fe25531709ac2de235f7544c5e`, ArrowUpNarrowWide `fb412e14b22f280514268757f91803104bcb6835`, ArrowUpRight `cc2f2f894fc265d54f49826a80fc0bdd261c515a`, AtSign `741c88b4b85d20e9bc9530eddd0c525abb4097f5`, BadgeCheck `dce9462154470269e781855a33513565ea4bdb3f`, Ban `01ce9549859c9e880df3fc353b10d7a32ec81dd6`, Banknote `08226293019db80cc1f42835faed2c1787eff04a`, BedDouble `e8893cc8b43a6139f62f29897f55d3f1586c1564`, Bell `49a86810982725e0b109180f90587cd4de287d63`, BellOff `ef5259fcd3ccfab8b1f336ab4ee3e08dc3c806ed`, Bold `14bbef2d1e435f407f74e0d9966084c8c99f7a92`, Book `0a5aeb5358115f6bdb8e615e8dcd1cebd9c76429`, BookOpen `e61dcec51bcf4371181a230f5bf66813feab9ee3`, Bookmark `0e820b2cbe6a116ec87878e4228c8c7af6d4c9c7`, Box `c8a7723d30fa385d474a34c9beae4623fef3a885`, BoxSelect `3165cf71e55d466815951da2f6d720b56200b22d`, Briefcase `6b58402a6102f97dd2350d9401b237e6812ba42c`, Building2 `ac596d532882d1efd671098ce3fa5842f3b48be8`, Bus `34a5c35403fb514f44f2d37df595665f2c3dffe2`, Calculator `8c8b815d8d63acbf3f4f75897e2d0a96f42e8a21`, Calendar `57caabeebc560e6d95b1664cf1f7038962270151`, CalendarCheck `7bdf97d7aa88481bf32d13f8acded29e03a701f8`, CalendarClock `b905dc08963d4722b818a23989400155d8d3609d`, CalendarDays `92c766a95c8a974a6e7d4697cd95977346938d98`, CalendarPlus `9cdda3551192025796e348d1bdc6ec9526ef3841`, Camera `a543ee727352b92522fa17f3df9a49999534e03a`, Car `d1a4c8364085d761339e6fb59ae0e1ef2786d0f5`, ChartColumn `f106a7fd5ee8954dd3ef34fc9c8519717769ddca`, ChartPie `38df1a386f242b6a4ae43df3e0697c509246099c`, Check `e0917f801cc35a2235e17af41714ae6ab742902f`, ChevronDown `d2675f75fb7c6e4898a938bac71ef3cce2a160f0`, ChevronFirst `929941980f86aae32f207730c6399681fa3a74ef`, ChevronLast `6a52ce670ca9f211efa917c77fc74d05a53637c4`, ChevronLeft `7b8200a3606e20cb475a6f6c003f56f6f7ac5802`, ChevronRight `4600ebb89ebc11c209a6157d11275aeaf94e6817`, ChevronUp `5179fe792f19f608bfe26b786249040c80819523`, ChevronsLeft `8b63b9724cca8cec6569021661e324b637376461`, ChevronsRight `060f91dbb348586fbe08629ab1ec8f42bde35caa`, ChevronsUpDown `7937054e718e95e38c8aaa6cc253bbd91e1aab7c`, CircleAlert `5ec8f02db5a678ae8d252729a28e7b074782b56f`, CircleCheck `821f23d0eff89f5f5aff96ef66f9f8353b83bf7e`, CircleCheckBig `ce8fa0ad466f416cf8e81a0bfb225fb8b10eb5aa`, CircleHelp `6c240ff2454ecc3873e68c977004e90233035c0a`, CircleMinus `1018ec8a07739a917cbd160ae1235dcdfa9aee7e`, CirclePlay `9c9f55d0490348355c7d91a5ef796896a38fa0bd`, CirclePlus `0e2ccc50b95e32fb3c99beb2f27ffbf84a8b8e91`, CircleUser `72a557942645b747c0ed119e6156ac71151ff98b`, CircleX `64c360314503889005da2db0e9639ac0a004ed3d`, Clipboard `44c5d2e4b568b1143895224788206e3693e3e52d`, ClipboardCheck `119fe33f18bd7a8bd3649c57e4e4f78369745cb8`, Clock `846f8c32a3e26fea7acac9add565b7f67b94dcef`, Cloud `d4b326fc1f0f87cd41afaaf28be88f1a9c96ebf0`, CloudDownload `f3b3a8a29aa69340debe30ab60e2fa7d098f2aa1`, Code `2d5475d82ae87bd989f215dad6e5752077d5a399`, CodeXml `a39a09b33d2fa94cc69839be1d11c0ceb5087768`, Coffee `4ac8e4829677035572501a91fc30c8d2715ac049`, Compass `4889361d826e2776e010f4961e82391da3bfe983`, Copy `3ebf284b26d7d65872ee0597da13042c74cf04d8`, CornerDownLeft `7775d6e03f3aeed4a3fb2c7b39556a9e94c171c0`, CreditCard `35fc3517a16b87372e93d4b49c1c802c7497bfe0`, Database `76828f99444d38f0be1a7800b461998e5bfb88dd`, Delete `c646eebe50583fd90c49300531195a1495565304`, DollarSign `6075329d1b1084674f89f6e97a9f60d62eb4e08b`, Download `ef077d7192b352b0d7c2d9d196e70ba80356888e`, Ellipsis `c10322d3141362e3f962e11a433169b1d3bfc5ca`, EllipsisVertical `2d318f42e2085feb05793258106c7a6bb7fd8bfc`, Euro `5868c960124c0f70075bb3c1b4adb2a2bb51ada2`, ExternalLink `2ce1bb71446c7d3c08de18a9954edd2c711147f8`, Eye `53733890f75f423b4ceafbc4308e956d6eb80beb`, EyeOff `47520d05ec3400794df0b7f72279707c69381cf0`, Facebook `d054907325b7eb17730598587a71291faa504fe7`, File `dcac33fc7cb3175f75376829a0e6beb609035417`, FilePlus `f442d35b23c2b11d1ec89137871496100620e50a`, FileText `1fcb6cb037e19b80d01ae9b1053f853fd4c334c1`, Files `a20d3496c9cc36b12a16badca35593ed606f3e5d`, Filter `6718ce279014fedb0eeafc289c02e2c80578df66`, Fingerprint `6d8f0744583f95346ff650c5e62ef4e804457de1`, Flag `57884d91c3103aa2ad53879b628e8783fcc4e978`, Folder `62010588c86466eb73227548061628df0aaf75f6`, FolderOpen `6e7b4b2d1f467859211eb88f5d298257887bd4f1`, FolderPlus `6486ca7f2c904f0606b714711eb7d2e5c4c8d6d3`, Forward `74cc7f61104e57c2f8cca5b402f254e7f57526fe`, Gauge `1e96ef70c319550b8150a2f9a8baaa6e79da2a35`, Gift `ccd06144938609235f9bcb1be1c1a772cb080f1a`, Globe `54432678585443af317bd523ff116fc7341a1990`, GraduationCap `41bbbab9924be297bc457776cfd02f49771c09d1`, GripVertical `2c0604cad1abbe8cd8b0c9eeca6f9dcd7c99a2b2`, Hand `9acf3ad2661547d1cd4c4cf4ef55ceae8289e447`, Heart `b4c08ae36b5a66f046a1a374ef27f57c0832b81c`, HeartPulse `8e63f22e4591322324260549164b434cf975493e`, History `c542b3798c190a17e621db7dbd7aac8fcee8b576`, Hospital `a49366b57b15ed8fb2fc3f651025489024468552`, Hotel `bebafa279917adbca30a334c2c95027433f2e34f`, House `3cb2e2191b9982d14e5b2466394d5dc657a16ff8`, Image `2e41279baecbb03a024b3df42eeb7c87aaa52216`, ImagePlus `f08f8c2ddbd4938b462325bb606602c2d689d26b`, Inbox `cc6cb6c079418315996380b249a04826e9b6bb3e`, Info `90adf9bcb336edc54e4c4b9861f5589fe3eda152`, Instagram `cff7f4e48b355661a7f6a65cf9067bacd1c258d0`, Italic `a695e4476c2e0b0029fedccfa01d10d3b5ff0f49`, Key `aa42ae52b1a40a65ae207ffa203c300cca9c68be`, Landmark `1141f0bf0093c9579173fd7d968e276f18e2a069`, Languages `1c4bfc99678a8b1fa3afbe308b1dddf9e18ed7c5`, Laptop `b2e03921e41944c1f7fa7477c8fa78363b184600`, Layers `8909a21f54238111b0ba78030b6c308661b75eeb`, LayoutDashboard `a7bfa722bceedaced3c1500ca31ca4091e09f4fc`, LayoutGrid `eba43fd70965932e02fbf028508a7f8f721f4328`, LayoutList `838149d7f5cde305ba3f7256043b303590483e27`, Lightbulb `ea9cb947e29e422e61829fe19b58df346ac00fc6`, Link `02d994e48ed4901c2be46e61f2d2f9119b2b2d4d`, Link2 `55005b46fa08f32f0e612a513121e4b6c01c7efb`, Linkedin `b8fe8d1e7e4c6a45ca211814fdb38a3b3eb749c3`, List `5e0d9033c0cb1bfa953b729d6264cebfcc0a10c0`, ListChecks `aef193f31f0d796af24242d510860b249a4d8425`, ListFilter `9ba8f06e1ea06364bdb4b48118456c9656a65689`, ListOrdered `54ea57080e2ad91b054d4e29332c0e648679f9df`, ListTodo `098eee38e5e96362cba00043da59723da1d4fe97`, LoaderCircle `9aab1101a2bb8b424193f81f14bfd9e9b4282483`, Lock `67d7ee7c8f5a4c1355a6969db656a291b0889775`, LockOpen `f1d512fe65c3d03a40230816e92153650acf80c3`, LogIn `08b5bb9b3fbb27e0759f9fcc291197a22730099b`, LogOut `11180694afc8de71239a0fbe11c409b1735a8bce`, Luggage `fc39b78003db07cc031482bf0c5f0a0f48779e45`, Mail `503a41266ff6db63692a74684bd43a4ee7c021dd`, Map `4e232b9b7b12cc987e3b7fe309fa0deed2460cec`, MapPin `95e36bf52aa0449aee5e8f80a05169f55d30062a`, Maximize2 `4cbdb973bfa497c034c0cbede0b0db13b6fd85cb`, Megaphone `c3336f0ea917668f7e0bc0e50f927c17beeeb23f`, Menu `405d949aeae3f8031514548ba803e36dcd661274`, MessageCircle `2c02677deb75ccc8ee3cba78bf1e9d9a3de7e667`, MessageSquare `ba621e17a005003ef293db5656f9e769acab428e`, MessagesSquare `963e545b8f42dfbb16e962346ba7fdea35622be0`, Mic `09381559303e5d125907b67ba9605262ec462534`, Minimize2 `f0ea9451bdcc7790cdf8f0993da643c2443c3a73`, Minus `02687385ce085bc9a5098f737aeb4d9e91b4ac37`, Monitor `72e6b001de56800c2cf90b30373e3e19b4c48541`, Moon `e935b339c602cc6cffcb1a3b2fa1f2df605a3805`, Newspaper `91c4cb727e162020cd1e7dea3322642a1d68dc1f`, Package `0a5877554ddb1739981191bb71c948dd5b48d01f`, Paintbrush `dd4236c060d73e6f2140201f913cc9473e76007d`, Palette `46626af8dbf1ab18a1ef33055d81614cb124a52a`, PanelLeft `a30708bcdcabd29029f0a9bb4e6807b06ae1f571`, PanelLeftOpen `13e37ecc1e804ad4fa725d811880ccd6c95eb4f7`, Paperclip `d4b6a23e1f14a938c104dd48499543e7de155273`, Pause `77bc4307839ad00a747a0dbf89e8c1516796156d`, Pencil `e6ef44593052fa36ddee269f44243bab51f2fb02`, Percent `b73bcd48b0c7af84744b533dae99b7206266f31a`, Phone `3ade05070e6b4c56618ce5785641ca56e3272323`, PhoneCall `1141e8c1b82b3f294ee839a9fd618c1a07ed82ae`, PiggyBank `6fe18d73cb8cf85ef9d4974340b9f4680dbe025b`, Pill `b88d28e3110b81785528b2b49abd71f6df62eb22`, Plane `fd808f6807689a04077875f4b1b9cf2d8e5874cd`, PlaneLanding `f47102b5f7d2b48fef5eaf58d2e93ac0d20c5b74`, PlaneTakeoff `76c102169220e9d917a4d98ac3d1cc69a9d9a210`, Play `5bbd699397ff3e036e59671943a2d9e22e4abff8`, Plus `3927458872909a492c32330763c2beaf3aaf0564`, Power `e59a9c5244b51903e7c9a947d42bc82459a52aa3`, Printer `de4b621d05b85ebb87e36b05ef7be7ae0678f86b`, QrCode `1f4a9be952111597cada43f1e0598f7405156c70`, Receipt `e4338667a1a9dbb0345ec85c5017efbee7688466`, Redo2 `a3a913d249c8e4065c93d76235c6e2af7a7f95b4`, RefreshCcw `46ccbe9d1c7f99c6b679a2af53d148199fc250a5`, RefreshCw `43387d21ef676440051164b804ab269e36480818`, Reply `a44537112f5f807833da4c8833a2501523c29e89`, RotateCcw `cdeb883c6300ccdada2100a4d61d4b59c3f71da4`, RotateCw `5f0c5da9df70555c2099ffa66dcc163065ea1e14`, Save `fae885b478f84ae6d74c79087514b4647feb130e`, Search `1c81c65a17bf0232ee0399de98e073858b122b59`, Send `0067bb3e0810c792b9b291f24fcaab4eeb71c794`, SendHorizontal `8c5c671ec27bf783e74063d757b412cce7596ef5`, Server `d146e347685f120a663496cb14bd16f2d029c978`, Settings `fdb9a101bf4e38358541afc4fa8194c82833bcd3`, Settings2 `f75ad2bdb6609b91eb401f41368e56367cae4805`, Share2 `4b8ad56383b6a29d4d2d05cfef86b1d52bd93840`, Shield `a8aab7609d96cd0cb0cb10b008e863915f0f7f45`, ShieldCheck `11babb8eaa3d27168bd0a5ff1737d8104a2e2c99`, ShoppingBag `7e18d52c4951a57e585f93e0e3799b237dbc1723`, ShoppingCart `8d59a4ce6efb388023842025a68e9ffc63a1c9ce`, SlidersHorizontal `68af078b556fa887b2a5f2acb0633c4c68163002`, Smartphone `b13ceafd1075643dfdf74804e1802ea871e2296f`, Smile `f902e83d8017d639a24a732503b85e23b419ec4a`, Sparkles `d4f60c9d6d8a445a05d8fa3cccc0fb4cb2468f4b`, SquarePen `082547bfb52c37ecf264fd605e7aaef189c98133`, Star `9e3b72dd716598377a44206355f84c53306e1fca`, StarFilled `87fc5440e040f8d7316e4f4c027c377926dc140d`, StarHalf `16ba722106f2f0e86dadf464925c4da8d8595009`, Store `b4fe87bb63c79dfead3c4ae69096c7690c41da44`, Strikethrough `293c5898643808204c25ae965607884c1f345340`, Sun `54cd1deb60ba9e20eb38d51c4c27f3e19b3728a5`, Table `8a405e61c868c6b9f214f62fc2f03f78aa2ce10b`, Tablet `2d8b4a89fe5419592f01086fc5f20564412b9418`, Tag `98178357aabac9d92f7b41689984cb54dcb38135`, ThumbsDown `9647e6bfd407871ddb9c3a11eb6e937fa7ac9301`, ThumbsUp `47ae22025116260d044cdd667b97768d0de19900`, Ticket `123f2a84ca3caf0c50f7950ac111e93ea79ea6dc`, Tiktok `933cffe1ad3450e589dd277cd4b23df3799b03c7`, Timer `705c7af5101329b2200b3637bec70c2bc2d8ab0d`, TrainFront `ddc19da5539b24842aa6fa31393587b907a378d9`, Trash `9ff30789ec1f7bf8d2f0869db64dbe3c18f6f70d`, TrendingDown `9c692d52fb9a88ad537fb445be644b7c089612e7`, TrendingUp `ce264d14ea16358215b38186485babc3c061c085`, TriangleAlert `7ac64e9b29823030573a5591af5019ed8eac5255`, Truck `6175909400acccf6f22dc81c8a0ec313a2b2f38a`, Underline `28464c26a6ca70959cfbf61818e5f8ee4792a2e5`, Undo2 `0d00a5ae3864867d36a6ca6475d5be656c48a872`, Unlink `a4b072be85d299c2ae42dcbe4d2978e7aeb7f267`, Upload `40497c05be52ca41a9d73bf071a9c2435b474358`, UploadCloud `5d899aa5fafcb07ef2a3862809252dd27d280cdf`, User `2cf55b1d85c7ae63ea388355a4a109ba0a6f8273`, UserCheck `f33f9a776a1072a7d275037d4ffc98983d75b822`, UserMinus `95db24bf32d017a5703c298bc5b35ee2e970831a`, UserPlus `934839c76b12cc5002fb4bc35d1f0a6367ce5bea`, Users `9d6bb5d4e00a329968ef0c43c51fe6509eeebcc9`, Utensils `2a23e1e0bb8dc05068708ba740bcbaf9ee2e8dba`, Video `33e95d66222dbee08ac447f0694fb5fa63da0168`, Volume2 `31a50ba1df0de066aeb6d902dd808ecad5179138`, VolumeX `a72da921dd02ed8ff4362aa0b54b4c778272ba07`, Wallet `91aae4818850fafe008f281f39bb977c04b613fc`, Wifi `f38366542fe960b240d5a8bc6c4eb98384aa30e3`, WifiOff `5aa8dbcc87f6db596eaf848b724c06ab0b3c8baa`, X `6fefdcd510c7461e6ad1a7f6710475ded3b0fd1b`, XLogo `0b89499cc99913246ee474e42cc0c15ddfa18131`, Youtube `23ea657badf6dcdc87b0f9734aaf520121d26d5b`, Zap `0b379a2c0e7110348f35181bea94eaa6b36baccd`, ZoomIn `3ba32cc7aa24c1496a8a011a6ed3283a773e3302`, ZoomOut `50cfe54cc6e9f214a1b77dd775fbe88c332f99a2`.

## 11. Library keys

For a file that uses this design system as a published library (section 8, In a file that uses the library). Search by name.

### Styles

| Style | Type | Key |
|---|---|---|
| `Display/LG` | Text | `b7d36876cc0abdca6a5286ac91333886ed6a67cf` |
| `Display/LG Strong` | Text | `5f8a582fc091ec844a02d5368e6752f1589e1888` |
| `Display/MD` | Text | `c580b6835d6ea6847878956806fe0f7724432d07` |
| `Display/MD Strong` | Text | `f70197eaa04bbde6cac38ad6ed864605022f73a0` |
| `Heading/2XL` | Text | `2a652d6dcb93a7be538f0b68bbcd84c490bb66e7` |
| `Heading/2XL Strong` | Text | `44b2609e77e963a7db4a4c74510b69dfd2b8fa6c` |
| `Heading/XL` | Text | `c77d84efc64bbc7358fd782253d4cd8573737245` |
| `Heading/XL Strong` | Text | `e3e60da4c0f6600ab03bd47a544d6268e8c8ee36` |
| `Heading/LG` | Text | `8fe79ca6c00dd20af49998b948b3a30b83ae52f2` |
| `Heading/LG Strong` | Text | `03123c8aa161e1853705439d43e86b29b72a76c6` |
| `Heading/MD` | Text | `8b6298a2691ad1d5fc8f153c510c02ade1117e96` |
| `Heading/MD Strong` | Text | `5399a21cd0b3a289475632117931eadccf710d67` |
| `Heading/SM` | Text | `10dcc8927ef0b1bea26a2aaeede7f7ba32a8a050` |
| `Heading/SM Strong` | Text | `bb4cf4d7ab541735cc9eae17c7da7e1ada3034c0` |
| `Heading/XS` | Text | `f0f60071b3cc6b9db2aad30c788d09f891ed761d` |
| `Heading/XS Strong` | Text | `a63cb48cca55a0a2bd21b69a71385a9fe7a2e78d` |
| `Body/LG` | Text | `d33597231e0f2faf2059cc79188aa6a9d0d1ac43` |
| `Body/LG Underline` | Text | `40123cb13db9a28e15bc674ff1c4d3699b794f7d` |
| `Body/LG Strong` | Text | `e5c7803124b7c4d51cbb979e07700ee0f9c267f8` |
| `Body/LG Strong Underline` | Text | `103b28ee670d9bb220ed961987a80a7ac95f3334` |
| `Body/MD` | Text | `f66914ffd88f2c8933cc15090d1a5c723c6d6f87` |
| `Body/MD Underline` | Text | `8ac7a190ca6435d2ddb371376f6757b01009f0d6` |
| `Body/MD Strong` | Text | `0aa3e116ab30f601d070eeecf73731233cb3e810` |
| `Body/MD Strong Underline` | Text | `30f8e31f31d5248398eb3086d1f19154432b5dd2` |
| `Body/SM` | Text | `6cbe097fca3713d245d4a161282732e34c298f64` |
| `Body/SM Underline` | Text | `673a2e8d1c48401f27c6e35eb085bd97df4130c1` |
| `Body/SM Strong` | Text | `e5ad601e9aef2b2455ee50be4f154c0922e91187` |
| `Body/SM Strong Underline` | Text | `48a7d998bc07eaf9125580be2be60547419ee0ed` |
| `Body/XS` | Text | `a63ec2dd87a82a363c300880fe2325310c9aafe6` |
| `Body/XS Strong` | Text | `f52fa40fdb3b4fb0061d1543a20becd089dbc385` |
| `Button/LG` | Text | `3f76f26d1209af4a2f1a7a7b8fb7a2bd91576e97` |
| `Button/LG Underline` | Text | `46468288e27a63552b4e7cb0978df12e8c7d67d2` |
| `Button/MD` | Text | `92411eec1858ed3bb704343b82d2f96ca6dacdc8` |
| `Button/MD Underline` | Text | `4448a585dba10a05d295998159ca88646e63c2cd` |
| `Button/SM` | Text | `1f93b38b4da212cdf5cff154b6a1807f203fcfe7` |
| `Button/SM Underline` | Text | `00f07adfd82daf0f6a62bbf7478bf7668a3118db` |
| `Label/MD` | Text | `6e70bd77c4e108176cad8276f7500b897e2d7287` |
| `Label/SM` | Text | `d361ec41a97e4ea49f5f60be92f6be0c8a61f091` |
| `Glass` | Effect | `94ed7189bb0ed50142a79ad541546c7c80328718` |
| `Elevation/Resting` | Effect | `24ec4a4b5ba9779cd15dacc568a4ee1ebf25b568` |
| `Elevation/Raised` | Effect | `7ffdc4ab48c803ba04ed0b9f0f2a05c99383bacd` |
| `Elevation/Floating` | Effect | `1adf9b7c2889ab89f43bc4380787f8dfe2149e5a` |
| `Elevation/Overlay` | Effect | `554a6b19ec11fc44c87602e874936ba33028fe98` |
| `Button/Highlight` | Effect | `a1f7796b6eec4d3c856f6c2a331a0ac6ba89e0c4` |
| `Blur / Subtle` | Effect | `0d201ebec5ccd3277e6ba49198a3386a568c3b09` |
| `Blur / Default` | Effect | `2eec228ff7d587a31258887b21998d415fcc2011` |
| `Blur / Strong` | Effect | `a0de3f2fba5a6f1c5dfeaf381836fc226ab7c9ad` |
| `Glass / Floating` | Effect | `58b305ace8876679c6e78c093da897498353c5d0` |
| `Glass / Resting` | Effect | `7f4eab359eae8b2bcaf47a39c36b03186209cd55` |
| `_Focus/Default` | Effect | `22431f9f42c49dea4393dafd5133f4ee2976f9ef` |
| `_Focus/Inverse` | Effect | `593d9c52927ccfd55a2149b928f0fb89a8a69e63` |
| `_Focus/Elevated` | Effect | `26aa51ed3d4a0040b6d95043a7c68297a81b26ba` |
| `_Focus/Danger` | Effect | `b4ebd1ce7dc65356e2cc76942e36914a81158fa5` |
| `_Field/Active` | Effect | `2f3b6b54feb2b6073388d39bd87fecaaa196db05` |
| `_Field/Hovered` | Effect | `46f0708664705c1d51b34b267cec44ad615426a1` |
| `_Field/Error` | Effect | `a4209b8cc9718f9aad6cc959104a8ec58ba06894` |
| `Scrim / Bottom` | Paint | `7f6bb8adece459cf020bf62d0caa46031a8aefab` |
| `Scrim / Top` | Paint | `2fb9d9ab11f96efd89e3de97f562c8a9b7be915d` |
| `Scrim / Top and bottom` | Paint | `f27c88efea2d0dcc1fa0475a09a1ba61127baf29` |
| `Placeholder / Light` | Paint | `6bc2502389ff06b3d88be12c92f597cc2afaae5a` |
| `Placeholder / Dark` | Paint | `c29f2fd506b344fb57862951c0c54aecf1687a5a` |
| `Avatar/female-1` | Paint | `b93c1d30f5e61c71a48467652e1be63d5e0ed3f0` |
| `Avatar/female-2` | Paint | `070d6bf0b149290465eeb725566965abe9c01d11` |
| `Avatar/female-3` | Paint | `1710c82db3c996a6a3f2cb66b45ad6495b011bb9` |
| `Avatar/female-4` | Paint | `5155db8905f9291913825926acabe17de7e6c2f2` |
| `Avatar/male-1` | Paint | `c46febc002889e1f952fd16e78d5f425a165faea` |
| `Avatar/male-2` | Paint | `94cfbbbaac13951286b8c946b0deea2ffc89c2ab` |
| `Avatar/male-3` | Paint | `3ed5174a4aefc6317468797216928de130e5a514` |
| `Avatar/male-4` | Paint | `258a447a14460dd5360822aa3ec344f487ef6646` |
| `Photo / Sign in` | Paint | `1964b9b77bfb0e1a4bbf7e8af9cd68df5290fdde` |
| `Photo / Hero` | Paint | `1ce1075bedb0d0a60806c383d18a4e81c7be76f6` |
| `Photo / Booking` | Paint | `3e4d0697e6ec1c7d8bf45066dfca322be96d9064` |
| `Photo / Card 1` | Paint | `8ab249f2363c7996c76f72a08f5232fdf7176293` |
| `Photo / Card 2` | Paint | `d16a55078baaefe46ca97b94b6e4aa85226e1fd8` |
| `Photo / Card 3` | Paint | `0fe388c8db2ae10f79426fc78ea1f1bf07413ee6` |
| `Grid / Desktop` | Grid | `af00edb981b449268b4a9bffe2dad4899afc31d6` |
| `Grid / Tablet` | Grid | `080538aa62f2ff9e9afdc5394ee030417421c462` |
| `Grid / Mobile` | Grid | `b8775ae22700eecebfe648b1ca1afc4d1f98e69c` |
| `Grid / Responsive` | Grid | `e2bed3f571fc1cc4740ffa0533243452817f656e` |

### Variables

| Variable | Collection | Key |
|---|---|---|
| `brand/name` | brand | `a5f147b986133bf5489d5343b9598d7c7e7b2695` |
| `brand/url` | brand | `35e48c3eb478b4a107f5737284a099e33e549627` |
| `typography/font-family/body` | brand | `a935a36689f982fce8c210d2d6952bad708fdd3a` |
| `typography/font-family/button` | brand | `25fb952c380081572340e7f16ce478f5c644ca78` |
| `typography/font-family/heading` | brand | `49cc64fcf1be329a1bd7ea3a2dfa7f1420321c9f` |
| `typography/font-family/display` | brand | `5f135006aa7d6200cd13c1e31ac0e150bc691e7f` |
| `typography/font-style/body/regular` | brand | `2d920affbf30394fb336962bfd77f5c0cec04c0d` |
| `typography/font-style/body/strong` | brand | `2523a36620b9a92a69097002d2882323866c7850` |
| `typography/font-style/heading/regular` | brand | `be6164f7c26b3bb353ca59492feed12a83e47516` |
| `typography/font-style/heading/strong` | brand | `4eb44842dcdb2c788f88ac12fe1eb4e814de2cbe` |
| `typography/font-style/display/regular` | brand | `a570484b23713d078496a7b694a010a25edce0a7` |
| `typography/font-style/display/strong` | brand | `d1f7dd5fb71c6b4d5f4bdb7dc8e6e1f1fd90abcf` |
| `typography/font-style/button` | brand | `4247872ba388456c51aa76fbc9c11540e4f8cffd` |
| `typography/font-style/label` | brand | `b5af20f218a916e6bcce5d259dd0d4313ee5b018` |
| `color/palette/green` | brand | `18cd90d3e827ef7329b18298977d4a824c33585a` |
| `color/palette/fuchsia` | brand | `21b7834d171cd1cb9fa50fce425433a6c678b4cf` |
| `color/palette/lime` | brand | `4de0851b94bdf08aaa500e288b01c6b0dedd4fa5` |
| `color/palette/blue` | brand | `f55a7e4b0441c8d82e714228f45ed431bca1421b` |
| `color/palette/orange` | brand | `f3befaae9a01a0dd3b5fb9169f8c49d0dc9cab17` |
| `color/palette/cyan` | brand | `cab0753dd1d97f7d96728385c6cb2e598ce0932e` |
| `color/palette/ochre` | brand | `71c02b3709fa0e5d12773e3278899809e15ac18a` |
| `color/palette/rose` | brand | `de360da315695210c97975e08e86582153a29887` |
| `foreground/neutral/default` | mode | `e3305a9d5618941e0805bf39b0e5aebba1995257` |
| `foreground/neutral/on-strong` | mode | `b26a3ec6333c44f4e997c211a8666829c41ba444` |
| `foreground/neutral/muted` | mode | `8f06a7378b5a5aaea215a96210464ecac4fc7e78` |
| `foreground/neutral/static-white` | mode | `5cef124d499aa27dcd67ee8805032407904ed898` |
| `foreground/neutral/static-black` | mode | `ef6e6f36358a8d3ec6557448bf32513be464135c` |
| `foreground/inverse/default` | mode | `7e8f1d2d3a36227fb2402b8bd1f7fd9ffd5609c9` |
| `foreground/inverse/hovered` | mode | `d4f8a4749b235fd38ffa97220f78ec480c73ba35` |
| `foreground/inverse/pressed` | mode | `b927d97fc37325d629b250d7950bfb265e17fb96` |
| `foreground/inverse/muted` | mode | `a0a735cb0a450911da2e81c2bb1427115af7a751` |
| `foreground/inverse/disabled` | mode | `816260a882e35ece612b97ebaa19b34a0d068122` |
| `foreground/disabled` | mode | `1444256da9e6d0eb1b544e09476bb759757687e8` |
| `foreground/brand/default` | mode | `6bd7f6d50cc885034b8a15122c1bcbe366ae4b6e` |
| `foreground/brand/hovered` | mode | `02b4c3f96be0b3b23dd13f6b05e952f2c0793f7f` |
| `foreground/brand/pressed` | mode | `89932801f055183ad3a9c691c3ca151a8d1c621b` |
| `foreground/danger/default` | mode | `f60171711c63840204203aee97c2611c177bdc6d` |
| `foreground/warning/default` | mode | `9ba31c2c95fc4b1144c0cfb8015877fcd0ebf2e2` |
| `foreground/success/default` | mode | `a43f29976ee614519b38924899fe9c608fc0afda` |
| `foreground/info/default` | mode | `503c47aeb183eba80251f114e03d092bb049f9f2` |
| `foreground/brand/on-brand` | mode | `944cf2a2349bbc089a06a148cce2d6c320adebb6` |
| `foreground/danger/on-danger` | mode | `d4538a9e763a08bf82e980351bd1ebe9ae7db302` |
| `foreground/warning/on-warning` | mode | `3a196ac7629c7d067bdf1ac41f2f63ffaaa94bea` |
| `foreground/success/on-success` | mode | `567c6dc64476e10ccebd41c6e32fb985de4310b0` |
| `foreground/info/on-info` | mode | `88f2c76075345dcc421be38da7545800a334a39a` |
| `foreground/brand/on-strong` | mode | `29d97f3f50e8d8bdcf60f78a7f54aa5774d0b5ed` |
| `foreground/danger/on-strong` | mode | `02a53966ca20280a4f52d5829b852b02ba6208ae` |
| `foreground/warning/on-strong` | mode | `e40c3caf65d501624181b01c9a7c1f2cd4645e22` |
| `foreground/success/on-strong` | mode | `1a51d795514aa9b968165caa9c9b0fdc0fe74f5c` |
| `foreground/info/on-strong` | mode | `6040800937a4b40e8259b06e8d26c1b25ed475c3` |
| `foreground/brand/decorative` | mode | `9354d15709c029e384eed0099c95bf2fa0c54631` |
| `foreground/danger/decorative` | mode | `453916e0c325fc7b98a18cb2f3d402e12d0c749b` |
| `foreground/warning/decorative` | mode | `3de6e6b81da0cde006ceb11ef57cca0ec83ae90c` |
| `foreground/success/decorative` | mode | `76de75e7af025153723a938fbc678a673088f0d3` |
| `foreground/info/decorative` | mode | `06f248d1cde4b7a33dd6dad975d1e70d4913f0bf` |
| `foreground/accent/default` | mode | `f62476431248d093b1337d051dd9cd5313a6f6a3` |
| `foreground/accent/on-accent` | mode | `e839648458b90ab0f7c1395aebe9341afedb2454` |
| `background/neutral/default` | mode | `2e48c0087e8852214c6e332497ffe92a18659301` |
| `background/neutral/hovered` | mode | `fe6ad23a726a72abddd1b16e8dbdde3996e24de1` |
| `background/neutral/pressed` | mode | `245d5ccba1fc8c885c7809f3116a6e809b24c941` |
| `background/neutral/subtle` | mode | `30c3ca4f9b292309b4411376338abd3f529da443` |
| `background/neutral/moderate` | mode | `97f1edd8310c0c92b230255a20c0df5918f989d7` |
| `background/neutral/strong-default` | mode | `5584e578da9888c174da555d45b0263bdf622a01` |
| `background/neutral/strong-hovered` | mode | `cc148e3b2724aca2cc2ee5a9e4b60a597b835cd1` |
| `background/neutral/strong-pressed` | mode | `76f6d1253778512d2030d7fe5313a6a0af48a36d` |
| `background/neutral/alpha-default` | mode | `e4e26c6143a3c834d6f6ca1b8516e6de304a85f7` |
| `background/neutral/alpha-hovered` | mode | `368315129f2e8b739133d9321d6d37b3761e3914` |
| `background/neutral/alpha-pressed` | mode | `e6691132e66d1a8c51b96cf5770a2d04aaa6427a` |
| `background/neutral/alpha-faint` | mode | `1041a99acf132c3d9bd179f8e0ea711078b79fbf` |
| `background/inverse/default` | mode | `d08ab869a77dd8a11f3792579631f080be39f2de` |
| `background/inverse/hovered` | mode | `b4188a3461d5146e114498e93056446635a84396` |
| `background/inverse/pressed` | mode | `b202f0f25c0b7767de693d328dc5f3c4c85100af` |
| `background/inverse/moderate` | mode | `099201aa6536c16c0d83b319b1ebc26df250e688` |
| `background/inverse/alpha-default` | mode | `fa949166bc7444edd84709907f970702121d4ffd` |
| `background/inverse/alpha-hovered` | mode | `693273f3c0e331dffe8d44221b6bd103d49232a0` |
| `background/inverse/alpha-pressed` | mode | `c100fc13b251baf3e2a5586e509ad62c5960346b` |
| `background/disabled` | mode | `6a94ecfca09e4d1e76db04152e72eb7d0543bee3` |
| `background/skeleton/default` | mode | `10ed4442354da7af0aa96ee051d5f2fdafdf521b` |
| `background/skeleton/shimmer` | mode | `2f492dd5e17ef4a8ca357091e71b2d8a56dfd377` |
| `background/inverse/disabled` | mode | `f2d5d1a01aba5e48dbac8b05106b242ef0a9287b` |
| `background/brand/default` | mode | `115426af9d616da87ebf88589558e2c58e18b959` |
| `background/brand/hovered` | mode | `bbf1f3b68e9042ce642c2429247403f310eea62f` |
| `background/brand/pressed` | mode | `e4cf09b7e16cd99dae9e21e2c46639992b31133c` |
| `background/brand/subtle` | mode | `de3360dbf563a67a46d0eb12ff61b22f402486b9` |
| `background/brand/moderate` | mode | `ac0dd32345314613a9ebd490074d95bc7c690754` |
| `background/brand/strong` | mode | `fc789c6f0e1a5348de22f0d7b1478b37c9e562c5` |
| `background/brand/alpha-default` | mode | `8c0a50cac2df5fe3ef61997b0439821b0e4cf26e` |
| `background/brand/alpha-hovered` | mode | `647f19411556a34fe16ff6bf7ec72201465bd304` |
| `background/brand/alpha-pressed` | mode | `407fc22bf3c6869939002868bf786a6f8c5775bc` |
| `background/danger/default` | mode | `e67aeccb99ee13a4162f724ff0244dfb54919640` |
| `background/danger/hovered` | mode | `b1f86c578bdb1599e37f3863ed7b6fc10f5ef517` |
| `background/danger/pressed` | mode | `bc9ac472151c44a56e52c32d1c71dfad79d02083` |
| `background/danger/subtle` | mode | `3b43f170e9310a25b5cd443a99339ad9f7e4949d` |
| `background/danger/moderate` | mode | `9ac694696c475a53a38a5a5eaa234232eb5f7121` |
| `background/danger/strong` | mode | `fd6e6eff23a3015f136cfd471d2888bfe19433ad` |
| `background/danger/alpha-default` | mode | `828583c2a073823f8f0005afcd7cd36fa7ed327d` |
| `background/danger/alpha-hovered` | mode | `0b6092f659fa1d83b0774f3ef9cccb427e61c2fa` |
| `background/danger/alpha-pressed` | mode | `9a6b33d0ab624716955c65153ee441666051f3bc` |
| `background/warning/default` | mode | `4809f3a99ed6901ab1b6dae3bb050dec1be139be` |
| `background/warning/hovered` | mode | `0fb3275e45acd5480d2e4eebbe38adbf562be541` |
| `background/warning/pressed` | mode | `9b9834ddddf54c9a6288abae70b925c457fa6058` |
| `background/warning/subtle` | mode | `da7fb91160394a1ccb28ea2f4f35fe7955ed4fff` |
| `background/warning/moderate` | mode | `5accc4a801f6637c473981a5dbd63645b75b1641` |
| `background/warning/strong` | mode | `1f5ca22cb096e0f3667cca8519f6d0bf084eb486` |
| `background/warning/alpha-default` | mode | `aa3090e550e7a3b029ee436a7b776af80c25fa4a` |
| `background/warning/alpha-hovered` | mode | `b4c20347eb51025b1e34b4d4bdc94bafdcd85b50` |
| `background/warning/alpha-pressed` | mode | `904a62f8fb1c01be1a93481e8d505993010222ac` |
| `background/success/default` | mode | `86b0c12084c891fb42cfaf440174f7694c74c6bd` |
| `background/success/hovered` | mode | `e0f465285d9a7c03e41b2f4cd00463394c81a0d4` |
| `background/success/pressed` | mode | `223778b308a1d7e7f37d73f953d5b03403c76d78` |
| `background/success/subtle` | mode | `b06a558da2a0f50083307befbf4d9e4e93825297` |
| `background/success/moderate` | mode | `0f5134e64f209b83c4ec06da48e9f00b2b6c4e12` |
| `background/success/strong` | mode | `5c9d09d99ee85cda297772048d7da5b26c1ab421` |
| `background/success/alpha-default` | mode | `9391eb27459edccafd94af09f5fdcf23e610ffa3` |
| `background/success/alpha-hovered` | mode | `5fb0cafc0f354e317b1f056ee3fcd0a51bbd6d5a` |
| `background/success/alpha-pressed` | mode | `e4d67ff854c7e4770a433b5ad3632aba8ec9bbe3` |
| `background/info/default` | mode | `5e535edd35721172826e8416e8f949e2adb2ad95` |
| `background/info/hovered` | mode | `9f5d6b75d15a31bed6a4004cd7f5f7db2ecdfe37` |
| `background/info/pressed` | mode | `92c454978ce4fffd28695eeca3346dfec415146d` |
| `background/info/subtle` | mode | `1f84a6e5ec173895220f696a3c08f1e28160c83e` |
| `background/info/moderate` | mode | `d5f97c6902477690c88ed397559daf7425917229` |
| `background/info/strong` | mode | `04589a405c8defd1ddb8fa698407180681dd9dcb` |
| `background/info/alpha-default` | mode | `6dca53f03fae5a8a090aac49405faea97ea2ec32` |
| `background/info/alpha-hovered` | mode | `f85026c2767f1894f9e7a68a7802164076e00fbf` |
| `background/info/alpha-pressed` | mode | `32464a02e71ad76ec5b5398b881c2132edfba5be` |
| `background/brand/strong-hovered` | mode | `c3e71d374b1ef5658a257a3661a38ce4363150c0` |
| `background/brand/strong-pressed` | mode | `778893217b9414f8ddf1f634157e4181383397a1` |
| `background/transparent` | mode | `af336a2526feb1fba21a788499b84b57e149223f` |
| `background/accent/default` | mode | `78458ac954721a27858c3a2b74798cf5289ec175` |
| `background/accent/hovered` | mode | `b7281719ec9b764db09303ca4dce2586e1a07c71` |
| `background/accent/pressed` | mode | `4e0c8cd1f38699f9377292e0797a21496689058b` |
| `background/accent/alpha-default` | mode | `e5cf25a0b4998c671e48fc882703fc1f71ce6897` |
| `background/accent/alpha-hovered` | mode | `06b74d3d1d0d477a96a524f3e4c1d37c60d2cdf4` |
| `background/accent/alpha-pressed` | mode | `88e08166044e8c59c03c9baf84b30e71835b3c9c` |
| `background/accent/moderate` | mode | `c1467c74223a9e08a43595b4e983a0a65b34e832` |
| `border/neutral/default` | mode | `3d0a0b09e711f6d3e1b4d19beba5953ca1c6c15f` |
| `border/neutral/hovered` | mode | `495395e7487fb9556a7e42282365f0170fd2f215` |
| `border/neutral/pressed` | mode | `ca1ef2b945457aeab2ce95a19617e4480b9adcf3` |
| `border/neutral/subtle` | mode | `05c469bc7395295781edd12b44493767f447753b` |
| `border/neutral/divider` | mode | `3e7196b6bece9a455933aca090b73744664ad4ed` |
| `border/focus` | mode | `9472109aa1fb02ce5613fac4a48cecb263a6482f` |
| `border/inverse/default` | mode | `5c14c5439785125696b5cde02b60fb5e5ed4f001` |
| `border/inverse/hovered` | mode | `ee2206b5b6a7adc4d5d4140ecc107ee5f8c21ed8` |
| `border/inverse/pressed` | mode | `774f596cf4aa5b06b8cf654bbf14de1ecb1e8ed5` |
| `border/inverse/subtle` | mode | `d7387f4969b76757f555a9f22d5028d83b649c15` |
| `border/inverse/disabled` | mode | `cb277d9f89dbb480bb89356f808699831e26cb27` |
| `border/disabled` | mode | `f0aa558ec9d1bc5ec519637314856361d0bf4901` |
| `border/brand/default` | mode | `928fe7b8b6d8985969ae556578cfbc7b8fcca7a9` |
| `border/brand/hovered` | mode | `27c09556ef8bd7fa9948868bb529a8da3b2bd4d2` |
| `border/brand/pressed` | mode | `0995da89d20d805315d465571618f91984e8ba8a` |
| `border/brand/subtle` | mode | `d808290849dcd5d83180d762c3800c2f57a3be84` |
| `border/brand/decorative` | mode | `7107cdda40ce5fb08c1c782d278a4dc5e847f6aa` |
| `border/neutral/decorative` | mode | `fe9b9634e249e8c6ed7aec76a1e4d78ec700b5ea` |
| `border/danger/default` | mode | `5bde8e0288949750f5597bf159013fc0cc6fff47` |
| `border/danger/hovered` | mode | `8d271c96e1e7791abebb4f5a54c622920e638d0d` |
| `border/danger/pressed` | mode | `5035c7068321954e84ebbb4f8e94fae3953a40b5` |
| `border/danger/subtle` | mode | `287ce539b9f707bbdb70e1a625f68f9dadee0f7b` |
| `border/danger/decorative` | mode | `2d021e42bf199809a06526c0c569065b47ad1de5` |
| `border/warning/default` | mode | `9fc2001a71c1bb1cc5837dc39f910bae7cd45073` |
| `border/warning/hovered` | mode | `6a3a9cfd35d8b39ac6ab2144188039667542845c` |
| `border/warning/pressed` | mode | `2555942eb9ad840e218cd72b0e5af4e9fcf2ad0f` |
| `border/warning/subtle` | mode | `511a5cfbd430534ae9760f94be37295fdc30c861` |
| `border/warning/decorative` | mode | `57a2b3d059667906c3b13cfa93de784d49fd42d3` |
| `border/success/default` | mode | `5e6243cafec165b193145b603f71f349582ccadb` |
| `border/success/hovered` | mode | `7175c4796ecccce4bc3fa29f01e710ebc1ae4920` |
| `border/success/pressed` | mode | `f07f2ae999844283768664b32a84dce65ec3f5fa` |
| `border/success/subtle` | mode | `4b0c3281839c9b6ba09361fba97a52d74137a7e1` |
| `border/success/decorative` | mode | `eb04a199465b2dc2b03704293067e43aa680f4b7` |
| `border/info/default` | mode | `272e853d1fdd923fe124d7b1e0be2518e4d47f0c` |
| `border/info/hovered` | mode | `867b7c85236cff3418aec8921d984c8c141eb134` |
| `border/info/pressed` | mode | `23ca35a03a6912f4e5472ce90521feb0b7a12105` |
| `border/info/subtle` | mode | `29175e65562f2ec69a837e5c37c0e2bf68e3a5e9` |
| `border/info/decorative` | mode | `cf03c5f2b63e30b1ef4424e5d5b3e7c08c4ded69` |
| `border/brand/on-solid` | mode | `bf4a99d12347d5bd019e51bbdd48a778e810eaa8` |
| `border/danger/on-solid` | mode | `1ba0fc889269ecb4597b19ccf5ca3dad90ff366a` |
| `border/warning/on-solid` | mode | `0664f64c9baf9685da1c93fd4daba97bf61949cb` |
| `border/success/on-solid` | mode | `a03e050685956a727dad0c7c5f2aeccc2c7dd80d` |
| `border/info/on-solid` | mode | `554121fda6575d52908b14a468a875eeaa60c5fb` |
| `border/neutral/on-solid` | mode | `820ab36fb815e2bc43da119d3001404b406a49d7` |
| `border/accent/default` | mode | `59c168a19abf0b12e2a04833cd52d1a4f5b154c7` |
| `border/accent/hovered` | mode | `69385e5551d6970a65f8bdec826dcf37d4d0f38e` |
| `border/accent/pressed` | mode | `f0ab09a72fa1f868014dfeef9ec69ff99f5cdf81` |
| `border/accent/decorative` | mode | `0d62bb822b3ffef08e688a3493704a01352aabb2` |
| `border/accent/subtle` | mode | `23e709a30bc34dbd21f187408ff1d504b0c4e609` |
| `border/accent/on-solid` | mode | `804839db6278506de5c376054bb432781e9b45a0` |
| `surface/page` | mode | `362af4f28cde20ee8dabdb84bea268e22f7a6720` |
| `surface/canvas` | mode | `a81719806818c2781ac26293750dec8db4ef1921` |
| `surface/neutral/hovered` | mode | `356888aff42127e425c2c7b73fbacdd3f7553565` |
| `surface/resting` | mode | `50eb598ed092d3711e89d98e4a44825f66c16269` |
| `surface/raised` | mode | `46d47aaaa32185c4068093a05adfc39ed7bd20b1` |
| `surface/floating` | mode | `b882770ab15bedbed9835cd06de7c2e1cdedb9f3` |
| `surface/inverse/default` | mode | `80dd95f37cce63704a30911bbacd8bfc01cf01da` |
| `surface/inverse/hovered` | mode | `d28bfd222514921e16bcbc11a64e54799012ff08` |
| `surface/inverse/pressed` | mode | `dc6eacf065e793191ed07407999fceb355bf4bf2` |
| `surface/overlay/hovered` | mode | `603e40ecbfebef582fd94de79e640f6ae19cb607` |
| `surface/overlay/pressed` | mode | `13472a9ffb1e3dc48ac94601158250f8100eb5b0` |
| `surface/overlay/scrim` | mode | `d67d1ea947cc4aaa5d7f2abc219624b4dfea0fff` |
| `surface/overlay/scrim-heavy` | mode | `db7b83e1e4d2beb8885b7d19b6296b665e7a926c` |
| `component/input/bg` | mode | `f540ba952647cbc647959216d992e8f86aefc2b4` |
| `component/input/border` | mode | `2862ecf25ce479199d9917e46c656158c1688a87` |
| `component/input/border-hovered` | mode | `e3cb5eb339e48d13cd95ecf01426f2790996cbca` |
| `component/input/foreground` | mode | `660a875d60306ed2332ba2c6442e881376fb86bb` |
| `component/input/placeholder` | mode | `13c6a55074b46fc29ee955642b917de3ed9fe75c` |
| `component/input/selected-bg` | mode | `73f4c0a62ae1e17399e38a0a0024787c1ef2f6ef` |
| `component/input/selected-fg` | mode | `7b05310bfb8b074dc9b44643624131aaec807468` |
| `palette/neutral/subtle` | mode | `544a95314447f11b02ab0a01eaca20db41deed9d` |
| `palette/neutral/moderate` | mode | `3a78bf429c33f37d244a143c72eae1e0d1539daf` |
| `palette/neutral/default` | mode | `ee184c24cdc970d7eaf776e1e8f3ac6bc15d71d4` |
| `palette/neutral/strong` | mode | `1656f24358571dd87fc3233de9c89f11837635cb` |
| `palette/green/subtle` | mode | `706cd807d771b1ec8b1df8cde95e570f2336f139` |
| `palette/green/moderate` | mode | `331c3ba7453b8102fb540c2d8da94578c17b2358` |
| `palette/green/default` | mode | `99af5d6b432ac8d700246b069ed441083bb5e70a` |
| `palette/green/strong` | mode | `7bda645705686caeafe4d53d2b2ace015e99a952` |
| `palette/fuchsia/subtle` | mode | `ea4d3d0c251a3651648e6613a278d40f3bb1c1b7` |
| `palette/fuchsia/moderate` | mode | `5ad051cdc0fa33db38dc1e86d6182321e7785020` |
| `palette/fuchsia/default` | mode | `509e6f7396a441b6591e9737ea3d4c14614f16a7` |
| `palette/fuchsia/strong` | mode | `4baded0ff75b0e518bfec90d80e4dd1137074805` |
| `palette/lime/subtle` | mode | `2a03c08da6cb7905974995e85ec209c282eebb15` |
| `palette/lime/moderate` | mode | `601e458d85317dad7374f6b4d6bbaceb21a8e0d1` |
| `palette/lime/default` | mode | `bd8a34ff086019a86682ec879347b94b7b997024` |
| `palette/lime/strong` | mode | `b978cedef9dd6b559249a300dc0e4b2cc602b968` |
| `palette/blue/subtle` | mode | `e82c0f7e05671a2399ef8c20943d4c60b1876345` |
| `palette/blue/moderate` | mode | `5614e7b662ff17b4f0f531d7cc4e88012e92a253` |
| `palette/blue/default` | mode | `2b343ea1c57615556eb2465f2098a359a76baf0b` |
| `palette/blue/strong` | mode | `58d8fa71319d0a98de2ed81858048a875ddfa192` |
| `palette/orange/subtle` | mode | `e7366044787565b86bd4073e5619e07ffd4d8763` |
| `palette/orange/moderate` | mode | `48d0c63239a9822e8b5870662ea832ae34a14411` |
| `palette/orange/default` | mode | `42937287a60cc4f4eee38deb0e6f982ae14413d8` |
| `palette/orange/strong` | mode | `007eeb1ee5095d2037f43d9bb14a4e824028110f` |
| `palette/cyan/subtle` | mode | `debe147e0536dd938dd99a8a0d3c0d4c492bf4fc` |
| `palette/cyan/moderate` | mode | `0efe275a0f544978c36a532f3d21bbccd79b5773` |
| `palette/cyan/default` | mode | `471e76f414df5f5a0c8bc5c0917c0ea08eb5d7bb` |
| `palette/cyan/strong` | mode | `3ea6015838d44ceef2bc60c36d746d4075af69d1` |
| `palette/ochre/subtle` | mode | `bab4c121b40049304b8024ac1c557cfee9d9c30e` |
| `palette/ochre/moderate` | mode | `7434f6cedac4d40c43109e03280682a27c308770` |
| `palette/ochre/default` | mode | `f2c7a2b5e8a820ba9f33e4bf0bfe520f54b18b50` |
| `palette/ochre/strong` | mode | `4d7a2f8ee525fde4d8da0434dda23d1fd703f54f` |
| `palette/rose/subtle` | mode | `d1186d2a955704687c0a49cd25cb0e38276fee2e` |
| `palette/rose/moderate` | mode | `3155861b79348265da5086a3f30b36e607f696d9` |
| `palette/rose/default` | mode | `9f9f97619ce9c677bb76e67c3482bff2c038f7c6` |
| `palette/rose/strong` | mode | `ed43b580bcb7453efdb773fd062c0784de6a2142` |
| `chart/sequential/1` | mode | `f54374e80986074e14aab1fbdc62d6a2a70cfab7` |
| `chart/sequential/2` | mode | `6358c82f0c6b56a6dc70f5a1bf437e13afadcdf0` |
| `chart/sequential/3` | mode | `36353a3b684604654049462a729dc4bc2baaf7a2` |
| `chart/sequential/4` | mode | `77bbb2da5a0c927e4455ad130f39a6d48722b531` |
| `chart/sequential/5` | mode | `2b9ca0fff471b8c6c67fe7295d7e13d0fd93cf27` |
| `chart/1` | mode | `32b2f728313a9592f293121e588ee973c9b8cc3f` |
| `chart/2` | mode | `bc4ff48c4177b7e610c55ae18597a1b5ea0fb3e1` |
| `chart/3` | mode | `86c16d535b78d4a06f7f6e0e3791cf074f9e2dcc` |
| `chart/4` | mode | `b75642645bae8a38a01c648f459aa454627dfa8c` |
| `chart/5` | mode | `180addf17c833d834f9e366416b70f85cecf4355` |
| `chart/6` | mode | `a8a1e062b71002658e327f3a151a8d1a2db4e19a` |
| `chart/7` | mode | `427f12981e6cde4f36f7214d2c0074c8c4828a7a` |
| `chart/8` | mode | `5cc0fe588f22cc0ccf892accc3b8417140be5e2d` |
| `background/elevated/default` | mode | `3b3ec7793740d97e6f45decf80afa67471cfad56` |
| `background/elevated/hovered` | mode | `c3c49a33421003d57ecbe306f8d2af9b75665de6` |
| `background/elevated/pressed` | mode | `77260e1556044c0b53fe94412ef1410e8d300032` |
| `background/elevated/disabled` | mode | `842a0ce271770683fe1c73b24e6dca68f24e0107` |
| `foreground/elevated/on-elevated` | mode | `0aa7d30f406e68cda762127f5c24ade10c235bf8` |
| `foreground/elevated/disabled` | mode | `b607bb9d4bc98e4919c51778bfc7c9a446006150` |
| `border/neutral/elevation` | mode | `d983b4afdbe66c09d367a50d5214177be5817abb` |
| `surface/glass/default` | mode | `1941a8af18f813f140314a30a8a23fd5e0440ec0` |
| `surface/glass/strong` | mode | `38ce12e48a022e257fc22edc40f2441d582f8994` |
| `border/glass/default` | mode | `c5d4cb2a0f9740f0e9a0908cf06e1b06a07707cb` |
| `component/input/selected-bg-hovered` | mode | `0b16f66b5fd6582ecf0b525a8661a533ed662ea5` |
| `component/input/selected-bg-pressed` | mode | `f44221aa0897945fe6c039ba8be9f626c63270ca` |
| `layout/width` | responsive | `58ec54cf42b4a1deb81b752f2de1393ab4b5fa6c` |
| `layout/height` | responsive | `993bf73f1b8f3ac5a69f439c0bb36f7ef2fa691b` |
| `layout/min-width` | responsive | `38c11f7a0ccc611b7a0f8e5c9edbf3cbc73b6bd7` |
| `layout/max-width` | responsive | `44127ba3ca45c73c563aa62e31f746f945b3bcf2` |
| `layout/container-min-width` | responsive | `c19d446a092ba0f8aaccec5bc63cc15e3e42293e` |
| `layout/container-max-width` | responsive | `4a8cba1083407cb9aeabb93695780d5c88ca9758` |
| `layout/gutter` | responsive | `f52e2fc4929eada31bc8ed264267c3c0564bce77` |
| `layout/margin` | responsive | `7c07a58057992ac58ba6be0570232411a3a29974` |
| `layout/col-width` | responsive | `35d738447f9bd9036faf8e465cea4328b86181db` |
| `layout/breakpoint` | responsive | `b2712d614c8b13464ed7a84273c6ff7385dc012d` |
| `layout/breakpoint-label` | responsive | `d3fad8ec40564b597aef3aad4f644cb20d4d126d` |
| `motion/duration/fast` | scale | `d9040c50ab363d548b1beedb715be00b384fe71a` |
| `motion/duration/medium` | scale | `2c77e0acc2f5f411d1e0a8995387bb16e15fe3ce` |
| `motion/duration/slow` | scale | `8416389e45705d2d4c313312962b38305bf91056` |
| `motion/duration/spring` | scale | `f190807d5df49205944f0ddc7a378eea8effec9a` |
| `motion/ease/standard` | scale | `45bfa44d15eda19dcc201ccc12407bf27a4df069` |
| `motion/ease/enter` | scale | `376d09c2862a4398a5ba5883cd65c03f1aeecbf7` |
| `motion/ease/exit` | scale | `da017cbef515945e2b95e5627a388b7b911e77f0` |
| `motion/ease/spring-soft` | scale | `154975f791e54061c7933a1dbdf9d344364f2b14` |
| `space/2` | scale | `fa92bc068a300e21ef352bb4bd21f06ef267f13c` |
| `space/4` | scale | `eb622ce284825f90405db920dd0932be5d1d927f` |
| `space/6` | scale | `c9d4ac3e0668742b544e4960b7be4c790606fb21` |
| `space/8` | scale | `08f22645ee7634c1ac2364767726eb9b46025b5d` |
| `space/10` | scale | `566e2bb8193ab09ff12c84a117a033a98da26e8b` |
| `space/12` | scale | `555ff3288466b44fc83356a16bb3abccebfbfb5f` |
| `space/16` | scale | `d4896cbc5a8d5b5af6d05b678444f59a7acf3b18` |
| `space/20` | scale | `b5abf16b95bcbd2e4b195aa83e4846ee50e7f0b5` |
| `space/24` | scale | `2c7a38a8bbbeae59e960f45ef18d01720a673c11` |
| `space/32` | scale | `376e214f2ac0735fb03d9817e7942ff24c8f1845` |
| `space/40` | scale | `90dc87eeeb5c54015f5809591e0a07524bbe3852` |
| `space/48` | scale | `f814f22c248fbf8fc72c0de269ff3eb4360d608c` |
| `space/56` | scale | `3139ef6c42455bbe39ee2cf15226a7a1c6f232f9` |
| `space/64` | scale | `3192aa8db64b5b8e9a8c78297b148c2da8c953a5` |
| `space/80` | scale | `14d4a9a097d001590f3f6618cfb3e10c53d78571` |
| `space/96` | scale | `a2bd444c941da1db7c7bf6ea987fa1a2b8d494f1` |
| `space/128` | scale | `206daea3e850eb80d463cd4763ce6ff4889253b3` |
| `space/160` | scale | `6aacd001e149d51145d7e58fc0bd19124225ed3e` |
| `space/192` | scale | `febb1ad307ded1b9baccd60729e9d8720fec0d43` |
| `layout/section/gap-sm` | responsive | `b928837ccc39e8730caf7d30ee6eccbe3fe8e2ae` |
| `layout/section/gap-md` | responsive | `b657fba31eaf4e9a01cee3885138676a54644c65` |
| `layout/section/gap-lg` | responsive | `ba0c90ce9371d472adb50a07bc742d07f9f1f497` |
| `layout/section/gap-xl` | responsive | `6443f510ef4cf326c195480e911d37cf5c3a9a04` |
| `layout/panel-padding` | responsive | `4b6f33eb96e5306c11316a44591505d7f5713419` |
| `radius/none` | scale | `b28eae4bc4835f8e2487ddb7ec4f95dff8b24b48` |
| `radius/xs` | scale | `998b32ea8c950b10a518e6446168fae77d686ada` |
| `radius/sm` | scale | `79642be70e8b184f8fb1fe352eec0a83197849ea` |
| `radius/md` | scale | `13996d56e4781e232ddeff61501915e9b4b5e4f3` |
| `radius/lg` | scale | `3c48e89c26e5f7f62ae28bc5e22afae3f1426f22` |
| `radius/xl` | scale | `92f37285b26a42f16b2f297e5babd2f2a2cfd5d9` |
| `radius/full` | scale | `e6d4b907013d819dddf5b2f864ed0f1ee6daab4d` |
| `radius/card` | scale | `d2d0b9278dd23fa609cbcb56d5912af35e698202` |
| `size/icon/xs` | scale | `3bd523d106caf6618c0ae9c0b93f6c967361f038` |
| `size/icon/sm` | scale | `472152ac5a2a1d76f1b450798ad887da4622b52d` |
| `size/icon/md` | scale | `e5f5ca92ab1b2112b00ebfd3788869f31ffc9f07` |
| `size/icon/lg` | scale | `2bcb5d143a9e5e6db5ce85b6c3d37cee4c69a91a` |
| `size/border/thin` | scale | `43b51c22742f6a2ad70b6589d9ca03dc98531769` |
| `size/border/thick` | scale | `520a80553f4abf0add7662bd8868bbb608231e7a` |
| `size/border/heavy` | scale | `dadca270ed66951f262e04032f010eccf15ab6e3` |
| `size/target/min` | scale | `afb4148f1cbb2f9aed06782a31e6724608e2a47d` |
| `size/target/touch` | scale | `8b971fce1227b6940be7014924cacfb28b17068c` |
| `component/input/border-error` | mode | `1fc8931df8b032fab4743a317a2aeb706805f663` |
