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
