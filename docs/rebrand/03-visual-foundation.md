# Visual Foundation

## Approval and Direction

These values are the approved starting point for the Warm Editorial direction,
including restrained code coloring. Their combined presentation remains subject
to review against the
[experience brief](01-experience-brief.md) and
[brand direction](02-brand-direction.md).

The foundation uses balanced reading density, mostly flat surfaces, restrained
accents, subtle motion, and a fixed palette with explicit color-role mappings.

The experience brief takes priority, followed by the brand direction. Treat
typography and palette choices as provisional where representative screens
show that they weaken those earlier decisions. Record the reason and review
any proposed token changes before implementation.

## Home Refinement — Proposed, Pending Review

The user rejected the initial font sizes and composition on 19 December 2026.
The original specification below records the earlier baseline. This proposal
reopens Home presentation tokens without changing article typography yet.

### Primary Color and Supporting Roles

Propose `#5e81ac` as the primary brand blue, with `#88c0d0` as its dark-appearance
interface counterpart. The earlier palette defined these as accents but did
not establish a visible primary identity. Use blue consistently in the site
signature, featured-work edge, current navigation, and link emphasis. Evaluate
these together for recognition.

Keep `#2e3440` and `#eceff4` as structural ink and paper. Supporting surfaces
create grouping. Yellow, orange, and green remain occasional illustration
highlights, with no competing interface role.

The primary blue is unsuitable for normal-sized text on the light background.
Keep readable text in the approved ink colors. Primary actions follow the shared outlined button direction below. Preserve the existing contrast requirements.

### Typography by Role

Propose Newsreader for the Home introduction only, with Inter for section
headings, content titles, navigation, summaries, and metadata. This narrows the
serif's role so every title does not compete through the same display style.
Typeface selection remains in review alongside the size changes.

| Home role | Desktop | Below 48rem | Weight | Line height |
|---|---|---|---|---|
| Introduction H1 | 52px | 36px | 500 | 1.1 |
| Section H2 | 28px | 24px | 600 | 1.25 |
| Featured-work title H3 | 32px | 26px | 600 | 1.2 |
| Supporting content title H3 | 22px | 20px | 600 | 1.3 |
| Introduction and summary | 18px | 18px | 400 | 1.65 |
| Navigation and links | 16px | 16px | 400, 600 | 1.5 |
| Metadata and captions | 14px | 14px | 400 | 1.5 |

Semantic heading levels follow document structure. Visual prominence also
reflects editorial importance. Avoid reducing useful information to tiny
uppercase labels. Keep emphasis within a headline selective.

### Surfaces, Highlight, and Depth

Reopen the flat-only restriction. Propose a single subtle shadow for featured
work, `0 4px 16px rgb(46 52 64 / 10%)` in light appearance and
`0 4px 16px rgb(0 0 0 / 16%)` in dark appearance. Keep supporting entries flat.
Use a supporting surface to group related work and a blue edge to identify
priority. Depth must reinforce the same hierarchy as typography and spacing.

These are proposals for the next Home experiment. They supersede baseline
Home treatments only after review. Evaluate light and dark appearances,
responsive behavior, and accessibility before approval.

## Typography

Load Manrope, Inter, and Fira Code through the Google Fonts service with
`display=swap`. The root font size is `16px`.

| Role | Font | Size | Weight | Line height |
|---|---|---|---|---|
| Article body | Inter | `1.125rem` / 18px | 400 | 1.65 |
| Interface text | Inter | `1rem` / 16px | 400, 600 | 1.5 |
| Metadata | Inter | `0.875rem` / 14px | 400 | 1.5 |
| H1 | Manrope | `3rem` / 48px | 600 | 1.15 |
| H2 | Manrope | `2.25rem` / 36px | 600 | 1.25 |
| H3 | Manrope | `1.75rem` / 28px | 600 | 1.3 |
| H4 | Manrope | `1.375rem` / 22px | 600 | 1.4 |
| H5 | Manrope | `1.125rem` / 18px | 600 | 1.5 |
| H6 | Manrope | `1.125rem` / 18px | 700 | 1.5 |
| Code blocks | Fira Code | `0.9375rem` / 15px | 400 | 1.65 |
| Inline code | Fira Code | `0.9em` | 400 | Inherit |

Below `48rem`, H1 becomes `2.25rem`, H2 becomes `1.875rem`, and H3 becomes
`1.5rem`. Their weights and line heights remain as listed above.

- Article width is capped at `70ch`, measured using Inter, with a reading target
  of roughly 65–75 characters per line on desktop.
- Body letter spacing is `normal`.
- Heading letter spacing is `-0.02em`.

## Fixed Color Roles

Use the exact palette values below for each role and appearance.

The blue-gray palette provides a cool base. Evaluate its interaction with
typography, spacing, author voice, and purposeful imagery for the warmth
required by the brand direction. If the combined presentation feels impersonal,
revisit the relevant foundation choices during screen review.

| Color role | Light | Dark |
|---|---|---|
| Page background | `#eceff4` | `#2e3440` |
| Supporting surface / code background | `#e5e9f0` | `#3b4252` |
| Main text, headings, article links | `#2e3440` | `#eceff4` |
| Secondary article text / comments | `#434c5e` | `#d8dee9` |
| Interface metadata | `#4c566a` | `#d8dee9` |
| Accent / focus outline | `#5e81ac` | `#88c0d0` |
| Decorative divider | `#d8dee9` | `#4c566a` |
| Required control boundary | `#4c566a` | `#d8dee9` |
| Text selection background | `#434c5e` | `#d8dee9` |
| Selected text | `#eceff4` | `#2e3440` |

### Contrast Requirements

- Article text, including links, secondary article text, and code, must meet
  a contrast ratio of at least 7:1 against its background.
- Elsewhere, meet WCAG AA contrast requirements, including at least 4.5:1 for
  normal text, 3:1 for large text, and 3:1 for required visual cues against
  adjacent colors.
- Use explicit qualifying combinations from the fixed palette.

Calculated contrast for the approved article text colors across the page and
supporting backgrounds ranges from approximately 7.09:1 to 10.84:1. Interface
metadata exceeds 4.5:1, and focus colors exceed 3:1 against both backgrounds.
These calculations describe the specified color pairs. Rendered components
will need accessibility review during implementation.

### Accent Use and Code Coloring

Reserve accents for links, focus indicators, active navigation, and meaningful
status indicators. Headings and article text use the main text color.

In light mode, the accent color has insufficient contrast for normal text on
the approved backgrounds. Use it for link underlines, focus outlines, and
active markers, while retaining the main text color for article link text.

Code blocks follow the selected appearance. Use the main text color for code
and the secondary article text color for comments, with bold keywords. This
restrained coloring preserves the 7:1 article-text requirement in both modes.

## Spacing and Surfaces

| Token | Value |
|---|---|
| Spacing scale | `0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4rem` / 4, 8, 12, 16, 24, 32, 48, 64px |
| Paragraph spacing | `1.5rem` |
| Section-heading spacing | `3rem` before, `1rem` after |
| Code-block padding | `1.25rem`, reduced to `1rem` below `48rem` |
| Page gutter | `1.5rem`, reduced to `1rem` below `48rem` |
| Border width | `1px` |
| Control / code-block radius | `4px` |
| Shadow | `none` |
| Minimum control height | `44px` |

## Interactive States and Motion

| Token | Value |
|---|---|
| Article link underline | Always visible, `1px`, offset `0.2em` |
| Link hover | Underline increases to `2px` |
| Keyboard focus | `2px solid` accent outline, `3px` offset |
| Active navigation | Main text, weight 600, `2px` accent marker |
| Subtle motion | Underline-offset transition, `120ms ease-out` |
| Reduced motion | Transitions disabled |
| Theme switching | Immediate color change |

## Appearance Behavior

- Light mode is the default.
- Users can switch between light and dark modes.
- Remember an explicit selection across visits and apply it before first paint.
- A saved explicit choice takes precedence on subsequent visits.
- If storage is unavailable, the switch works for the current page.

## Handoff to the Content System

Use these tokens to define the hierarchy and states of navigation, reading
content, cards, metadata, code, tables, notices, and links in step 4.

Article typography and reading width apply to reading content. Define the
homepage and navigation hierarchy around the brief's professional story,
supporting work, and audience tasks. Give selected projects and achievements
enough prominence to communicate engineering judgment and growth.

## Foundation Review in Representative Screens

In step 5, review the foundation as a combined presentation on home, article,
and archive or tag screens using real content, at desktop and mobile widths,
in both light and dark appearances.

- Check that the professional introduction, selected work, and writing have
  clear relative importance and relevant next destinations. Use the brief's
  first-minute checks to assess comprehension and discovery.
- Assess whether typography, surfaces, spacing, and imagery together express
  the observable Warm Editorial qualities. Record which visible choices
  support warmth, personality, and technical credibility.
- Review long titles, dense technical passages, code, and metadata for readable
  hierarchy and comfortable density. Include font-loading and fallback states
  when implementation begins.
- Review contrast, keyboard focus, link recognition, and overflow in the
  rendered components. Preserve the accessibility targets when revising tokens.

Record each concern against the audience task or brand quality it affects,
the proposed adjustment, and the approval outcome. Resolve concerns before
implementing the affected foundation or component. Screen approval should
establish that the combined system serves the brief and brand direction.

## Current Home Review

The latest authorized Home experiment is recorded in the
[current handoff](05-responsive-prototypes.md#current-home-handoff). It retains
Warm Editorial, the serif introduction, architectural artwork, and readable
sans-serif supporting copy. Three selected articles use a wide lead and two
smaller entries. Work and footer follow the active appearance. Light remains
the default, with a saved explicit choice applied before paint. Presentation
and homepage approval remain pending user review.

## Shared Button Direction — 20 December 2026

The user requested a common direction based on the preferred outlined footer
button. Use the existing fixed palette and restrained Warm Editorial treatment
across all actions. The prototype implements this direction for review.

| Variant | Treatment | Use |
|---|---|---|
| Primary | Transparent surface, 1px control boundary, main text, weight 600 | Hero action and newsletter Subscribe |
| Secondary | Same outlined geometry, main text, weight 400 | Copy code, expand diagram, viewer actions |
| Utility | Transparent surface and border, main text, weight 400 | Search, clear, close, appearance |

All variants use inherited interface typography, 4px corners, 44px minimum
width and height, 10px vertical and 12px horizontal padding, and an 8px
icon-to-label gap. Icon-only controls can use zero padding while retaining
a 44px target. Links styled as actions keep native anchor semantics.

- Hover uses the supporting surface on the page, or page color within a
  supporting surface. Action labels have no underline.
- Pressed actions use the decorative-divider surface, retaining main text.
- Keyboard focus uses a 2px accent outline with a 1px offset. This overrides
  the general 3px focus offset for buttons.
- Disabled buttons retain readable muted text and use a solid control boundary,
  a not-allowed cursor, and no hover or pressed treatment. Use native disabled
  semantics and explain unavailable actions when needed. Utility borders remain
  transparent unless disabled.
- Background transitions use 120ms ease-out and are disabled for reduced motion.

This direction supersedes the earlier hero's thick accent edge and filled
primary-action proposal. Primary emphasis comes from placement and weight.
Shared prototype styles live in `prototypes/style.css` under `.button` and its
three variants. Production Sass components and tokens remain pending delivery.
Rendered light/dark, interaction, and contrast review remain pending.

## Shared Icon Direction — Ionicons

Use copied Ionicons SVGs throughout the theme's proposed interface. Outline
variants support the smooth typography and restrained Warm Editorial direction.
Use the supplied LinkedIn, GitHub, and RSS logo shapes for social destinations.
The source viewBox remains 512 × 512 with a 24px display box. Preserve source
paths and strokes, mapping black strokes to currentColor. Use the same icon
size, alignment, inherited colors, and control spacing across contexts.

Icons beside text are decorative. Icon-only controls require accessible names
and retain the shared 44px minimum control target. The footer social icons
retain muted-to-main text emphasis and a brief 180ms ease-out hover lift.
Reduced-motion preferences disable that lift. Other icons remain static.

Prototype source assets and the MIT notice live in
`prototypes/assets/ionicons/`; `.theme-icon` owns common rendering geometry.
This supersedes the earlier pixel icon direction. Production integration and
post-change rendered review remain pending.

### Appearance icon states

The switcher shows `moon-outline` in light appearance and `sunny-outline` in
dark appearance, indicating the destination. CSS follows the root appearance
attribute so saved appearance and subsequent toggles select the matching icon.
The stable “Dark appearance” toggle name and aria-pressed state identify the
current setting, while the tooltip names the destination action. Both SVGs
are decorative. The sun SVG shares the bundled Ionicons MIT license.

### Prototype SVG source ownership

Each icon has one standalone SVG under `prototypes/assets/ionicons/`, with an
`icon` fragment ID. Prototype markup uses SVG `use` references to those files,
retaining the common display box, currentColor, and accessible control names.
Icon geometry is maintained only in the source file. The reading-flow artwork
is separately owned by `prototypes/assets/reading-flow.svg`. Its viewer reuses
that source, and download resolves the source into a standalone SVG with the
active appearance colors. Serve the prototypes over HTTP for external SVG
references and diagram-source fetching. Production Jekyll integration remains
a separate delivery task.
