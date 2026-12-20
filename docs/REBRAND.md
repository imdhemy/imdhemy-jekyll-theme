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

- `title` supplies the linked wordmark.
- `tagline` supplies the tagline. Omit it to hide the tagline.
- `footer.identity.social` lists social links in display order. Each entry has an `icon`, destination `url`, and accessible link name in `label`.

Supported social icons are `github`, `linkedin`, `twitter`,
`youtube`, and `rss`.

### Explore

`footer.explore.title` supplies the heading.

Pages, posts, and collection documents opt in through front matter. Links use
each item's `title` and generated URL.

```yaml
explore: true
explore_order: 1
```

Omitted or false `explore` values exclude the item. `explore_order` applies only
when `explore: true` and is optional and numeric. Lower values appear first.
Items without an order appear afterward, alphabetically by title. Equal order
values also sort alphabetically by title.

### Custom column

`footer.custom.include` names a file relative to `_includes/`. The file supplies
the column's heading and content. For example, `footer/newsletter.html` loads
`_includes/footer/newsletter.html`.
