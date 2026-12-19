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

## Delivery Outline

### 1. Audit the current theme

**Questions to answer**

- Which pages, layouts, includes, and components exist today?
- What works well, what causes friction, and what must remain compatible?
- How does the theme behave across screen sizes, keyboard navigation, and
  common content such as code, tables, and long articles?

**Deliverable**

An annotated audit of the current experience: page map, component inventory,
responsive observations, accessibility baseline, and preservation constraints.

**Ship boundary**

Documentation only. No visual or template changes.

### 2. Define the product and audience

**Questions to answer**

- Who is the primary reader, and what do they come here to do?
- Which content deserves the most attention?
- What should a visitor understand, feel, and do after the first minute?
- How will we judge whether the rebrand succeeded?

**Deliverable**

A one-page experience brief with audience, top tasks, content priorities,
desired perception, and measurable success criteria.

### 3. Select a brand direction

**Questions to answer**

- Which personality best serves the audience: editorial, technical, playful,
  restrained, or another direction?
- Which references express the intended feeling without being copied?
- What should the design deliberately avoid?

**Deliverable**

Two or three named visual directions, each with keywords, reference examples,
and trade-offs. One direction is selected before visual production begins.

### 4. Establish the visual foundation

**Questions to answer**

- Which typefaces best support readability and the chosen personality?
- What color system provides hierarchy, contrast, and accessible states?
- How should spacing, borders, radius, elevation, and motion feel?
- Is dark mode required, and what is its behavior?

**Deliverable**

A small design-token specification: typography scale, color roles, spacing,
interactive states, and accessibility contrast targets.

### 5. Redesign the content system

**Questions to answer**

- What is the reading hierarchy for posts and supporting information?
- How should navigation, cards, metadata, code, tables, notices, and links
  communicate their purpose?
- Which components are essential, optional, or removable?

**Deliverable**

Component specifications with content hierarchy and states, prioritised by the
order in which they should be implemented.

### 6. Design representative responsive screens

**Questions to answer**

- Does the system work for the home page, a long post, and an archive or tag
  page?
- Does it remain clear on narrow screens and with long real-world content?

**Deliverable**

Approved desktop and mobile designs for representative pages, including empty,
hover, focus, and overflow states where relevant.

### 7. Implement the foundation

**Deliverable**

A shippable theme slice containing the approved tokens and base typography.
Templates and page structure remain unchanged unless the approved foundation
requires a minimal semantic adjustment.

### 8. Implement components and pages incrementally

**Deliverable**

One independently reviewable and shippable slice at a time: shared shell,
then reading content, then cards and listing pages, followed by optional
enhancements. Each slice includes the pages it affects and a manual review
checklist.

### 9. Polish and release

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

The audit will identify the exact files. Expected areas include Sass under
`_sass/`, layouts under `_layouts/`, shared includes under `_includes/`, theme
assets, configuration defaults, and user documentation.

## Validation Approach

When implementation starts, consider `bundle exec jekyll build` for each
production slice, then review representative pages at desktop and mobile
widths with keyboard navigation and contrast checks. Validation is proposed
here, not run as part of this planning change.

## Next Step

Start step 1 by producing the current-theme audit. Its findings determine the
questions and scope of step 2.
