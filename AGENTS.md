# Project

This is a Jekyll theme for imdhemy.com with a runnable example site in `example/`.

## Build Commands

```bash
bundle install
npm install
npm start             # Jekyll preview and Vite watcher
npm run rake          # Jekyll preview only
npm run js:build      # JavaScript production build
```

## Rules

Before planning, creating or editing files:

1. Read `.agents/rules/index.md`.
2. Read every `always_on` rule and every rule whose path globs match the files in scope.
3. Search `.agents/rules/` for relevant domain, operation, and task keywords to find rules that path matching alone may
   miss.
4. Follow all applicable rules before proceeding

## Shared UI components

Build every UI element from shared components, even when it has only one use.
Reuse an existing component first. If a requirement is missing, add a reusable
variant or input, or create a shared component for a new responsibility.
Name variants by what they do so any caller can use them.

Pages and sections own content, placement and spacing between components.
Components own their markup, appearance, sizing, interaction states and behavior.
Never override these for a specific page, section or caller. In particular,
do not target a shared component's classes from a caller's stylesheet.
For example, Explore uses the navigation link variant, which owns its target
height and wrapping.

## Current Goal

Rebrand the theme according to `docs/rebrand/plan.md`. Read the plan before starting rebranding work and use its current
status, approved decisions, and next step to guide the task. Work incrementally within the agreed scope.

Maintain the plan as a living document. Update it when work progresses or agreed decisions, scope, or next steps change.
Keep completed work, proposals awaiting review, and approved decisions clearly distinguished. Mark a step complete only
after its deliverable is approved, saved, and linked from the plan.
