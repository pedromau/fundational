# Fundational starter

Components in code that stay in step with a Figma design system made by the **Fundational** Figma plugin.

The plugin builds the system in Figma: colours, type, spacing, variables, styles and about 75 components. Its
**Export code package** writes everything the file holds into a zip. This starter reads that zip and draws every
component from it, with real behaviour (keyboard, opening a list, choosing a date, screen readers) and a Storybook to
browse it. Change something in Figma, export again, and the code follows.

New to Fundational? [GUIDE.md](GUIDE.md) walks you from a blank Figma file to a published system and this library.

## Run it

```bash
npm install
npm run storybook
```

Storybook opens at http://localhost:6006. In the toolbar:

- **Project**: each folder in `projects/`, and **Side by side** (the same story once per project).
- **Brand**: for a file with more than one brand.
- **Theme**: Light or Dark.

## Bring in your own system

1. In Figma, run the Fundational plugin: **Export** tab, **Export code package**. It downloads a zip.
2. Here:

```bash
npm run add-project -- ~/Downloads/acme-tokens-v1.zip
```

It goes into `projects/<brand name>/` (pass `--name acme` to choose). A project that is already there is replaced, so
whatever was removed in Figma disappears here too. `projects/<name>/CHANGELOG.md` says what changed.

Nothing else is needed: colours, type, spacing, radius, new variants and renamed values all come with the export.
`npm run check-sync` tells you, in plain words, when something the code relies on is no longer in the file.

## Use the components

```js
import { Button, TextInput, Select } from 'fundational';

document.body.append(Button({ label: 'Save', variant: 'solid' }));
```

React and Vue wrappers take the same props:

```js
import { Button } from 'fundational/react';
import { Button } from 'fundational/vue';
```

Every docs page in Storybook shows each example's code in React, Vue, HTML and plain JavaScript.

## Code Connect (the code in Figma's Dev Mode)

Select a component in Figma's Dev Mode and it shows the code that builds it with this library, its values filled in.
Code Connect is set up per Figma file, so you publish it for your own library:

1. Make the templates (once per export): `npm run code-connect -- <project>` writes `code-connect/<project>/`.
   If it says there is no file key, add the file's link: `npm run code-connect -- <project> --file https://www.figma.com/design/...`
2. Publish them. It needs a Figma personal access token with **Code Connect: Write** and **File content: Read**
   (Figma > Settings > Security > Personal access tokens), and a Dev or Full seat on a Professional, Organization or
   Enterprise plan:
   `npx figma connect publish -r code-connect/<project> -c code-connect/<project>/figma.config.json --token <token>`
   Add `--dry-run` first to check without publishing.

## How it fits together

```
Figma file ──(Export code package)──▶ zip ──(npm run add-project)──▶ projects/<name>/
                                                                         │
            src/render.js builds any component from components.json ◀────┘
            src/components/*.js add behaviour (keyboard, opening a list, choosing a date, ARIA)
```

| Folder | Who writes it | What's in it |
|---|---|---|
| `projects/<name>/` | **Generated. Never edit.** | `tokens.css` (every variable, text style and effect), `tokens.json` (DTCG), `manifest.json`, `components.json` (each component's properties, layers and variants, with Figma's names), `components/*.css` (the look of every variant), `AGENTS.md` (rules for AI agents that build screens), `CHANGELOG.md` |
| `src/render.js` | Shared | Builds any component's HTML from `components.json`: one element per Figma layer, class = `component__layer`, nested components built the same way. |
| `src/components/` | One per interactive component | Behaviour only: which element, keyboard, ARIA, opening and closing. No colours, sizes or fonts. |
| `src/motion.css`, `src/motion.js` | Shared | How components move, from the system's motion variables. Instant for people who reduce motion. |
| `src/interactions.css`, `src/components/action.js` | Shared | Feedback Figma has no layer for: a reached option's highlight, keeping the focus through a redraw, a list's search. |
| `src/examples/<family>.js` | One per family | Its worked examples and how to use it in code. |
| `src/stories/` | Generated and written | The catalogue, organised as the Figma file. |
| `scripts/` | Checks | Render every story and docs page, compare code with Figma, check contrast in both themes. The checks drive Google Chrome (the path in each script is the macOS one; change it for your system). |

A component with no behaviour (a Badge, a Divider, a Card) needs no file at all: `render('Badge brand', { Style: 'Moderate', Label: 'New' })`.

### The same language as Figma

- A variable `background/brand/default` is `--background-brand-default`.
- A component `Select / Default label` is the class `.select-default-label`; its layers are `.select-default-label__<layer>`.
- A variant property is a data attribute: `Style = Moderate` is `data-style="moderate"`.
- `State` follows the browser: Hovered = `:hover`, Pressed = `:active`, Focus visible = `:focus-visible`, Disabled = `disabled` / `aria-disabled="true"`. Other states (`Error`, `Read Only`, `Active`) are `data-state`.
- Dark mode: `data-theme="dark"` on `<html>` (or any section). A brand: `data-brand="<slug>"`.

## Things to know

- Fonts are loaded from Google Fonts by name. A commercial font needs its licensed web files in `projects/<name>/fonts/`; until then the browser shows a stand-in.
- Not in code on purpose: the Figma-only mock-up helpers (Flag, Device, Keyboard).

## Licence

MIT, see `LICENSE`. Icons, flags, charts and photos are by others, see `THIRD_PARTY_NOTICES.md`.
