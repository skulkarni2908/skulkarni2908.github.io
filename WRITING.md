# Writing a blog post

Every post is one Markdown file in `src/posts/`. Its `category` decides which tab it appears on:

| Tab | Categories |
|---|---|
| Technology | `AI & Technology`, `Supply Chain` |
| Finance & Business | `Business Transformation`, `Finance & Investing`, `Leadership` |
| Fiction & Poetry | `Fiction & Poetry` |

(Change or add categories in `src/_data/writing.json`; each has a `section`.)

Easiest of all: drop your text into `Blog content/<Category>/Inbox` and ask Claude to process it.

## 1. Create the file

Copy `src/posts/ai-in-s4hana-delivery.md` and rename it. The file name becomes the web address:
`src/posts/lessons-from-dhl.md` → `/blog/lessons-from-dhl/`. Use lowercase words joined by hyphens.

## 2. Fill in the header

The block between the `---` lines at the top:

```yaml
---
title: "Lessons from a global template"
date: 2027-01-20
category: Supply Chain
summary: One or two sentences shown on the Blog page and in link previews.
draft: true
---
```

| Field | What it does |
|---|---|
| `title` | The headline. Keep the quotes if it contains a colon. |
| `date` | Publication date, `YYYY-MM-DD`. Newest posts appear first. |
| `category` | One of the categories in `src/_data/writing.json`: `Business Transformation`, `Finance & Investing`, `AI & Technology`, `Supply Chain`, `Leadership`, `Fiction & Poetry` (also listed on the Fiction & Poetry page). A new name creates a new group automatically. |
| `summary` | Optional, but recommended. |
| `draft` | `true` = visible only on your computer while previewing. Delete the line (or set `false`) to publish. |

## 3. Write

Below the header, write normally. Markdown basics:

```markdown
## A section heading
Plain paragraphs are just text. Leave a blank line between them.

**bold**, *italic*, [a link](https://example.com)

- a bullet
- another bullet

> A quote you want to stand out.
```

Images: put the picture in `src/assets/img/` and write `![Description of the picture](/assets/img/my-picture.jpg)`.

## 4. Preview, then publish

- Preview: run `npm start` and open the tab, e.g. http://localhost:8080/technology/. Drafts show with a "Draft" badge.
- Publish: remove `draft: true`, then commit and push (see README). The site rebuilds itself in about a minute.

## Articles published elsewhere

To list a LinkedIn article or magazine piece on its tab, add it to `articles` in `src/_data/writing.json`:

```json
{ "title": "My LinkedIn article", "where": "LinkedIn", "category": "Leadership",
  "url": "https://www.linkedin.com/pulse/...", "date": "2026-11-02", "summary": "Optional." }
```
