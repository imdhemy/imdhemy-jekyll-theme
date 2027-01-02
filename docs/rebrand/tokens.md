# Implemented Tokens

This document tracks tokens implemented through rebrand delivery tasks.
Keep each token on one line with its name, description, and values, grouped
under logical sections.

## Source

Tokens are defined in `_sass/rebrand/_tokens.scss` and exported through
`assets/css/rebrand.scss`.

## Colors

- `--rebrand-color-page` — Flat page background. Light `#eceff4`, dark `#2e3440`.
- `--rebrand-color-accent` — Brand accent for the theme top border. Light `#5e81ac`, dark `#88c0d0`.

## Borders

- `--rebrand-border-top-width` — Theme top-border thickness of `4px` in both appearances.

## Footer delivery tokens

### Colors

- `--rebrand-color-surface` — Closing-panel surface. Light `#e5e9f0`, dark `#3b4252`.
- `--rebrand-color-text` — Primary text and hover text. Light `#2e3440`, dark `#eceff4`.
- `--rebrand-color-text-secondary` — Tagline text. Light `#434c5e`, dark `#d8dee9`.
- `--rebrand-color-text-muted` — Secondary details, placeholder, and disabled text. Light `#4c566a`, dark `#d8dee9`.
- `--rebrand-color-border-control` — Solid control boundary. Light `#4c566a`, dark `#d8dee9`.
- `--rebrand-color-surface-pressed` — Pressed control background. Light `#d8dee9`, dark `#4c566a`.

### Typography

- `--rebrand-font-interface` — Interface font family. `Inter, system-ui, sans-serif`.
- `--rebrand-font-size-interface` — Interface and tagline size. `1rem`.
- `--rebrand-font-size-small` — Supporting note size. `.875rem`.
- `--rebrand-font-size-wordmark` — Wordmark size. `1.5rem`.
- `--rebrand-font-weight-regular` — Regular interface weight. `400`.
- `--rebrand-font-weight-semibold` — Headings, wordmark, and primary button weight. `600`.
- `--rebrand-line-height-interface` — Interface line height. `1.5`.
- `--rebrand-line-height-tagline` — Tagline line height. `1.65`.
- `--rebrand-tracking-wordmark` — Wordmark letter spacing. `-.05em`.

### Spacing

- `--rebrand-space-1` — Shared spacing step 1. `.25rem`.
- `--rebrand-space-2` — Shared spacing step 2. `.5rem`.
- `--rebrand-space-3` — Shared spacing step 3. `.75rem`.
- `--rebrand-space-4` — Shared spacing step 4. `1rem`.
- `--rebrand-space-5` — Shared spacing step 5. `1.5rem`.
- `--rebrand-space-6` — Shared spacing step 6. `2rem`.
- `--rebrand-space-7` — Shared spacing step 7. `3rem`.
- `--rebrand-space-8` — Shared spacing step 8. `4rem`.

### Controls and icons

- `--rebrand-border-control-width` — Control boundary width. `1px`.
- `--rebrand-radius-control` — Control corner radius. `4px`.
- `--rebrand-focus-width` — Focus outline width. `2px`.
- `--rebrand-focus-offset` — Link and button outline offset. `1px`.
- `--rebrand-size-target` — Standard minimum interaction size. `44px`.
- `--rebrand-size-link-compact` — Desktop fine-pointer navigation link minimum height. `32px`.
- `--rebrand-size-icon` — Interface and link icon size, also used to align footer social links. `24px`.

### Motion

- `--rebrand-duration-control` — Control background transition duration. `120ms`.
- `--rebrand-duration-icon` — Album preview cover transition duration. `180ms`.
- `--rebrand-easing-standard` — Control and album preview motion easing. `ease-out`.

## Personal section delivery tokens

- `--rebrand-color-divider` — Subtle section and dialog boundaries. Light `#d8dee9`, dark `#4c566a`.
- `--rebrand-shadow-cover` — Cover depth. Light `0 4px 16px rgb(46 52 64 / 10%)`, dark `0 4px 16px rgb(0 0 0 / 16%)`.
- `--rebrand-color-backdrop` — Dialog backdrop in both appearances. `rgb(20 25 35 / 65%)`.
- `--rebrand-radius-dialog` — Dialog corners. `8px`.
- `--rebrand-space-9` — Desktop personal-section separation. `6rem`.
- `--rebrand-font-editorial` — Entry title family. `Newsreader, Georgia, serif`; Newsreader weight 500 loaded by `_sass/rebrand/_fonts.scss`.
- `--rebrand-font-size-section` — Section/dialog heading size. `1.75rem`.
- `--rebrand-font-size-album` — Album heading size. `1.375rem`.
- `--rebrand-font-size-entry` — Responsive entry title size. `clamp(1.75rem, 2.5vw, 2rem)`.
- `--rebrand-font-weight-medium` — Editorial heading weight. `500`.
- `--rebrand-tracking-heading` — Heading tracking. `-.02em`.
- `--rebrand-line-height-heading` — Editorial heading line height. `1.2`.

Personal styles consume these tokens from `_sass/rebrand/_personal.scss` through
`assets/css/rebrand.scss`. Cover sizing contains each supplied image without
cropping; users trim covers before adding them. Missing covers use a neutral
surface and entry title.

## Shared links

- `--rebrand-color-link` — Inline link text. Light `#4b6a91`, dark `var(--rebrand-color-accent)` (`#88c0d0`).
- `--rebrand-color-link-highlight` — Hover, focus and active background. Light `rgb(236 239 244 / 45%)`, dark `rgb(76 86 106 / 30%)`.
- `--rebrand-color-link-navigation` — Navigation link text. Light `#5c6881`, dark `#abb9cf`. Hover, focus and active states use `--rebrand-color-text`.
- `--rebrand-color-link-icon` — Icon link color. Light `#6d7a96`, dark `#ccd4e1`. Hover, focus and active states use `--rebrand-color-accent`.
- `--rebrand-radius-link` — Inline highlight corner radius. `0.25em`.
- `--rebrand-duration-link` — Link transition duration. `200ms`. Reduced motion disables the transition.
- `--rebrand-easing-link` — Link transition easing. `ease-in-out`.

## Shared container

- `--rebrand-size-container` — Border-box maximum width shared by footer and personal section. `1280px`; responsive inline gutters reuse spacing steps 7, 6, and 4.
