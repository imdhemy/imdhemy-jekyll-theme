---
trigger: always_on
description: Project rule index and rule-selection workflow.
---

# Project rules index

| Applies to (path glob) | Rule file | Purpose | Activation |
|------------------------|-----------|---------|------------|
| `**/*` | `reference-boundaries.md` | External reference boundaries | `always_on` |
| `docs/rebrand/**`, `_sass/rebrand/**`, `assets/css/rebrand.scss`, `_includes/rebrand/**`, `_layouts/rebrand/**` | `rebrand-delivery.md` | Analysis-first rebrand delivery and documentation | `model_decision` |
| `docs/rebrand/**`, `_sass/rebrand/**`, `assets/css/rebrand.scss`, `_includes/rebrand/**`, `_layouts/rebrand/**` | `rebrand-stylesheets.md` | Rebrand source isolation and dependency direction | `model_decision` |

Also select both rebrand rules for `assets/js/src/rebrand/**`.

Select the rebrand rules when working on matching paths or rebrand integration
in shared files. Path globs are maintained in this index. Rule descriptions
support task-based selection.
