# Rebrand configuration

Agreed configuration for rebrand delivery. Footer implementation is pending.

## Footer

```yaml
title: "Dhemy"
tagline: "Simple isn't easy; it's less complex."

footer:
  identity:
    social:
      - icon: "logo-github"
        url: "https://github.com/imdhemy"
        label: "GitHub"

  explore:
    title: "Explore"

  custom:
    include: "footer/newsletter.html"
```

- `title` supplies the linked wordmark.
- `tagline` supplies the identity column's tagline.
- `footer.identity.social` lists social links in display order. Each entry has an Ionicons `icon`, destination `url`, and accessible `label`.
- `footer.explore.title` supplies the Explore heading.
- Pages, posts, and collection documents opt into Explore with `explore: true` in front matter. Links use each item's `title` and generated URL. Omitted or false values exclude the item.
- `footer.custom.include` names a file relative to `_includes/`. The file supplies the custom column's heading and content.

To include an item in Explore, add this to its front matter:

```yaml
explore: true
explore_order: 1
```

`explore_order` is optional and numeric. Lower values appear first. Items without
an order appear afterward, alphabetically by title. Equal order values also sort
alphabetically by title.
