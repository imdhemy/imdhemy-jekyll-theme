# Homepage Concept Review

## Status

The homepage is an initial prototype and remains provisional. On 19 December
2026 the user authorized separate agents to extend the remaining prototype
pages and examples. All screens remain in review.

Open [Home](prototypes/index.html), then use the shared navigation. These are
isolated static examples using relative CSS and script paths. They can be opened
directly from disk. Fonts and existing live article imagery require a network
connection, with system font fallbacks available.

## Footer refinement — 20 December 2026

All ten content prototypes share the revised three-column footer. The linked
wordmark, LinkedIn/GitHub/RSS icon row, and tagline sit on the page background.
Explore and the newsletter share a supporting surface and stack after the
identity on mobile. Links strengthen on hover without underlines. Back to top
is removed. Ionicons SVGs and their MIT notice are bundled under
`prototypes/assets/ionicons/`. Social icons have a short smooth lift,
disabled for reduced motion.

The newsletter defaults to “Get the newsletter” with no introductory paragraph.
Email input and Subscribe remain side by side. Subscription is unavailable in
this static example, with a disabled button and visible status note. Production
configuration, Mailchimp submission, and custom HTML overrides remain future
delivery work. Browser and accessibility review are pending. No validation
commands were run. The superseded custom icon specimen and its stylesheet were removed.

## Supporting Prototype Pages

- [Journal](prototypes/journal.html), [topic](prototypes/topic.html), and
  [series](prototypes/series.html) explore article discovery and reading order.
- [Long article and reading components](prototypes/article.html) and
  [series article](prototypes/series-article.html) use existing example content.
- [Projects](prototypes/projects.html), [case study](prototypes/case-study.html),
  and [About me](prototypes/about.html) extend the professional narrative using
  the existing homepage's supported claims.

Shared navigation and a curated search index connect local examples. Search
labels local prototypes and live destinations separately. The collection is a
representative snapshot. Final copy, complete archive generation, production
integration, and design approval remain pending. Supporting pages reuse the
homepage's appearance tokens and persistence.

Journal uses all 13 bundled posts across two pages with numbered pagination.
Standalone examples link to source excerpts within the listings. The reading
specimen includes code copy, a wide table, notices, section navigation, and a
static SVG diagram viewer with zoom, pan, fit/reset, and SVG download controls.
Live Mermaid rendering, pinch zoom, and wheel zoom remain deferred. Series part
selection uses JavaScript, with part 1 displayed when scripts are disabled.
Discussion shows an unavailable state. Final professional history, measured
outcomes, specific trade-offs, and collaboration credits need supporting copy.

No build, test, lint, or automated validation commands were run for this
extension. Responsive, keyboard, contrast, screen-reader, and interaction review
of the supporting pages remains pending. Earlier review records below describe
the homepage iterations only.

## Current Home Handoff

This section describes the latest intended Home and takes precedence over the
historical iteration notes below. Homepage approval remains pending. The user
subsequently prioritized theme quality over final content, which can change later.

### Changes and audience tasks

- Professional evidence follows the introduction sooner on mobile. Architectural
  artwork sits alongside the opening copy at 80px, without a separate decorative
  row. The featured work panel follows its own content height. Supporting packages
  remain smaller, flat entries in the same ecosystem. The unlabeled diagram was
  removed because the package relationship is already expressed in text.
- The project account now includes the problem, creator/maintainer role, separate
  store-package architecture and its reuse benefit, and mock receipts for development.
  The architecture-rationale link provides context beyond repository access.
- Selected writing remains three entries, one wide lead then two smaller articles.
  All image frames use a 16:9 supporting surface, consistent inset and contain fit.
  Photography, illustration, and instructional imagery retain their full content.
  Title links stay underlined. Topic labels remain, redundant section intros go.
- All-Journal links sit beside both selected and recent writing. Section jumps
  use ↓ and a navigation label identifying this homepage. Full destinations use ↗.
  The repository browser is labeled as code access. Existing social links remain.
- The personal section connects small-step practice to the existing workflow
  article. Email and RSS routes are restored. Testimonials and extra contribution
  sections remain removed.
- Search retains its Spotlight form, keyboard selection, native modal behavior,
  fallback Journal route, and focus restoration. Clear/close controls have 44px
  minimum widths. Mobile removes the search icon and keyboard hints to preserve
  query space. VisualViewport sizing responds to keyboard viewport changes.
  Saved appearance values are restricted to light/dark, with light as default.

### Copy sources and destination limits

Sources read during this refinement on 19 December 2026 follow.

- Existing Home and earlier content-source notes supply creator/maintainer role,
  introduction and principles. The personal workflow example reuses the already
  sourced selected-article summary. No career outcomes or leadership claims added.
- [LIAP introduction](https://imdhemy.com/laravel-iap-docs/docs/intro), especially
  Technical decisions, supplies separate store packages and reuse beyond Laravel.
  Its introduction supplies purchase/subscription scope and mock-receipt capability.
  This is documented architecture and benefit, not a measured personal outcome.
  Version-specific future-support statements were excluded.
- The adjacent website checkout's `_config.yml` supplies `imdhemy@gmail.com`,
  canonical `https://imdhemy.com`, empty base URL and enabled `jekyll-feed`.
  RSS uses its default `/feed.xml` destination. Live feed retrieval was unavailable,
  so deployed feed availability still needs verification.
- The website post source confirms Sharpen Currying Skills membership. A dedicated
  live series destination could not be verified. No speculative series URL added.
  Existing article and series labels remain. A direct series route awaits a URL.
- Web retrieval returned older homepage/Journal snapshots inconsistent with the
  previously read live content. Those snapshots did not replace current copy or
  the established recent-entry ordering. This prototype remains a curated snapshot.

### Open content and decisions

Final content is deferred at the user's request. Personal responsibility for a
specific trade-off, observed outcome, professional growth and a concrete
collaboration/leadership example remain unsubstantiated. These can be supplied
later without blocking theme review. Editorial selections, revised framing,
compact hero, navigation wording, serif typography, and search presentation all
remain reviewable experiments. Warm Editorial and audience priorities remain
approved principles. No audience outcome is claimed as achieved.

### Review record

- Source inspection performed across the requested documents and changed HTML,
  CSS and JavaScript. No build, test, lint, or automated validation commands run.
- Visual inspection in the IDE Browser covered the initial desktop viewport,
  the 390px light introduction/work transition and 320px light search results.
  Those inspected areas showed readable wrapping without visible clipping.
  A subsequent 320px dark screenshot confirmed the work panel follows active
  appearance with readable wrapping. Full-page visual review remains pending.
- Interaction sampling opened search, entered `currying` (three results), used
  Clear, entered an unmatched query (no-match message), and dismissed with Escape.
  ArrowDown was sent, but selection and focus restoration were not independently
  inspected. Enter, unavailable-state and persistence tests remain pending.
  The appearance switch also changed the work surface to dark. The final
  viewport-height adjustment was source-inspected after the search sample.
- Contrast measurement, screen-reader review, real on-screen-keyboard testing,
  and audience testing remain pending, separate from visual/source inspection.

### Proposed targeted review

Inspect at 1440, 768, 390 and 320px in both appearances, including font fallback,
long titles, full image readability, and the work-to-writing transition. Walk
Tab/Shift-Tab, skip link, section jumps, search opening, arrows, Enter, clear,
close, Escape and focus restoration. Try unmatched queries and unavailable
index state. Check reload persistence, invalid stored values and blocked storage.
On a real phone, open search with the keyboard shown, rotate, scroll results,
and verify close/clear and Journal fallback remain reachable. Measure text,
control boundaries, selection and focus contrast on both surfaces. Confirm
email and deployed RSS destinations. These checks are proposed, not completed.

### First-minute audience-review script

Recruit engineers, hiring decision-makers, and peers evaluating leadership.
Give each the relevant task from the experience brief. Engineers seek useful
writing and practical experience, hiring readers seek trajectory and judgment,
and peers seek collaboration and leadership examples. Use the same tasks on
the current-site baseline and prototype, with independent participants or
counterbalanced order. Allow 60 seconds without coaching, then ask each person

1. Describe Dhemy's engineering strengths in your own words.
2. Locate one supporting project, achievement, or article and explain how it
   supports that impression.
3. Choose your next destination and explain why it serves your task.

Record participant audience, version/order, completion time, evidence and
chosen destination, confusion and assistance for each task. Compare with the
baseline and retain failures as review findings. Actual participant results
are required before claiming the first-minute outcomes have been achieved.

## Historical Iteration Notes

The sections below preserve earlier observations. Counts, destinations and
surface treatments describe their own iteration, not the current prototype.
The current handoff supersedes fixed-dark surfaces, two-writing references,
source-browser destinations, and the initially rejected composition.

## User Review and Next Iteration

The user finds the font sizes and composition unsatisfactory. Too many elements
have similar visual weight, making importance difficult to discover. The page
also lacks an obvious primary color, a coherent personal visual language, and
a structured content story.

Refinement proposals are recorded in steps 2–4. The user authorized applying
these to Home for visual review. Warm Editorial and the audience brief remain
the basis. Visual approval of the revised composition is pending.

The revised Home tests a compact introduction, a dominant featured
project with subordinate supporting packages, differentiated selected writing,
and quieter recent entries and personal context. Use the proposed role-based
type scale, explicit primary blue, selective surface depth, and a consistent
illustration vocabulary. This is an incremental revision of the existing idea.

The revision applies the 52/36px introduction, 28/24px section headings,
32/26px featured-work title, 22/20px supporting titles, 18px summaries, and
14px metadata. Newsreader is confined to the introduction. Inter handles the
rest of the interface, including the wordmark. The primary blue appears in
the page edge, navigation, primary action marker, and featured-work edge.

The featured project is dominant, with a single subtle shadow. Supporting
packages share its surrounding surface. Selected writing pairs a lead feature
with a smaller companion image. Recent entries and personal context are quieter.
The existing hero illustration is reduced to 260px on desktop and 112px on
mobile. Repeated project numbering and the redundant brand-pillar strip were
removed to reduce competing emphasis. These composition details are design
choices made for this experiment and remain subject to visual review.

The browser observations below describe the earlier concept. Accessibility and
audience-task assessment of the revision remain pending. Existing writing
fixtures and source-link destinations remain content limitations.

## Lower-Page Refinement

The user reviewed the revised header, introduction, selected work, and journal
positively. Recent entries still felt weak, and the page lost presence toward
the footer. This iteration changes the lower page only.

Recent entries now has a distinct editorial heading, a blue section rule, and
larger article titles. Each complete row is a link, including its arrow, with
surface highlighting on hover and keyboard focus. Metadata remains visible on
mobile. A source-browser link provides a genuine onward destination within the
single-page prototype's existing limits.

The personal story now sits on a supporting surface with a recurring line-and-dot
mark and readable 18px copy. A dark footer carries the blue edge, existing
closing statement, GitHub and LinkedIn destinations, and a back-to-top link.
These are proposed composition details for visual review. Screenshots of the
lower-page refinement were inspected at 1440px in light appearance, 390px for
recent entries and the personal-story transition in light appearance, and
320px for the footer and end of the personal story in dark appearance. These
views showed readable wrapping without visible clipping. The appearance button
switched to dark and back to light during this review. Hover, comprehensive
keyboard behavior, and measured contrast remain pending. No build or automated
validation commands were run. The earlier review below predates this refinement.

## Active-Appearance Consistency

The user requested that Selected work, buttons, and the footer follow the
active appearance. Featured work, its diagram, the primary action and hover
state, and footer surfaces, text, rules, links, and focus now use the shared
appearance tokens. Light appearance uses light surfaces and dark text. Dark
appearance uses dark surfaces and light text. Blue edges, typography, and
selective shadow retain the hierarchy established by the preceding iterations.
This replaces the earlier fixed-dark featured-work and footer treatments.

## Three-Article Journal Collection

The user requested three selected writings, then refined the preference to one
wide feature and two smaller articles. This supersedes the equal-column proposal.
The reference's rendered desktop composition was inspected before this revision.

The lead spans the collection's width with its image beside the topic, larger
title, and summary. Two supporting articles sit side by side beneath it with
shorter image areas and smaller titles. Shared image, copy, and link treatments
keep the collection coherent. Mobile follows the same content order in one
column, with a larger lead title and light dividers between articles.

Plan, Code, Review is the lead for its engineering workflow and landscape
illustration. AI Makes You Faster, Not Better and Currying in JavaScript are the
two supporting selections. Recent entries excludes all three. It shows Write
pure functions and eat your vegetables, A Simple Currying Refactor, and Predicate
Functions in JavaScript in the order of the live Journal snapshot. These
editorial choices remain provisional for user review.

The final wide-lead composition was visually inspected at 1440px in light
appearance and its stacked lead at 320px in dark appearance. All three live
article images loaded and decoded. The inspected views showed readable title
wrapping without visible clipping. Accessibility assessment remains pending.
No build or automated validation commands were run for this redesign.

## Search Concept — Spotlight-Style Revision

The user rejected the expanding search panel, then requested a macOS-style
search UX. Their confirmation was interpreted as Spotlight. This replaces the
intermediate conventional dialog with a floating query field that expands into
compact results. The site palette and Inter typography carry through the query,
selection, excerpts, and keyboard hints.

The query is the primary visual element. A lightly translucent surface, blurred
backdrop, 16px outer radius, 8px result radius, and stronger search-only shadow
are specific experiments requested by the new reference direction. These extend
the earlier foundation's restrained utility treatment and require visual review.
Search opens from the labeled header control or Command-K / Control-K.

Results select the first match automatically. Up and Down move selection while
focus stays in the query, Enter opens the selected destination, and Escape
closes and restores focus. Pointer movement selects a result. Clear resets the
query. Close and outside-click dismissal are available. Browse the journal is
available even in failure states. Native dialog provides modal focus containment,
and combobox/listbox semantics expose the active result.

The prototype searches six articles, three project summaries, and About content.
Canonical destinations are deduplicated. Title phrases and title-token matches
rank first with stable source-order ties. The existing defaults remain two
characters, eight results, and 140-character excerpts. Visible excerpts are
limited to two lines to keep results compact. Production integration still
requires full content indexing and asynchronous loading states.

Visual review covered desktop light appearance at 1440px and mobile dark
appearance at 320px. Browser keypresses confirmed Down moves selection while the
query keeps focus, Enter opens the selected live article, Command-K opens the
palette, and Escape closes with focus restored. All article navigation was
read-only. Screen-reader and comprehensive keyboard review remain pending.
No build or automated validation commands were run for this revision.

## Art Direction

The concept gives the professional introduction and selected work priority,
followed by selected writing, recent entries, and a short personal story.

The reference synthesis uses the developer-focused discovery and ruled rows of
[Claude.dev](https://claude.dev/), the color relationships of
[Nord](https://www.nordtheme.com/docs/colors-and-palettes/), and the editorial
scale, illustration, and storytelling ambition of
[Increment](https://increment.com/). Illustrations are original SVG compositions.

An architectural study connects structure and growth to the brief's emphasis on
enduring software and human-centered practice. A prominent featured project
anchors the professional evidence. Supporting packages explain the relationship
to the broader ecosystem. Writing uses visual features followed by compact rows.

## Proposed Departures Requiring Approval

- Newsreader replaces Manrope for the introduction only. Inter handles all
  other text. Typography, primary color roles, and selective shadow follow the
  refinement proposals in step 3 and remain subject to visual approval.
- Illustration uses additional Nord colors, including yellow, orange, and green,
  for warmth and storytelling. Existing text and background roles remain the
  foundation. These decorative colors carry no essential interface information.
- The mobile header keeps all four navigation destinations visible in a second
  row. This is a proposed alternative to step 4's menu disclosure for this small
  navigation set.
- Historical navigation used section targets and GitHub source links. Current
  writing links open live articles, while header navigation retains section jumps.

## Revised Concept Visual Review

Rendered screenshots were inspected in Chrome on 19 December 2026 at 1440px
in light appearance, 390px in light and dark appearances, and 320px in dark
appearance. The desktop composition differentiates the compact introduction,
featured project, supporting packages, lead writing, companion, and recent rows.
At narrow widths the content stacks, navigation remains visible, and the long
headings wrap without visible clipping in the inspected screenshots.

The companion photograph uses lazy loading. It was brought into view and its
image decode completed before the final narrow screenshot. Screenshot capture
alone can otherwise show its reserved space before it loads.

These are visual observations. Keyboard interactions, contrast measurements,
screen-reader behavior, appearance persistence, and audience tasks remain
pending. No build or automated validation commands were run for this revision.

## Earlier Concept Browser Review

Review took place in the IDE Browser on 19 December 2026.

- Desktop was reviewed at a requested 1440 × 1000 viewport, including the hero,
  project hierarchy, writing grid, latest entries, and personal-story composition.
- Mobile was reviewed in temporary fixed-width frames at 390px and 320px within
  the same IDE Browser. Native device emulation cropped the desktop layout
  without changing its layout viewport, so it was unsuitable for this review.
  The frames provided actual narrow layout widths and were kept outside the repo.
- At 390px the introduction, artwork, projects, and writing stack in one column.
  At 320px the long hero and personal-story headings wrap over additional lines.
  The inspected compositions showed no visible horizontal clipping.
- Project and writing-summary text was increased to 15px during review for
  readability. The long source title was reviewed in desktop and mobile layouts.
- Keyboard input exposed the primary link's solid focus outline. Automated
  anchor-click attempts did not produce a confirmed navigation change, so
  interaction review remains incomplete.

These observations cover the light appearance. Dark appearance styling and the
appearance control remain available for subsequent review. Contrast measurements,
screen-reader behavior, audience tasks, and comprehensive keyboard interaction
have not been validated.

## Content Sources and Limits

The user asked to integrate the current website into this Home prototype.
The live [homepage](https://imdhemy.com/), [About page](https://imdhemy.com/about),
[Journal](https://imdhemy.com/blog), and selected articles were read directly in
Chrome on 19 December 2026. A search snapshot contained an older introduction
and certificates absent from the live homepage. The direct live pages supplied
this revision.

The introduction and closing story now reflect the site's pragmatic backend
engineering focus, small steps, refactoring, reliability, and human-centered
practice. The previous medicine-to-computer-science story was replaced because
it is absent from the current About page.

Selected work retains the established package presentation. The additional
open-source contribution links and the testimonials section were removed at
the user's request. No specific contribution details, outcomes, or metrics
have been inferred.

Selected writing uses AI Makes You Faster, Not Better, the Plan, Code, Review
article, and Currying in JavaScript.
Their summaries are adapted from the articles. Recent entries show the three
newest Journal entries after excluding those selections. Verified series labels
connect Currying parts 3 and 4. Article images load from the live site and
require a network connection. Google Fonts also requires network access.

Article, About, and all-Journal links now lead to real pages. The static
prototype remains a curated snapshot. Decisions, outcomes, and further project
evidence remain content gaps. Audience tasks and accessibility review remain
pending. Editorial selections and summary copy require user review.

## Live-Content Visual Review

The integrated page was visually inspected at 1440px in light appearance. Both
live article images loaded and decoded successfully. At 320px, recent-entry
wrapping was inspected in light appearance, and contributions and colleague
recommendations were inspected in dark appearance. These screenshots showed
readable wrapping without visible horizontal clipping in those sections.
Comprehensive keyboard and accessibility assessment remains pending. No build
or automated validation commands were run for the content integration.

## Decisions Awaiting Review

| Decision | Status |
|---|---|
| Revised homepage composition and visual quality | Awaiting visual review |
| Serif typography and original illustration direction | Awaiting user review |
| Nord palette with decorative Aurora colors | Awaiting user review |
| Visible mobile navigation row | Awaiting user review |
| Draft author and project copy | Content review required |
| Browser interaction and dark appearance review | Incomplete |
| First-minute audience tasks and rendered accessibility | Pending |

Resolve the homepage direction first. Any accepted foundation or navigation
changes should be reflected in steps 3 and 4 before extending this concept.

### Footer density refinement — Pending review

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
