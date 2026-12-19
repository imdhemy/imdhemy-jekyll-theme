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
3. Search `.agents/rules/` for relevant domain, operation, and task keywords to find rules that path matching alone may miss.
4. Follow all applicable rules before proceeding
