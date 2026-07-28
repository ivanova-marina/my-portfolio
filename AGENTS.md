<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Overview

This repository contains a personal portfolio site for a frontend developer based in Japan.

The site should present:

- professional frontend work
- personal projects
- art / illustration on a separate page

The current priority is to build a strong English version first. A Japanese version may be added later.

# Stack

- Next.js `16.2.4` with App Router
- React `19`
- TypeScript
- Tailwind CSS `4`
- ESLint `9`
- Vercel is the expected first deployment target

Planned but not yet implemented:

- Vitest
- localization / bilingual support

# Source Of Truth

- Use `TODO.md` as the working task list for portfolio planning and implementation priorities.
- Treat `TODO.md` as an internal planning document. It is intentionally gitignored and should stay out of commits unless the user explicitly asks otherwise.

# App Structure

- Route files live in `app/`.
- Current top-level routes include:
  - `app/page.tsx`
  - `app/work/page.tsx`
  - `app/about/page.tsx`
  - `app/art/page.tsx`
- Contact content currently lives within `app/about/page.tsx`; there is no separate `app/contact/page.tsx` route.
- Keep route structure simple unless the user asks for a larger content model or localization architecture.

# Coding Rules

- Before changing Next.js behavior, read the relevant documentation in `node_modules/next/dist/docs/`.
- Prefer simple App Router patterns and avoid adding complexity unless the user asks for it.
- Keep content-driven pages easy to edit. For now, inline data structures in route files are acceptable when they improve clarity.
- Use TypeScript for new code and keep types explicit when the shape is non-trivial.
- Preserve NDA-safe wording in portfolio content. Do not add client-identifying or confidential details unless the user explicitly confirms they are safe to publish.
- Do not introduce new dependencies unless they solve a clear need for this portfolio.
- Do not add tests, i18n infrastructure, CMS integration, or deployment-specific code unless the related task is active.
- When changing copy, keep the user's voice: professional, clear, slightly personal, and not overly corporate.

# Coding Style

- Follow the style already present in the file you are editing.
- Prefer descriptive names over short names.
- Keep components straightforward and readable.
- Use `PascalCase` for React component file names instead of `kebab-case`.
- Keep JSX structure clean and section-oriented for content pages.
- Use Tailwind utility classes directly in components unless reuse clearly justifies extraction.
- Avoid unnecessary comments. Add comments only when they explain non-obvious intent.
- Avoid premature abstractions. This is a portfolio site, so simple code is usually better than clever code.

# Content Style

- Write portfolio copy in plain, natural English.
- Prefer specific responsibilities over vague claims.
- Emphasize product thinking, frontend craft, usability, and visual sensibility.
- Keep art content connected to the overall personal brand, but distinct from professional work.
- Avoid exaggerated self-promotion. The tone should feel confident, thoughtful, and grounded.

# Verification

- For code changes, prefer lightweight verification first.
- Use `npm run lint` when relevant and feasible.
- If adding behavior that affects layout or routing, verify the affected route when possible.
- If the environment blocks execution, report that clearly instead of guessing.
