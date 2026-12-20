# Content System

## Direction and Status

This specification completes step 4. It records the interview decisions and
resolves remaining details under the user's delegation to finish the step.

The [experience brief](01-experience-brief.md) establishes audience and content
priority. The [brand direction](02-brand-direction.md) establishes Warm Editorial
personality. The [visual foundation](03-visual-foundation.md) supplies typography,
color roles, spacing, surfaces, focus, motion, and appearance behavior.

Use those tokens throughout. Give professional context and evidence prominence,
keep technical reading comfortable, and use restrained, minimal presentation.
Representative responsive compositions remain the work of step 5.

## Current Home Experiment

The current [Home handoff](05-responsive-prototypes.md#current-home-handoff)
supersedes earlier prototype counts and treatments. Home section jumps use ↓,
full destinations use ↗. Featured work and footer follow active appearance.
Spotlight-style search and visible mobile navigation are authorized experiments
awaiting approval. Live article links replace historical source-browser links.

## Shared Shell

- Main navigation reads Home, Journal, Projects, About me, in that order.
- The site name links to Home. Mark the current section visually using the
  approved active-navigation treatment and programmatically using aria-current.
- Desktop includes navigation, Search, and the appearance switch.
- Mobile keeps the site name, appearance switch, and Menu button visible.
  Menu expands within the page to reveal navigation and Search. Expose its
  expanded state, support keyboard use, and close it with Escape, returning
  focus to Menu. Essential destinations remain available without JavaScript.
- Include a keyboard-visible skip link to the main content.
- The appearance switch has a descriptive accessible name and exposes the
  selected appearance. Apply the foundation's persistence and first-paint rules.
- The shared footer provides GitHub, LinkedIn, email, and RSS links. About me
  repeats relevant contact destinations where they support the introduction.

## Home Composition Refinement — Proposed

The user rejected the initial composition on 19 December 2026. Preserve the
content order below while revising the visual emphasis for the next experiment.

1. A compact introduction establishes Dhemy's identity and one primary route
   to selected work. About me is a secondary route. Reduce the hero artwork's
   footprint, especially on mobile, so it does not delay the evidence.
2. One featured project anchors the page. Its contribution and supporting link
   receive the strongest emphasis after the introduction. Group its supporting
   packages with it and make their smaller role explicit. Three repositories
   in one ecosystem do not by themselves demonstrate three distinct achievements.
3. Selected writing has one wide lead followed by two smaller articles. Use readable
   summaries and relevant imagery. Avoid two equally dominant visual features
   competing with the featured project.
4. Recent writing uses compact, readable rows. Identify genuine series
   membership as a route to deeper reading when representative content exists.
5. Personal context and the footer close the page with less visual emphasis.

The page should communicate who Dhemy is, what he builds, what the work shows,
and where to explore next. Verified decisions, outcomes, and leadership evidence
are still needed. Layout changes alone cannot supply that content.

Review discovery as part of the composition. Search, all-project and all-journal
routes, and the specified footer destinations need a clear place. In a one-page
prototype, identify any destination that is represented only by a source link.

Before approval, ask readers what they noticed first, which work supports the
introduction, and where they would go next. Compare their answers with the brief.
A clean layout alone does not establish a successful hierarchy.

## Home Hierarchy

1. Short professional introduction with name, a concise engineering statement,
   and descriptive links to Projects and About me.
2. One featured project with two explicitly subordinate packages in its ecosystem.
3. Three selected journal entries, one wide lead followed by two smaller articles.
4. Latest from the journal with three recent entries, newest first.
5. Shared footer.

Exclude selected writing from the latest section to prevent duplicates. Show
fewer entries when content is limited. Omit empty sections. Provide links to
all Projects and Journal entries. Curation follows the brief's content
priorities and uses existing work as evidence.

## Journal, Topics, and Series

Journal is a unified newest-first article list. Keep previews minimal with a
title, optional short summary, and series label where relevant. Publication
dates belong on article pages. Omit reading-time estimates and repeated author
portraits from previews. Use editorial spacing and grouping with flat surfaces.

Offer topic browsing through tag pages and a clearly labeled series index.
Topic selection has a visible current state and a route back to all articles.
Each series has a dedicated page with its name, optional introduction, and
ordered article list. Standalone articles remain discoverable in Journal.

Use numbered pagination with ten entries per page for Journal and long topic
or series indexes. Include Previous and Next, the current page, and a compact
range of page links. Announce the current page and omit unavailable controls.
Keep ordering stable for a given build and preserve the selected topic in links.
Series contents on an article or series detail page show the complete sequence.

The existing example uses jekyll-paginate. Pagination of topic and series
indexes requires implementation planning because that plugin alone does not
provide arbitrary paginated archives. Resolve the generation approach before
implementing those indexes and preserve existing content URLs.

Empty Journal, topic, or series pages explain what is unavailable and provide
a useful link to Journal or Home. Omit summary space when a summary is absent.

## Article Hierarchy

1. Title and publication date, with an optional summary when it adds context.
2. Series name and part number for series articles, with a compact disclosure
   for the complete series list and a link to the series page.
3. On this page navigation when the article has at least three H2 sections.
4. Article body with semantic headings and the approved reading width.
5. Previous and Next within the series for series articles.
6. Up to three related articles based on shared tags.
7. Comments on every article.

The site identity establishes authorship. Keep the header focused on article
context. Use an optional visibly labeled updated date only when supplied.

### Section and Series Navigation

On this page uses H2 and H3 headings in document order. It stays visible beside
long articles on desktop where space permits without reducing the reading
column. On narrow screens it is a collapsed disclosure above the body. Mark
the current section accessibly as the reader moves through the article without
moving keyboard focus. Anchor destinations remain visible below any sticky UI.
Omit the index when the section threshold is unmet.

Keep the article's series disclosure collapsed initially at all widths. Its
summary identifies the series and current part. Opening it reveals the complete
list, numbered in reading order, with the current part marked. Use a semantic
disclosure that supports keyboard operation and works without JavaScript.
The dedicated series page shows the complete list directly. Review long-series
examples alongside section navigation so the article body remains easy to reach.

Preserve existing series membership through the list field and
existing date-based ordering. Existing posts require no metadata migration.
For new series, dates must reflect the intended reading order unless an explicit
ordering extension is separately designed. Previous and Next refer to the same
sequence and include destination titles. Omit missing neighbors at either end.

### Related Reading and Discussion

Rank related articles by shared-tag count, then publication date descending,
then URL for deterministic ties. Exclude the current article. Prefer articles
outside the current series to complement its full contents list. Fill remaining
slots from that series when necessary. Omit the section when no tags match.
Use linked titles without extra metadata.

Retain the existing giscus integration and discussion mapping. Present a
Discussion section on every article, expanded by default, loading as it nears
the viewport. Explain that GitHub sign-in is required to participate. Support
loading, no comments, signed-out, and unavailable states without blocking
reading. When the embed fails or scripts are unavailable, offer a link to the
associated GitHub discussion where resolvable. Missing provider configuration
shows a concise unavailable message. Match the selected site appearance.

## Reading Components

### Links and Lists

Use descriptive link text and the approved persistent article underline,
hover, and focus states. Links open in the current tab by default. Label
explicit downloads. Preserve semantic ordered and unordered lists with clear
nesting and spacing. Quotes use blockquote markup and optional attribution.

### Code

Code blocks use the approved Fira Code sizing, supporting background, restrained
syntax coloring, radius, and padding. Preserve whitespace and scroll long lines
inside the block. Make overflowing regions keyboard accessible and label them.

Provide a Copy button and optional language or filename label. Announce success
briefly and show a readable retry message on failure. Keep the text selectable.
Line numbers are author-controlled, excluded from copied text and assistive
reading. Inline code wraps safely where needed without widening the page.

### Tables

Use semantic headers and optional captions. Place wide tables in their own
horizontally scrollable region with a visible overflow cue only when needed.
Give scrollable regions an accessible name and keyboard access. Preserve
row-and-column relationships and prevent whole-page horizontal overflow.

### Notices

Support Note, Tip, and Warning. Each has a visible text label, subtle boundary,
and the approved supporting background. Keep body text at the article contrast
target. Use wording and labels to communicate the distinction. Notices remain
static reading content, with semantic headings where appropriate. Maintain
legibility for nested lists, links, and code.

### Images

Images fit the reading column and retain aspect ratio. Support optional
captions, meaningful alternative text, and empty alt text for decorative images.
Provide a descriptive full-size link where greater detail is useful. Reserve
intrinsic dimensions to limit layout shift. Long captions wrap naturally.

### Mermaid Diagrams

Render diagrams inline, using the active appearance and accessible text labels.
Support a caption and author-provided textual description of the relationships
or process shown. Keep diagrams within the article width and provide Expand.

Expand opens an in-page modal viewer with a large diagram canvas and labeled
controls for zoom in, zoom out, pan, fit-to-view, reset, SVG download, and close.
Fit-to-view fits the diagram to the available viewport. Reset restores the
initial fitted view and centered position. Keep zoom bounded and show its level.
Support pointer dragging, touch panning and pinch zoom, and keyboard panning
with arrow keys while the canvas is focused. Provide buttons for all zoom
operations. Confine wheel zoom to the focused or deliberately activated canvas.

Move focus into the viewer, contain keyboard focus while open, prevent
background interaction, close with Escape, and restore focus to Expand. Keep
controls usable on small screens, follow reduced-motion preferences, and
preserve the foundation's minimum control size and focus indicators.

SVG download exports the full diagram at the selected appearance with a useful
filename. Keep text and styling self-contained. Treat diagram input as
untrusted and apply safe rendering and export handling. Rendering, loading,
and download failures show a concise message and preserve access to the
textual description or source. Navigation and reading remain usable if diagram
scripts fail.

## Projects

Use a handpicked list of broader engineering work, including software,
open-source contributions, architecture decisions, and leadership case studies.
Each entry has a title, a short account of the problem and contribution, and an
outcome when available. Clearly identify Dhemy's role and credit collaborators.
Use descriptive destinations that identify a case study, journal entry,
repository, or other supporting evidence.

Support dedicated case-study pages and direct links. Case studies use a title,
short context statement, and scannable sections for Problem, My role, Key
decisions, and Outcomes and lessons. Include relevant supporting links. Reuse
reading components and article typography. Case studies may link to related
writing. Journal-specific dates, series, and comments apply only when the
content is published as an article. Omit absent optional details. A Projects
empty state links to Journal and About me.

## About me

Use short sections for an introduction, engineering principles, a selective
professional journey, and contact. Connect claims about judgment, collaboration,
and growth to projects or writing. Keep the voice personal, specific, and
restrained. Professional history supports the narrative with selected examples.

## Search

Extend the existing static search experience to include Journal articles,
Projects, and About me. Deduplicate results by canonical destination. Show a
linked title, short excerpt, content-type label, and series name when relevant.
Index meaningful text and titles, excluding navigation, comments, and repeated
series lists. Direct-link project entries are searchable through their local
summaries with clearly labeled destinations.

Search opens from a labeled shared-shell control and receives keyboard focus.
Use title matches first, then summary and body relevance, with stable ties.
Provide clear-query and close controls. Escape closes results and returns focus
to the opener. Support idle, short query, loading, results, no matches, and
unavailable states with concise status text announced without moving focus.
Keep ordinary navigation available during failures. Preserve the existing
minimum-query and result-limit configuration where practical.

## Launch Essentials and Later Enhancements

Launch essentials are the foundation, accessible shared shell, Home hierarchy,
Projects summaries with supporting destinations, About me, and clear access to
Journal and existing topic and series content. Include the reading components
needed by existing content and preserve existing search, comments, pagination,
series navigation, and diagram functionality through delivery.

The first identity slice should let visitors understand Dhemy's professional
strengths, find supporting work, and choose a relevant next destination using
existing content. Use the brief's first-minute checks to review it.

Later enhancements include expanded search coverage, related-reading ranking,
new paginated topic and series indexes, dedicated case-study pages, and the
expanded Mermaid viewer with zoom, pan, and export. Their specifications above
define intended behavior when introduced. Schedule them separately after the
launch essentials, according to audience need and implementation cost. Preserve
any existing capability while deferring additions.

Optional per content item are summaries, series membership, updated dates,
code labels and line numbers, notices, captions, and dedicated project case
studies. Diagrams require an accessible textual explanation. Empty optional
sections are omitted.

## Implementation Priorities

These priorities guide later delivery. Step 5 reviews representative screens
before production implementation begins.

1. Foundation from step 3, followed by shared shell and navigation states.
2. Minimal professional identity slice with Projects summaries, About me, and
   Home curation using existing work and writing. Include descriptive supporting
   links and clear access to Journal.
3. Core article typography, links, lists, quotes, images, code, tables, notices,
   and section navigation, retaining existing content compatibility. Include
   accessible inline diagrams and their failure states where content uses them.
4. Journal, existing topic and series browsing, compact article series lists,
   previous/next links, and giscus presentation. Preserve content URLs, existing
   pagination, and discussion identities.
5. Separately reviewed discovery enhancements, including search coverage,
   related reading, dedicated case studies, and new paginated indexes. Resolve
   archive generation before implementing new pagination.
6. Expanded Mermaid viewer, accessible controls, and export as a separate
   enhancement slice.

Each component slice includes its affected page integration and state review.
Existing reading and series functionality remains available through delivery.

## Step 5 Handoff and Review

Develop desktop and mobile Home, long article, and Journal or topic screens
using real content in light and dark appearances. Include a series article,
long titles, a long series with its disclosure closed and open, dense code, a
wide table, notices, and a Mermaid diagram. Include Projects, About me, search,
and mobile navigation views needed to review launch essentials. Review a
dedicated case study, expanded search, new paginated indexes, and the expanded
diagram viewer before their respective enhancement slices are implemented.

Review content hierarchy against the brief's first-minute tasks and observable
Warm Editorial qualities. Review empty, loading, error, hover, keyboard focus,
current, expanded, and overflow states where applicable. Confirm third-party
comment controls remain readable in both appearances. Record concerns and
resolve conflicts using the priority established in steps 1–3.

Suggested implementation validation includes a targeted Jekyll build,
JavaScript production build, keyboard walkthrough, narrow-screen overflow
review, contrast review, and checks of existing series and discussion mapping.
Validation commands require a separate request under the working agreement.

Open implementation decisions are the content representation for project
summaries and curation, static pagination generation for topic and series
indexes, and suitable Mermaid viewer/export integration. Resolve them within
the relevant delivery slice using existing patterns and content compatibility.

This step specifies component behavior. Production code, final screen layouts,
new article or case-study copy, logo work, character exploration, and dependency
changes remain outside this deliverable.

## Shared Actions

Use the [shared button direction](03-visual-foundation.md#shared-button-direction--20-december-2026)
for action links and buttons. Hero and newsletter use primary, reading tools
and diagram controls use secondary, and shell/search controls use utility.
Keep ordinary navigation and editorial links in their documented link styles.
Use `.button` with `.button-primary`, `.button-secondary`, or `.button-utility`
in the isolated prototypes. All variants share geometry, palette, and states.
Subscribe remains natively disabled with an explanatory note in the static
prototype. Final configuration and submission behavior belong to production
delivery.

## Shared Interface Icons

Follow the [Ionicons foundation](03-visual-foundation.md#shared-icon-direction--ionicons)
for shell controls, navigation arrows, search, footer destinations, and reading
controls. Copy selected SVGs directly, preserving semantic control labels and
hiding decorative SVGs. Dynamic series navigation retains the same icon source
when its labels update. The reading-flow illustration is content artwork.
