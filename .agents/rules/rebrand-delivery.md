---
trigger: model_decision
description: "Apply to rebrand delivery tasks, including integration changes in shared files outside the rebrand directories."
---

Applies to rebrand delivery tasks.

# Rebrand delivery workflow

The [token tracker](../../docs/rebrand/tokens.md) and [component tracker](../../docs/rebrand/components.md) start empty.
They track only items implemented through rebrand delivery tasks. Add entries
as each task delivers them.

1. On receiving a task, analyse it before implementation. Report the required
   tokens and components and the implementation status of each. Keep this first
   step analysis-only and wait for approval before making code changes.
2. Identify the tokens and components needed to deliver it.
3. Check the trackers and reuse existing documented items where suitable.
4. Implement missing tokens and components within the task's scope.
5. Document delivered tokens directly in `docs/rebrand/tokens.md`. Keep each
   token on one line with its name, description, and values. Record shared
   implementation details, source locations, usage, and constraints in that
   document. Group related tokens under logical sections. Use this single
   document for token documentation.
6. Track delivered components in `docs/rebrand/components.md` using only
   grouped, one-line entries with the component name, description, and source
   location. Record integration guidance in `.agents/rules/rebrand-stylesheets.md`.

Keep both trackers current as implementations change so later tasks can reuse
them without deviation or redundancy.

## Design decisions

When analysis reveals an accessibility concern, usage limitation, or other
constraint that requires a design decision, explain the finding and ask the
user to decide before proceeding with the affected work. Record the decision
once agreed. Do not turn a finding into a documented usage restriction without
user agreement.
