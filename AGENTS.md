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

## Current Goal

Rebrand the theme according to `docs/rebrand/plan.md`. Read the plan before starting rebranding work and use its current
status, approved decisions, and next step to guide the task. Work incrementally within the agreed scope.

Maintain the plan as a living document. Update it when work progresses or agreed decisions, scope, or next steps change.
Keep completed work, proposals awaiting review, and approved decisions clearly distinguished. Mark a step complete only
after its deliverable is approved, saved, and linked from the plan.
