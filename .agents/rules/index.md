---
trigger: always_on
description: Project rule index and rule-selection workflow.
---
<!--
Rules index. Read in every session: keep it short.
One row per rule file. Every file in rules/ (except this one) must be listed. No placeholder rows.
- Applies to = globs relative to the project root, comma-separated. `**/*` for always_on; `-` if no path applies.
- Rule file = a path relative to `.agents/rules/`.
- Read when = the rule's description, verbatim: the tasks that should make the agent open the rule, not what it requires.
- Activation = the rule's trigger.
Add a rule: create `.agents/rules/<name>.md` from the rule template, then add its row.
-->

# Project rules index

| Applies to (path glob) | Rule file | Read when | Activation |
|------------------------|-----------|---------|------------|
| `**/*` | `reference-boundaries.md` | Keep third-party references from conversation out of project artifacts unless explicitly requested or legally required. | `always_on` |
| `docs/rebrand/**`, `_sass/rebrand/**`, `assets/css/rebrand.scss`, `_includes/rebrand/**`, `_layouts/rebrand/**`, `assets/js/src/rebrand/**` | `rebrand-delivery.md` | Apply to rebrand delivery tasks, including integration changes in shared files outside the rebrand directories. | `model_decision` |
| `docs/rebrand/**`, `_sass/rebrand/**`, `assets/css/rebrand.scss`, `_includes/rebrand/**`, `_layouts/rebrand/**`, `assets/js/src/rebrand/**` | `rebrand-stylesheets.md` | Apply to rebrand styling and HTML integration tasks, including shared files outside the rebrand directories. | `model_decision` |

- `always_on`: read the rule file right after this index and follow it.
- `model_decision`: read the rule file and follow it when you work on a matching path or the task matches its `Read when`.
