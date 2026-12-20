# Implemented Tokens

This document tracks tokens implemented through rebrand delivery tasks.
Keep each token on one line with its name, description, and values, grouped
under logical sections.

## Implementation

Tokens are defined in `_sass/rebrand/_tokens.scss` and exported through
`assets/css/rebrand.scss`. Light values are the default. Dark values apply
when the root element has `data-appearance="dark"`, matching the prototype
convention. The page canvas component consumes these tokens. The default layout loads the rebrand stylesheet. Appearance switching
is pending delivery.

## Colors

- `--rebrand-color-page` — Flat page background. Light `#eceff4`, dark `#2e3440`.
- `--rebrand-color-accent` — Brand accent for the theme top border. Light `#5e81ac`, dark `#88c0d0`.

## Borders

- `--rebrand-border-top-width` — Theme top-border thickness of `4px` in both appearances.

## Footer delivery tokens

These tokens follow the current footer prototype. Component consumption, font loading,
responsive rules, and reduced-motion behavior remain pending delivery. Column ratios,
breakpoints, and derived alignment offsets belong to component rules.

### Colors

- `--rebrand-color-surface` — Closing-panel surface. Light `#e5e9f0`, dark `#3b4252`.
- `--rebrand-color-text` — Primary text and hover text. Light `#2e3440`, dark `#eceff4`.
- `--rebrand-color-text-secondary` — Tagline text. Light `#434c5e`, dark `#d8dee9`.
- `--rebrand-color-text-muted` — Links, placeholder, and disabled text. Light `#4c566a`, dark `#d8dee9`.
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
- `--rebrand-size-link-compact` — Desktop fine-pointer Explore row height. `32px`.
- `--rebrand-size-icon` — Interface icon size. `24px`.

### Motion

- `--rebrand-duration-control` — Control background transition duration. `120ms`.
- `--rebrand-duration-icon` — Social icon lift duration. `180ms`.
- `--rebrand-easing-standard` — Control and icon motion easing. `ease-out`.
- `--rebrand-icon-lift` — Social icon vertical lift. `-2px`.
