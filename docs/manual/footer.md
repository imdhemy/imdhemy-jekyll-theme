# Footer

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
    include: ""
    mailchimp:
      action: ""
      honeypot: ""
      title: "Get the newsletter"
      description: ""
```

### Identity

- `site.title` supplies the linked wordmark.
- `site.tagline` supplies the optional tagline. Omit it to hide the tagline.
- `footer.identity.social` lists social links in display order.

Each social entry has an `icon`, destination `url`, and accessible link name in
`label`. Supported icons are `github`, `linkedin`, `twitter`, `youtube`, and `rss`.
Icons change to the accent color on hover, focus and activation. Each link keeps
a 44px square target.

### Explore

`footer.explore.title` supplies the heading and defaults to “Explore”. Pages, posts, and collection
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
label. Explore links change text color on hover, focus and activation. Keyboard
focus also adds a visible outline.

### Custom column

A nonempty `footer.custom.include` takes precedence. Otherwise, Mailchimp renders
only when both `action` and `honeypot` are set. If either is missing or empty,
the column renders nothing.

#### Include

`footer.custom.include` names a file relative to `_includes/`, such as
`footer/newsletter.html`. The file supplies the column's heading and content.
A missing file fails the build.

#### Mailchimp

Set these fields under `footer.custom.mailchimp` using your Mailchimp embed code.

- `action` is the complete form submission URL, with literal `&` query separators.
- `honeypot` is the `name` of the hidden text input beginning with `b_`.
- `title` supplies the heading. The default is “Get the newsletter”.
- `description` supplies an optional plain-text paragraph. The default is empty.

The form submits to Mailchimp, which displays the response.
