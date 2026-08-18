# ymerkli.com

Source for my personal website and blog, live at [ymerkli.com](https://ymerkli.com/). I write mostly
about AI evaluation, interpretability, and whatever small experiments I've been running.

Built on [AstroPaper](https://github.com/satnaing/astro-paper) by Sat Naing, with some additions of
my own (interactive React charts, an importer for posts written elsewhere). Deployed to Netlify.

## Tech stack

- [Astro](https://astro.build/) with [MDX](https://mdxjs.com/) and [React](https://react.dev/) islands, TypeScript throughout
- [TailwindCSS](https://tailwindcss.com/) for styling
- [Pagefind](https://pagefind.app/) for static search
- [regl-scatterplot](https://github.com/flekschas/regl-scatterplot) for the interactive charts
- [Satori](https://github.com/vercel/satori) and [resvg](https://github.com/yisibl/resvg-js) to generate an OG image per post
- [Giscus](https://giscus.app/) for comments
- [Netlify](https://netlify.com/) for hosting (Node 22, `pnpm run build`, publishes `dist/`)

## Running locally

```bash
pnpm install
pnpm run dev        # http://localhost:4321
```

Or with Docker:

```bash
docker compose up -d
```

## Project structure

```bash
/
├── public/
│   ├── blog/            # per-post images and interactive HTML, written by the import script
│   ├── data/            # paper PDFs, survey datasets served to the client
│   └── pagefind/        # generated at build time
├── scripts/
│   ├── import_learning_post.py   # imports a Markdown post from my notes repo
│   └── state-of-ai/              # Python analysis pipeline behind the survey post
├── src/
│   ├── components/
│   │   └── state-of-ai/          # React scatterplot components used from MDX
│   ├── data/
│   │   ├── blog/                 # the actual posts
│   │   └── blog_examples/        # upstream AstroPaper docs, kept for reference only
│   ├── layouts/
│   ├── pages/
│   ├── config.ts                 # site title, author, timezone, pagination
│   └── content.config.ts         # frontmatter schema
└── astro.config.ts
```

`src/data/blog_examples/` is not part of the content collection (the glob in `content.config.ts` only
picks up `src/data/blog`), so nothing in there is published. It's the upstream theme documentation,
which is genuinely useful when I forget how something works.

## Writing a post

Add a `.md` or `.mdx` file to `src/data/blog/`. The frontmatter schema lives in
`src/content.config.ts`; `title`, `description`, and `pubDatetime` are required and the rest have
defaults:

```yaml
---
author: Yannick Merkli
pubDatetime: 2026-07-29T12:00:00Z
title: "How a Transformer Takes a Max"
slug: how-a-transformer-takes-max
featured: true
draft: false
tags:
  - mechanistic-interpretability
description: >
  Shown in post listings, RSS, and the generated OG image.
hideEditPost: true
---
```

Files prefixed with `_` are ignored. `draft: true` keeps a post out of the build, and a `pubDatetime`
in the future keeps it hidden until then (with a 15 minute margin, set in `config.ts`).

For posts drafted in my notes repo, `scripts/import_learning_post.py` handles the mechanical part:
it copies referenced images into `public/blog/<slug>/`, embeds sibling interactive HTML as an iframe
with the PNG as a `<noscript>` fallback, strips the leading H1, rewrites inter-post links, and writes
the frontmatter.

## Commands

| Command                | Action                                                        |
| :--------------------- | :------------------------------------------------------------ |
| `pnpm install`         | Install dependencies                                          |
| `pnpm run dev`         | Dev server at `localhost:4321`                                |
| `pnpm run build`       | Type check, build to `./dist/`, then index with Pagefind      |
| `pnpm run preview`     | Preview the production build                                  |
| `pnpm run sync`        | Regenerate Astro types                                        |
| `pnpm run lint`        | ESLint                                                        |
| `pnpm run format`      | Prettier, `format:check` to only check                        |
| `docker compose up -d` | Same as `dev`, in a container                                  |

## Google site verification (optional)

Set `PUBLIC_GOOGLE_SITE_VERIFICATION` in `.env` and the meta tag gets added to `<head>`. Without it,
the tag is omitted.

## Credits

Theme: [AstroPaper](https://github.com/satnaing/astro-paper) by
[Sat Naing](https://satnaing.dev) and [contributors](https://github.com/satnaing/astro-paper/graphs/contributors).
Licensed under the MIT License.

Contact details are on the [about page](https://ymerkli.com/about/).
