---
trigger: model_decision
description: "Apply to rebrand delivery tasks, including integration changes in shared files outside the rebrand directories."
---

Applies to rebrand delivery tasks.

# Rebrand delivery workflow

The [token tracker](../../docs/rebrand/tokens.md) and [component tracker](../../docs/rebrand/components.md) start empty.
They track only items implemented through rebrand delivery tasks. Add entries
as each task delivers them. Trackers contain implemented definitions, usages,
and constraints only; exclude pending work, progress notes, and validation statuses.

1. On receiving a task, analyse it before implementation. Report the required
   tokens, components, and configuration dependencies and the implementation status of each. Keep this first
   step analysis-only and wait for approval before making code changes.
2. Identify the tokens and components needed to deliver it.
3. Check the trackers and reuse existing documented items where suitable.
4. Inspect existing theme configuration and the dynamic content it controls.
   Reuse existing settings where suitable and identify any new settings needed
   for the rebrand. Include proposed settings, defaults, and behavior when values
   are absent in the analysis for approval. Preserve configuration-driven content
   when delivering components. For the footer, all content except Back to top
   depends on configuration.
5. Implement missing tokens, components, and approved configuration changes within the task's scope.
6. Document delivered tokens directly in `docs/rebrand/tokens.md`. Keep each
   token on one line with its name, description, and values. Record shared
   implementation details, source locations, usage, and constraints in that
   document. Group related tokens under logical sections. Use this single
   document for token documentation.
7. Track delivered components in `docs/rebrand/components.md` using only
   grouped, one-line entries with the component name, description, and source
   location. Record integration guidance in `.agents/rules/rebrand-stylesheets.md`.
8. Update user-facing setup and behavior in `docs/manual/` with each delivered
   slice. Keep the manual index current. Remove superseded guidance for the same
   feature from older documents and replace it with a link to the manual; do not
   duplicate configuration instructions across documentation locations.

Keep both trackers current as implementations change so later tasks can reuse
them without deviation or redundancy.

## Continuous maintenance

- Treat approved prototype details and session decisions as the delivery contract. Surface deviations before implementing them.
- Maintain whole components as changes land: consolidate duplicate rules and states, keep source readable, and remove superseded code within scope.
- Review each slice across HTML, styles, behavior, accessibility, and integration with delivered components.
- When validation is authorized, compare the rendered result on desktop/mobile and in both appearances, including keyboard, overflow, empty, loading, and failure states as applicable. Report unverified behavior explicitly.
- Keep delivery progress out of the finished `docs/rebrand/plan.md`; use the existing trackers for delivered items.

## Design decisions

When analysis reveals an accessibility concern, usage limitation, or other
constraint that requires a design decision, explain the finding and ask the
user to decide before proceeding with the affected work. Record the decision
once agreed. Do not turn a finding into a documented usage restriction without
user agreement.
