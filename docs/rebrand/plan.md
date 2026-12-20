# Theme Rebrand Plan

## Goal

Recreate and rebrand the theme into a coherent, accessible reading experience
without making design decisions before the audience, purpose, and existing
constraints are understood.

## How We Will Work

This is an outline, not a fixed design specification. We will complete one
step at a time. Each step produces a small artifact that can be reviewed and
shipped independently. We only choose the next step after accepting the
previous deliverable.

The current prototype is not approved. It serves as a base to start delivering
incrementally, with each small slice reviewed and refined as we go.

### Delivery rules

Follow the [delivery workflow](../../.agents/rules/rebrand-delivery.md) and
[stylesheet strategy](../../.agents/rules/rebrand-stylesheets.md).
The [token index](tokens.md) and [component index](components.md) track delivered items.

## Incremental Refinement — 19 December 2026

The user rejected an earlier Home typography and composition. Importance is
unclear, the palette lacks a recognizable primary role, and the page does not
express a coherent, personal visual language or content story.

Step 1 and Warm Editorial remain the basis. Reopen the presentation decisions
in steps 2–4 for a focused refinement. Their revision proposals remain in review. The user authorized the current
Home refinement as a prototype experiment. Earlier approval of individual tokens does
not imply approval of the current composition.

Review the proposed hierarchy, color roles, typography, and identity together.
Then revise Home as one isolated experiment. Compare it with the revised criteria
before extending to other pages. Keep production implementation as a later step.

## Delivery Outline

### 1. Define the product and audience — Complete

**Questions to answer**

- Who is the primary reader, and what do they come here to do?
- Which content deserves the most attention?
- What should a visitor understand, feel, and do after the first minute?
- How will we judge whether the rebrand succeeded?

**Deliverable**

A one-page experience brief with audience, top tasks, content priorities,
desired perception, and measurable success criteria.

**Completed:** [Experience brief](01-experience-brief.md)

### 2. Select a brand direction — Refinement in review

**Questions to answer**

- Which personality best serves the audience: editorial, technical, playful,
  restrained, or another direction?
- Which references express the intended feeling without being copied?
- What should the design deliberately avoid?

**Deliverable**

Two or three named visual directions, each with keywords, reference examples,
and trade-offs. One direction is selected before visual production begins.

**Completed:** [Brand direction](02-brand-direction.md). Warm Editorial is
selected, with room to explore an original character later.

### 3. Establish the visual foundation — Refinement in review

**Questions to answer**

- Which typefaces best support readability and the chosen personality?
- What color system provides hierarchy, contrast, and accessible states?
- How should spacing, borders, radius, elevation, and motion feel?
- Is dark mode required, and what is its behavior?

**Deliverable**

A small design-token specification: typography scale, color roles, spacing,
interactive states, and accessibility contrast targets.

**Completed:** [Visual foundation](03-visual-foundation.md). Approved tokens
cover typography, fixed light and dark color roles, restrained code coloring,
spacing, surfaces, interactive states, and persistent appearance selection.

### 4. Redesign the content system — Refinement in review

**Questions to answer**

- What is the reading hierarchy for posts and supporting information?
- How should navigation, cards, metadata, code, tables, notices, and links
  communicate their purpose?
- Which components are essential, optional, or removable?

**Deliverable**

Component specifications with content hierarchy and states, prioritised by the
order in which they should be implemented.

**Completed:** [Content system](04-content-system.md). Defines page hierarchy,
reading and discovery components, series navigation, search, comments, Mermaid
interaction, component states, and implementation priorities.

### 5. Design representative responsive screens — In review

**Questions to answer**

- Does the system work for the home page, a long post, and an archive or tag
  page?
- Does it remain clear on narrow screens and with long real-world content?

**Deliverable**

Approved desktop and mobile designs for representative pages, including empty,
hover, focus, and overflow states where relevant.

**In review:** [Prototype collection and review log](05-responsive-prototypes.md).
The initial homepage remains provisional. The user authorized extending the
isolated prototype to Journal, topic, series, long and series articles, Projects,
a case study, and About me. All screens remain subject to design review.
Earlier desktop and narrow-width observations apply to Home only. Supporting
page accessibility, responsive, interaction, and audience-task review is pending.

### 6. Implement the foundation

**Deliverable**

A shippable theme slice containing the approved tokens and base typography.
Templates and page structure remain unchanged unless the approved foundation
requires a minimal semantic adjustment.

### 7. Implement components and pages incrementally

**Deliverable**

One independently reviewable and shippable slice at a time: shared shell,
then reading content, then cards and listing pages, followed by optional
enhancements. Each slice includes the pages it affects and a manual review
checklist.

### 8. Polish and release

**Deliverable**

A release checklist covering responsive review, keyboard and screen-reader
behavior, color contrast, performance, supported browsers, documentation, and
upgrade notes.

## Boundaries

- We will not choose colors, fonts, layouts, or a logo before the relevant
  discovery and approval steps.
- We will use real theme content when evaluating the reading experience.
- Every production change should be small enough to review, revert, and ship
  independently.
- Replacing Jekyll, rewriting site content, and creating a new logo are out of
  scope unless explicitly added later.

## Likely Implementation Areas

Expected areas include Sass under `_sass/`, layouts under `_layouts/`, shared
includes under `_includes/`, theme assets, configuration defaults, and user
documentation.

## Validation Approach

When implementation starts, consider `bundle exec jekyll build` for each
production slice, then review representative pages at desktop and mobile
widths with keyboard navigation and contrast checks. Validation is proposed
here, not run as part of this planning change.

## Next Step

Review the revised footer in [Home](prototypes/index.html). Ionicons is the selected icon source. The superseded custom icon specimen was removed.

The footer interview established three columns: linked wordmark, LinkedIn,
GitHub and RSS icons, then the tagline; customizable Explore links; and a
customizable newsletter section. The default newsletter title is “Get the
newsletter”, its paragraph is empty, and input and Subscribe sit side by side.
The identity blends into the page while the other columns share a contrasting
surface, stacked in the same order on mobile. Footer links are muted, stronger
on hover, without underlines, with visible keyboard focus. Remove Back to top.
The shared footer prototype now implements this composition across all ten
content pages, using Ionicons SVGs at 24px with a brief hover
lift and reduced-motion support. Footer approval and visual review remain
pending. The newsletter form is visual-only, with Subscribe disabled and an
explicit unavailable note. No validation commands or browser review were run.
Production delivery should support configurable Mailchimp submission and a
custom HTML replacement for the newsletter column, accounting for Jekyll's
static output.

Review the [prototype collection](05-responsive-prototypes.md) beginning with
`docs/rebrand/prototypes/index.html` and choose the first small delivery slice.
Use the unapproved prototype as a starting point, reviewing and refining each
slice incrementally. Analyse the selected task's token and component needs
using the linked delivery workflow before implementing it.

### Footer density refinement — Pending review

The user approved 48px of page-background space below the footer on desktop
and 32px on mobile. The prototype page wrapper now provides this bottom padding.

The user accepted the identity column and requested tighter Explore spacing
and quieter focus styling. Explore uses 32px minimum rows on desktop with a
fine hover pointer, retaining 44px rows on narrow screens and devices with a
coarse pointer. Additional links extend the list naturally, with wrapping for
long labels. This proposed footer exception to the foundation's blanket 44px
minimum supports compact secondary navigation within Warm Editorial.

Explore focus outlines follow the link text width with a 1px offset. The
newsletter input uses an inset 2px accent outline, replacing the detached
outline while retaining a visible focus indicator. The Home prototype caption
was removed. Rendered focus, contrast and responsive review remain pending.
No validation commands were run for this refinement.

### Footer column balance refinement

The user approved giving Explore more width, visually hiding the accessible
email label to align the form with the first Explore link, and using a quieter
outlined Subscribe button. The prototype retains the identity column's outer
third and divides the closing panel 3:5 between Explore and newsletter. The
label remains associated with the email field. The visual-only Subscribe
button remains disabled. These shared styles apply across the content
prototypes. Post-change visual review remains pending. No validation commands
were run.

### Shared button direction — 20 December 2026

The user's preference for the outlined footer button establishes the common
button direction. The visual foundation now specifies primary, secondary, and
utility variants with shared geometry and interaction states. The prototype
uses these classes across all ten content pages, including the hero, footer,
shell/search, reading tools, and diagram controls. Hero and Subscribe share the
outlined primary variant. Disabled Subscribe uses muted text and a solid
boundary with the existing unavailable note. Bespoke hero accent-edge styling
and duplicate reading-control rules were removed. Final visual approval and
production implementation remain pending. No validation commands were run.

### Footer alignment and disabled buttons

Disabled buttons now retain the shared solid control boundary and muted text.
The Explore link group is offset to align its first text row with the email
field. Every link retains the same row height and equal spacing. The current
column widths are retained. The shared button foundation reflects this approved
refinement. Post-change browser review remains pending. No validation commands
were run.

### Unified Explore group alignment

Explore links now share a single group alignment treatment. The first-link
height exception was removed. All rows retain the established 32px desktop
fine-pointer height or 44px narrow-screen/coarse-pointer height. The group
receives half the difference between that row height and the shared 46px
email-field height as top padding, aligning text centers without changing
individual rows. Column widths and button rules are retained. The 7px or 1px
offset is derived alignment geometry, not an additional spacing token.
Post-change visual review remains pending. No validation commands were run.

### Consistent prototype icons

The remaining interface icons now use bundled Ionicons SVGs at 24px
with currentColor and smooth geometry. This covers search, appearance (moon),
clear search, destination arrows, section arrows, keyboard direction hints,
and diagram pan controls across the content prototypes. Dynamic series links
preserve their SVG arrows when their labels update. Decorative icons are
hidden from assistive technology while control labels and native semantics
remain. The illustrated reading-flow diagram remains content artwork. SVGs
share the existing bundled MIT license. No icon font or package was installed.
Post-change browser review remains pending. No validation commands were run.

### Unified Ionicons direction — 20 December 2026

Ionicons replaces the pixel icon exploration throughout the prototypes at the
user's request. Copied SVGs use outline variants for search, appearance, clear,
directional arrows, and external destinations. LinkedIn, GitHub, and RSS use
the supplied logo shapes. Icons share a 24px display size and currentColor,
with decorative SVGs hidden from assistive technology and control names retained.
The footer's brief hover lift now uses ease-out motion with reduced-motion
support. All selected source SVGs and the MIT license are bundled in
`prototypes/assets/ionicons/`. The superseded Pixelarticons assets were removed.
No icon font, runtime, or package installation is required. Post-change visual
review remains pending. No validation commands were run.

The appearance switcher now uses a moon in light mode and a sun in dark mode,
with a destination-specific tooltip and the existing pressed state. This
applies across all content prototypes. Post-change browser review remains
pending. No validation commands were run.

### Home closing section removed

The user requested removing the repetitive Behind the work section, adding
content only when it provides reader value. Home now leads directly from
writing to the footer. The closing gap uses the established spacing scale,
64px on desktop and 48px below 48rem. These gap values were selected for this
refinement. The hero's About link now leads to the About prototype so it
retains a working destination. This supersedes earlier Home handoff references
to a personal closing section and supports deliberate hierarchy and restrained
Warm Editorial presentation. Post-change visual review remains pending.
No validation commands were run.

### SVG consolidation

All used SVG geometry now resides in separate source files. Icons reference
the bundled Ionicons files directly, and the reading diagram has its own
standalone source. Dynamic series navigation changes its icon reference
instead of injecting paths. Diagram export reads the separate source and
resolves appearance colors for standalone download. The deleted Home section's
unused CSS and redundant icon sizing were removed, and Home footer spacing
was consolidated with the owning responsive rules. Existing supporting-page
styles, scripts, portrait, selected icons, and license remain in use. Serve
the static prototypes over HTTP. Post-change visual and functional review
remain pending. No validation commands were run.
