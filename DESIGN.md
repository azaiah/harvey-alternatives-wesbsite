# Design system: Harvey Alternatives

Recorded from the built site on 2026-12-10. Tokens live in `src/styles/global.css`.

## Direction

Executive and editorial, with Cory as the face. Navy fields own whole sections; brass is reserved for the primary action, thin rules, the seal and the slogan. The page says what Cory does in plain words and shows the real rule with its source. It refuses the category default of stock handshakes, scales and gavels.

## Colour

| Role | Token | Value |
|---|---|---|
| Deepest ground, footer | `--navy-950` | `#050f20` |
| Header, hero, dark sections | `--navy-900` | `#081931` |
| Dark band, ink | `--navy-800` / `--ink` | `#0b1f3a` |
| Checker band | `--navy-700` | `#12305a` |
| Links, focus, active state | `--royal` | `#1c4fc4` |
| Links on dark | `--royal-bright` | `#8fb0ff` |
| Primary button, rules, seal | `--brass` | `#d1a954` |
| Brass as text on light | `--brass-ink` | `#765715` |
| Reading ground | `--paper` | `#f3f5f9` |
| Secondary text on light / dark | `--ink-soft` / `--on-dark-soft` | `#40526f` / `#b9c7e0` |

Secondary text is tinted from navy, never neutral grey. All text pairs measure 7:1 or better.

## Type

- Headings, body and UI: **Geist** (variable, @fontsource), headings weight 600 with tight tracking (-0.035 to -0.04em). Body 18 px minimum, 1.6 line height.
- Accent: **Instrument Serif italic** in brass for one key phrase per heading (`<em>`), the slogan and pull quotes. Never a whole heading.
- Buttons: pill shape; main action is a brass gradient with a navy arrow chip that turns 45° on hover; secondary is glass (blurred, thin white border).
- Supporting imagery: custom 3D renders made in Kie AI (navy and brushed brass, no people), in `src/assets/kie/`. Cory's own photos appear on two pages only: the home hero and Meet Cory. Tabular numerals on dates, fees and phone numbers (`.num`).
- Scale: `--step--1` 16 px to `--step-4` up to 80 px. Body measure capped at 68ch.

## Layout

- One `.wrap` (75rem) with equal gutters; sections alternate white, paper and navy.
- Split sections are two columns that stack text-first under 860 to 900 px.
- No eyebrow labels above headings. No nested cards.

## Logo

HA shield: a geometric sans HA monogram (white on dark, navy on light; the A's left leg grows out of the H's right stem) inside a thin brass shield outline. Name in Geist beside it; tagline in letter-spaced brass caps, hidden under 400 px. Never add scales, a roof or stars.

## Components

- **Buttons** (`.btn`): 56 px tall, 6 px radius. Brass is the one primary; `--ghost` on dark, `--line` on light, `--royal` for secondary form submits. Labels are fixed: "Book Cory", "Call Now", "Check My Due Date".
- **Disclaimer** (`<Disclaimer />`): the only place the restricted words appear. Footer, every service page, booking and contact forms.
- **Ticks** (`<Ticks />`): checklist with drawn ticks; `no` variant for what Cory does not do.
- **Checker**, **Seal**, **PaperStack**, **CtaBand**, **PageHero**: see `src/components/`.
- **Sticky action bar**: "Call Now" and "Book Cory" under 760 px.
- Scrollbar: brass thumb on navy track. Selection: brass on navy.

## Motion

Curves: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.

| Piece | Trigger | Detail |
|---|---|---|
| Hero entrance | load, once | opacity and 14 px rise, 70 ms stagger |
| Papers settle | scroll-linked (`animation-timeline: view()`), in-view fallback | five sheets from scattered to squared |
| Checklist ticks | in view, once | stroke draw 420 ms, 110 ms stagger |
| Calendar flip | checker result | first result 420 ms ease-out; month change 300 ms ease-in-out page turn |
| Seal stamp | in view, once | scale 1.22 to 1 in 260 ms, ink ring 700 ms |
| Hover and press | pointer only | 2 px lift, 0.97 press, underline draw 220 ms |

Transform and opacity only. Reduced motion keeps short fades and drops movement; every piece rests in its finished state.
