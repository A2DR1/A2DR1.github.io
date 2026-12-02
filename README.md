# Austin Shen — Personal Site

A simple single-column academic site built with Next.js (App Router), TypeScript and Tailwind CSS, deployed on Vercel.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Bio, news, publications, research, experience and skills |
| `/projects` | Featured side projects plus public GitHub repos (fetched on the server, refreshed hourly) |
| `/blog` | Post listing, built from markdown files in `content/blog` |
| `/blog/[slug]` | Individual post (statically generated) |

Static files in `public/`: `headshot.jpg` (the photo on the home page) and `austin_shen_cv.pdf` (linked as "CV").

## Editing content

- **Home page:** the data arrays at the top of `app/page.tsx` (news, publications, research, experience).
- **Projects:** the `featured` array in `app/projects/page.tsx`.
- **Photo / CV:** replace `public/headshot.jpg` or `public/austin_shen_cv.pdf`, keeping the file names.

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optionally copy `.env.local.example` to `.env.local` and set `GITHUB_TOKEN` to raise the GitHub API rate limit for the repo list on `/projects`. On Vercel, set the same variable under Project Settings → Environment Variables. Without it the site still works; if GitHub can't be reached, `/projects` shows a link to the GitHub profile instead of the list.

## Writing a blog post

Posts are markdown files in `content/blog`. The file name is the URL slug, so
`content/blog/my-post.md` is served at `/blog/my-post`. Each file starts with
front matter:

```markdown
---
title: "My Post Title"
date: "2026-01-31"
excerpt: "One or two sentences shown on the list page."
tags: [lean4, research]
---

Body in GitHub-flavoured markdown. Fenced code blocks are syntax highlighted,
including ```lean.
```

Commit and push; Vercel rebuilds the site and the post is live.

## Project structure

```
├── app/
│   ├── layout.tsx           # Root layout with Navbar + Footer
│   ├── page.tsx             # Home page
│   ├── projects/page.tsx    # Projects page
│   └── blog/
│       ├── page.tsx         # Blog listing (reads content/blog)
│       └── [slug]/page.tsx  # Individual post (static)
├── content/blog/*.md        # Blog posts (front matter + markdown)
├── components/
│   ├── ui.tsx               # Shared layout pieces (page, headings, entry list, links)
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/blog.ts              # Markdown loader and renderer
├── public/                  # headshot.jpg, austin_shen_cv.pdf, icons
└── vercel.json
```
