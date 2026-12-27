---
trigger: model_decision
description: "Apply to rebrand styling and HTML integration tasks, including shared files outside the rebrand directories."
---

# Rebrand stylesheets

Applies to rebrand styling tasks.

Use a separate rebrand stylesheet entry point, with token and component files
underneath it. Add styles for each delivery task to these files.

For each slice, identify the legacy rules it replaces and establish which
stylesheet owns the affected styling. Retire legacy rules incrementally as
their responsibilities move to the rebrand files. Keep overlapping selectors
and cascade dependencies limited during the transition.

At the end of the rebrand, templates load only the rebrand stylesheet entry
point, and the legacy stylesheets are retired. The background and theme
top-border task will establish the initial rebrand stylesheet structure.

## Source locations

- `_sass/rebrand/` holds token and component Sass files.
- `assets/css/rebrand.scss` is the Jekyll stylesheet entry point.
- `_includes/rebrand/` holds shared HTML fragments.
- `_layouts/rebrand/` holds layouts, referenced with names such as `rebrand/default`.
- `assets/js/src/rebrand/` holds rebrand JavaScript.
- `docs/rebrand/` holds the delivery plan and implementation documentation.

Create directories and files as delivery tasks need them. Rebrand integration
may also require changes to existing shared layouts, includes, or configuration.

## Dependency boundary

Create rebrand implementation in new files under the rebrand source locations
where possible. Reuse tokens and components within the rebrand implementation.

Dependencies flow from legacy code to rebrand code. Existing code may import
rebrand styles, include rebrand fragments, or use rebrand layouts. Rebrand code
must remain independent of legacy implementation and must not import legacy
styles, include legacy fragments, or inherit legacy layouts.

Changes to shared integration files may connect existing code to rebrand code
while preserving this dependency direction.

## Current integration

`assets/css/rebrand.scss` loads rebrand tokens, fonts, page canvas, shared
container, buttons, personal section, and footer styles. `_layouts/default.html`
loads the generated stylesheet after legacy styles and applies the page canvas
to the body. The page canvas owns the background and top border.

The home layout replaces the closing photo/bio include with
`_includes/rebrand/personal.html`. Personal and footer markup share
`rebrand-container` for width and responsive gutters. The default layout passes
an explicit home variant to the footer for its homepage gap.

`_sass/rebrand/_personal.scss` owns albums, cover placeholders, shared dialog,
chess boards, result panels, and their scoped typography/states. Supplied covers
retain their proportions; authors trim images before adding them. The shared
`rebrand-button--utility` variant supplies transparent borders for Close and
move buttons while retaining common sizing and interaction states.

`assets/js/src/index.js` initializes rebrand modules under
`assets/js/src/rebrand/`. Album and chess adapters share the personal dialog
controller. Chess transport/cache and replay transformations stay separate from
board/DOM effects. Board instances and observers have explicit disposal, and
progressive enhancement leaves static albums and a chess message without JS.
Rebrand modules do not import legacy implementation.

Light appearance is the default. Dark token values apply when the root element
has `data-appearance="dark"`.

## Component boundaries

Keep styles for one cohesive responsibility in a single component, file, and
class. Split components when independent structure, behavior, or demonstrated
reuse justifies the boundary. An individual CSS property alone does not justify
a separate component.

For example, the page canvas owns both the page background and theme top border.
Keep distinct design values as separate tokens within the shared token file.

- Extend shared components with deliberate variants; keep layout, sizing, and interaction states under one owner.
- Pass include inputs and layout variants explicitly instead of depending on caller variables or unrelated component presence.
- Prefer pure domain transformations composed with DOM, network, and storage effects. Give observers, boards, and event initialization explicit lifecycle ownership.
- Group base styles and states together, followed by responsive and reduced-motion overrides. Preserve cascade behavior when consolidating.
