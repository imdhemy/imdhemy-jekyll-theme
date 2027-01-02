# Personal section

The home layout includes Reading and Playing albums and an optional Recent game
widget. Add the collection and settings to your site's `_config.yml`.

```yaml
collections:
  personal_entries:
    output: false

personal:
  title: "Lately"
  chess:
    username: "imdhemy" # Omit or leave blank to hide Recent game.
```

Create one Markdown file per book or game in `_personal_entries/`. See the
[example entries](../../example/_personal_entries) for complete samples.

```markdown
---
title: "Example book"
subtitle: "An optional subtitle"
author:
  - "Example author"
cover: "/images/example-book.png"
date: 2026-12-23
current: false
rating: 4
---

Your notes about the book.
```

Use a `studio` array instead of `author` for a game. Nonempty `author` takes
priority when both are supplied; entries with neither are omitted. `date` is
when you started reading or playing. Albums show current entries first, then
sort each group by date descending. Omitted `current` defaults to `true` in
Liquid. `rating` is optional from 1–5 and ignored for current entries.

The Markdown body supplies the caption. `subtitle` and `cover` are optional.
Missing covers use a neutral placeholder with the title. Images retain their
proportions without cropping, so trim them before adding them. Empty albums
show their empty messages. Without JavaScript, album previews remain static.

Recent game loads the latest completed standard-chess game from Chess.com in
the browser, across time controls. In the replay, your username links to your
Chess.com profile. The opponent’s name appears as plain text.

A successful game is cached locally for 24 hours per normalized username.
Retry bypasses that cache. Empty and failed
requests have separate messages; without JavaScript, the widget asks visitors
to enable it. Chess piece attribution and licenses ship in
[`assets/images/chess/`](../../assets/images/chess).
