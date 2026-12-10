---
title: Design tokens
description: The console's colours in light and dark, type sizes, the space scale, corners, lines, motion, layers and the sizes of controls and rows.
order: 1
icon: tune
---

Every value a component uses is a token in `web-ui/kit/src/lib/styles/tokens.css`.
Use the token, not the value, so a theme, a custom palette or the
accessibility panel reaches every component.

## Colours

The colours come from the active palette: the built-in light or dark one in
`config/theme-palettes.json`, or an admin's custom colours. The tokens give
them plain names.

| Token | Palette key | Light | Dark | Use |
|---|---|---|---|---|
| `--bg` | `bg_primary` | `#ffffff` | `#141616` | The page |
| `--bg-subtle` | `bg_secondary` | `#f3f4f4` | `#1b1e1e` | Quiet areas |
| `--hover` | `bg_tertiary` | `#e8ebeb` | `#262a2a` | A row under the pointer |
| `--bg-float` | `bg_elevated` | `#ffffff` | `#1f2323` | Menus, dialogs, sheets |
| `--text` | `text_primary` | `#1b1e1f` | `#e4e7e7` | Text |
| `--text-muted` | `text_secondary` | `#566064` | `#a3abad` | Hints, secondary text |
| `--border` | `border_primary` | `#7e888b` | `#6a7474` | Outlines of fields and controls, 3:1 on every surface |
| `--rule` | `border_secondary` | `#dde1e2` | `#2c3131` | Lines between rows and sections |
| `--accent` | `accent_blue` | `#1b62cf` | `#58a6ff` | Primary buttons, links, focus |
| `--success` | `accent_green` | `#1c7a3b` | `#72c98c` | Done, online |
| `--danger` | `accent_red` | `#b3261e` | `#ff8f80` | Errors, destructive actions |
| `--warning` | `accent_yellow` | `#875b00` | `#e3b85a` | Needs attention |
| `--info` | `accent_purple` | `#4a5a62` | `#a9bcc4` | Neutral information |

The accent is the logo blue. In light mode it is a step darker than the logo's
`#1f6feb`, because `#1f6feb` reaches only 4.2:1 as text on `--bg-subtle`.
Lime is a logo colour only, never a state. `--accent-tint` is the accent at
15 % over the background, with `--text` on it. Tags and initials sit on
`--tag-bg`, the text colour at 9 %.

The logo has fixed colours, `--logo-square`, `--logo-circle` and
`--logo-overlap`, which never come from a custom accent. Chart series take
`--series-1` to `--series-3` (blue, orange, teal), operating system marks
`--os-windows` and its neighbours, and avatar initials `--avatar-1` to
`--avatar-6`, kept apart from the state colours so an avatar never reads as a
state.

::: preview colours-more

## Type

| Token | Size |
|---|---|
| `--text-xs` | 12 px |
| `--text-sm` | 13 px |
| `--text-base` | 14 px |
| `--text-md` | 16 px |
| `--text-lg` | 20 px |
| `--text-xl` | 24 px, page titles |

The sizes follow `--font-scale`, which the accessibility panel's text size
sets. Line height is `--leading`, 1.45. The font is IBM Plex Sans (`--font`);
IBM Plex Mono (`--mono`) is only for values people copy: IDs, keys,
addresses.

::: preview type

## Space

Space comes in 4 px steps:

| Token | Size |
|---|---|
| `--space-1` | 4 px |
| `--space-2` | 8 px |
| `--space-3` | 12 px |
| `--space-4` | 16 px |
| `--space-5` | 24 px |
| `--space-6` | 32 px |
| `--space-7` | 48 px |

::: preview space

## Corners, lines and motion {#shape-shadow-and-motion}

- `--radius` is 4 px, the one corner for controls, rows, tags, menus, dialogs
  and sheets. Round things such as status dots stay round.
- Nothing casts a shadow. A menu, dialog, sheet or toast has a line around it,
  `--float-line`; dialogs and sheets dim the page behind them. A changed form's
  save bar is a line above it across the page, `--bar-line`.
- Motion is for state changes only: `--motion`, 120 ms, and 0 ms when the
  reader asks for reduced motion.

::: preview shape

## Controls and rows

| Token | Value | What it is |
|---|---|---|
| `--control-h` | 36 px | Buttons, fields, selects, search fields, menu buttons, segmented filters |
| `--control-h-sm` | 30 px | The small size for dense rows: row actions, pagination |
| `--control-pad-x` | 12 px | Side padding of a button |
| `--control-weight` | 500 | The label weight of every button, menu button, segment and tab |
| `--strong` | 500 | Labels, row titles, setting names and table headings |
| `--field-line` | `--border` | The outline of every input, select, text area and search field |
| `--btn-ink` | `--accent` | Text buttons; the primary button is filled with `--btn-primary-bg` |
| `--tab-mark` | ink, 2 px | The line under the open tab and the chosen filter |
| `--icon-btn-size` | 30 px | The square of an icon-only button |
| `--icon-btn-glyph` | 20 px | Its glyph |
| `--check-size` | 16 px | Checkboxes and radios |
| `--row-h` | 44 px | Every row: navigation, lists, facts, tables, menus |
| `--focus-ring` | 2 px | One focus ring, outside the control, 2 px away |

On touch screens (`pointer: coarse`) controls and small controls grow to
44 px, checkboxes to 20 px and rows to 48 px.

::: preview controls

## Layers

From the bottom: sticky table headers (`--layer-sticky`), the top bar
(`--layer-topbar`), menus (`--layer-menu`), dialogs and sheets
(`--layer-dialog`), search (`--layer-search`), toasts (`--layer-toast`), and
the reading guide of the accessibility panel (`--layer-reading`).
