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

Review the [prototype collection](05-responsive-prototypes.md) beginning with
`docs/rebrand/prototypes/index.html` and choose the first small delivery slice.
Use the unapproved prototype as a starting point, reviewing and refining each
slice incrementally. Analyse the selected task's token and component needs
using the linked delivery workflow before implementing it.
