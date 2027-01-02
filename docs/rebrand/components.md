# Implemented Components

## Page shell

- `rebrand-page-canvas` — Applies the flat page background and full-width solid top border using the rebrand page-color, accent-color, and border-width tokens, implemented in `_sass/rebrand/_page-canvas.scss`.

## Footer

- `rebrand-footer` — Responsive footer container, identity column, and front-matter-driven Explore navigation, implemented in `_includes/rebrand/footer.html`, `_includes/rebrand/footer-identity.html`, `_includes/rebrand/footer-explore.html`, `_includes/rebrand/footer-explore-links.html`, and `_sass/rebrand/_footer.scss`.

- `rebrand-footer-custom` — Custom include or Mailchimp newsletter column, implemented in `_includes/rebrand/footer-custom.html` and `_includes/rebrand/footer-mailchimp.html`.

## Controls

- `rebrand-button` — Outlined button with primary emphasis, transparent-border utility variant, and persistent current-step styling, implemented in `_sass/rebrand/_button.scss`.

- `rebrand-button--on-surface` — Non-shrinking button with a page-colored hover background, implemented in `_sass/rebrand/_button.scss` and used by `_includes/rebrand/footer-mailchimp.html`.

- `rebrand-button--square` — Square control with a solid background and pointer input over a non-interactive layer, implemented in `_sass/rebrand/_button.scss` and used by `_includes/rebrand/personal.html`.

- `rebrand-button--compact` — Narrow button with wrapping labels, implemented in `_sass/rebrand/_button.scss` and used by `assets/js/src/rebrand/chess-replay.js`.

- `rebrand-link` — Shared inline link with a rounded highlight and keyboard focus outline, implemented in `_sass/rebrand/_link.scss` and used by `assets/js/src/rebrand/chess-replay.js`.

- `rebrand-link--navigation` — Wrapping navigation link with responsive target height and a text color transition, implemented in `_sass/rebrand/_link.scss` and used by `_includes/rebrand/footer-explore-links.html`.

- `rebrand-link--icon` — Icon link with a centered glyph and accent color transition, implemented in `_sass/rebrand/_link.scss` and used by `_includes/rebrand/footer-identity.html`.

## Personal section

- `rebrand-personal` — Reading/Playing classification, ordering, static previews, empty states, cover placeholders, responsive dialogs, and progressive album interaction, implemented in `_includes/rebrand/personal.html`, `_includes/rebrand/personal-album.html`, `_includes/rebrand/personal-cover.html`, and `_includes/rebrand/personal-entry.html`, `_sass/rebrand/_personal.scss`, `assets/js/src/rebrand/personal.js`, and `assets/js/src/rebrand/personal-dialog.js`.

- `rebrand-personal-chess` — Optional Chess.com latest completed standard-game preview, loading/empty/retry states, and shared-dialog replay with player-side orientation and move navigation, implemented in `_includes/rebrand/personal-chess.html` and `assets/js/src/rebrand/chess*.js`; board/piece styling in `_sass/rebrand/_personal.scss`, attributed piece sprite in `assets/images/chess/`.

## Shared layout

- `rebrand-container` — Border-box 1280px shared container with 48px/32px/16px responsive gutters, implemented in `_sass/rebrand/_container.scss` and used by footer and personal-section markup.
