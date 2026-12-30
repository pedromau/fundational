# Fundational: from a blank file to a design system

This guide walks you through building a complete design system with the Fundational plugin: your brand's colours and
type, about 75 component families, a documentation board for each, example screens, and a code package your
developers can use. Plan for about an hour the first time, most of it the plugin working while you do something else.

## Before you start

- Use the **Figma desktop app** and start from a **new design file**. The plugin adds pages, variables and styles, so a
  file of its own keeps things tidy.
- **Have your fonts ready.** Any Google Font works, and so does any font installed on your computer or shared in your
  Figma organisation.
- **Keep Figma open and your computer awake** while it builds. Closing the plugin window stops the work where it is.
  Nothing breaks: what's done stays, and running the same step again finishes the rest.

## 1. Your brand

Open the plugin and start in the **Brand** tab. It has three steps.

**Brands.** Pick your brand colour and give the brand a name. Add a logo if you have one: an SVG of the full logo and,
if your brand has one, the symbol alone. You can add a version for dark backgrounds too. Need more than one brand? Add
them here. They share the same components and switch with a mode, so one library serves every brand.

Under the colour you'll see whether it passes accessibility as it is. If buttons need a deeper shade of your colour
to keep their text readable, the plugin says so and shows the shade. You can still use your exact colour; the plugin
will warn you, never block you.

**Colours.** Everything around the brand colour: an optional accent, the greys (pure, or tinted with your brand or a
named tint), the message colours (danger, warning, success, info) and a palette for charts, tags and categories. Each
row opens to show its shades and what each one is used for.

**Check.** A preview of every piece the system draws, in light and dark mode: buttons in every state, fields, choices,
text, lines, menus and badges. Click any piece to change its colour; every pair is checked against WCAG 2 or APCA (your
choice), and anything below the mark is listed with a **Fix** that brings it back.

## 2. Type, space and layout

- **Type.** A font for body text, headings, display and buttons, each with its regular and strong weight, and a type
  scale that shrinks for tablet and mobile. Brands can share one set of fonts or have their own.
- **Space & radius.** How round things feel: Sharp, Balanced or Rounded, shown on real buttons, fields and cards.
- **Layout.** The grid for desktop, tablet and mobile: columns, margins and gutters, from a preset or your own numbers.

The **Contrast** tab lists every colour pair the system uses, for each brand and mode, if you want to look closer.

## 3. Build the foundations

Go to **Build**, step **Foundations**, and press **Generate foundations**. In a few minutes your file has:

- **Variables**: colour ramps, the colour roles designers apply (text, backgrounds, borders, surfaces), spacing,
  radius, sizes, layout and motion, with light and dark modes and one mode per brand.
- **Styles**: text styles for every size, effect styles for elevation, focus and glass, and the layout grids.
- **Documentation boards** on the Documentation page: colour, colour roles, contrast, typography, space and shape,
  layout and motion, all read from the file. Change a variable and **Redraw documentation** updates them.

Want everything in one go? Tick **Then generate all components** before you press the button, and the plugin carries
straight on with the components.

Changed a setting later? Press Generate foundations again. Only what changed is rebuilt.

## 4. Generate the components

Step **Components**, then **Generate all components**. The plugin builds about 75 families, in groups: actions,
forms, selection, feedback, data display, navigation, page sections and overlays. Each lands on its own page, with
every variant and state, every value bound to a variable, and every clickable target at least 24 px.

Before it starts, it tells you how long it expects to take. Generating everything took about 40 minutes in our tests.
When it finishes, it checks the layout of what it drew and lists anything that looks wrong, with **Go to** next to
each finding.

Inputs come in two versions, the label above the field and the label inside it (floating). Untick **Floating label
versions of the inputs** if you only want the first.

### Updating later

Press **Regenerate** on a component and it changes in place, so every instance in your file and in files that use your
library keeps its link. When an update to the plugin changes how a component is built, the Components step lists what
would come out differently, and **Update these** updates them all. If an update would break instances elsewhere (a
removed variant, for example), the plugin asks before it changes anything.

## 5. Documentation for each component

**Generate all documentation**, at the bottom of the Components step, draws a board next to every component: when to
use it and what to use instead, its anatomy, its states and sizes, how to write for it, accessibility, and its specs
(sizes, spacing and colour tokens, read from the file). Boards already on the canvas are kept, so you can run it again
after adding components.

## 6. Example screens

Step **Screens** draws example screens built only from your system: sign in, home, a dashboard, a calendar, an
inbox, a booking flow, a landing page, an article and an about page, each at desktop, tablet and mobile sizes. Pick
which ones you want, choose a **Context** for the example content (a craft studio, an airline, a bank, a shop or a
clinic), and press **Draw preview screens**. They're a quick way to see the whole system working, and a starting
point for your own screens.

## 7. Publish your library

When you're happy, publish the file as a library from Figma's **Assets** panel. In other files, enable the library and
designers get every component, variable and style, with all brands and both modes.

AI agents can design with it too: **Export › Download AI guide** gives them a single file with your system's rules,
tokens and components, so screens they build stay on the system.

## 8. Hand over to code

**Export › Export code package** downloads a zip with everything your file holds: CSS variables, design tokens in the
standard format (DTCG), a stylesheet for every component, and a changelog of what changed since the last export. After a
few edits, **Export changes** sends only the components you touched.

The **Fundational starter**, an open-source repository, turns that zip into a coded component library in React, Vue or
plain HTML, with a Storybook to browse it:

```bash
npm install
npm run add-project -- ~/Downloads/your-file-tokens-v1.zip
npm run storybook
```

Change something in Figma, export again, add it again, and the code follows. The starter ships with a demo system,
Saltmarsh, so you can try it before exporting your own.

## Moving to another file

**More › Export settings** saves every choice you made (brands, colours, fonts, roundness, layout) to a small file.
**Import settings** in a new Figma file brings them all back, ready for Generate foundations.

## If something goes wrong

- **The plugin stopped part way** (the window was closed, or the computer slept): run the same step again. It picks up
  what's missing.
- **The foundations look out of date:** under Generate foundations, **Rebuild everything** rebuilds all of it.
- **Something looks off on the canvas:** Components step, **Check this file** and **Check the layout** list problems
  with a link to each. They never change the file.
- **A Figma error appears:** note what you were doing and open an issue on the starter's repository.

## Licence

Fundational is free and open source under the MIT licence. Icons are from Lucide and Tabler, flags from flag-icons,
example photos from Unsplash; see THIRD_PARTY_NOTICES.md.
