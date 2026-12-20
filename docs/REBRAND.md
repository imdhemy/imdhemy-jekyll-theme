# Rebrand configuration

## Footer

Add these settings to `_config.yml`.

```yaml
title: "Dhemy"
tagline: "Simple isn't easy; it's less complex."

footer:
  identity:
    social:
      - icon: "github"
        url: "https://github.com/imdhemy"
        label: "GitHub"

  explore:
    title: "Explore"

  custom:
    include: "footer/newsletter.html"
```

### Identity

- `site.title` supplies the linked wordmark.
- `site.tagline` supplies the optional tagline. Omit it to hide the tagline.
- `footer.identity.social` lists social links in display order.

Each social entry has an `icon`, destination `url`, and accessible link name in
`label`. Supported icons are `github`, `linkedin`, `twitter`, `youtube`, and `rss`.

### Explore

`footer.explore.title` supplies the heading. Pages, posts, and collection
documents select links through front matter.

```yaml
explore: true
explore_title: "Journal"
explore_order: 1
```

- `explore` includes the item when `true`. Omit it or set it to `false` to exclude it.
- `explore_title` optionally overrides the link label, falling back to `title`.
- `explore_order` optionally sets a numeric position.

Links use each item's generated URL. Ordered items appear first, with lower
numbers first. Equal orders and unordered items sort alphabetically by displayed
label.

### Custom column

`footer.custom.include` names a file relative to `_includes/`. The file supplies
the column's heading and content.
