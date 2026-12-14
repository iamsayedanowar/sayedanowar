# AI agent guidelines for developer portfolio

Portfolio and blog website built with Next.js 16 (App Router).

**Stack**: TypeScript, React 19, Tailwind CSS v4, shadcn/ui, MDX, Vitest, pnpm, Vercel

**Important**: this Next.js version has breaking changes. Read the Next.js rules at the end of this file before writing code.

## Workflow

1. Read the surrounding code first and follow its existing patterns.
2. Make the smallest change that solves the task. Do not refactor unrelated code.
3. Complete the checks under "Definition of done" before reporting the task as finished.

## Commands

Use pnpm, not npm or yarn.

| Command             | Purpose                                                   |
| ------------------- | --------------------------------------------------------- |
| `pnpm dev`          | Dev server                                                |
| `pnpm build`        | Production build                                          |
| `pnpm test:run`     | Vitest, single run                                        |
| `pnpm test`         | Vitest, watch mode (does not exit; avoid in agent shells) |
| `pnpm lint`         | ESLint                                                    |
| `pnpm lint:fix`     | ESLint with `--fix`                                       |
| `pnpm format:check` | Prettier check                                            |
| `pnpm format:write` | Prettier write                                            |
| `pnpm check-types`  | Type checking (`tsc --noEmit`)                            |

A dev server is already running at `http://localhost:3000`. Use it to test pages and routes instead of starting another one.

## Definition of done

Run the checks and fix any failures your change introduced:

```bash
pnpm check-types && pnpm lint && pnpm test:run && pnpm format:check
```

- For UI changes, check the affected pages in both light and dark mode.
- For routing, metadata, MDX, or config changes, also run `pnpm build`.
- State anything you could not verify.

## Project structure

| Path                                   | Purpose                                     |
| -------------------------------------- | ------------------------------------------- |
| `src/app/`                             | App Router pages, layouts, metadata routes  |
| `src/components/`                      | Shared UI components                        |
| `src/registry/`                        | Reusable UI primitives and components       |
| `src/features/`                        | Feature modules: `doc`, `blog`, `portfolio` |
| `src/features/portfolio/data/`         | Portfolio data                              |
| `src/config/site.ts`                   | Site config                                 |
| `src/hooks/`, `src/lib/`, `src/utils/` | Hooks, libraries, utilities                 |
| `components.json`                      | shadcn/ui config                            |
| `.env.local`                           | Local environment variables                 |

## Content system

- All content is MDX under `src/features/doc/content/blog/`.
- A file's category comes from its immediate subfolder name. Do not declare it in frontmatter; move the file to change its category.
- Access content through `src/features/doc/data/documents.ts` (`getAllDocs`, `getDocBySlug`, `getDocsByCategory`, `getBlogPosts`).
- `src/features/blog/` is for rendering only. It gets data from `features/doc` and does not read content files itself.
- When adding a post, follow the frontmatter of an existing one.

## Coding guidelines

- TypeScript strict mode. Add explicit types where inference is unclear, and avoid `any`.
- Use Server Components by default. Add `"use client"` only for state, effects, event handlers, or browser APIs.
- Follow SOLID principles: keep modules and components small and single-purpose.
- Use kebab-case file names and descriptive identifiers.
- Comment to explain "why", not "what".
- Use Tailwind CSS v4 syntax and support dark and light modes.
- No emojis in code, comments, or commit messages.
- Use sentence case for headings in Markdown, MDX, and prose (capitalize only the first word and proper nouns).

## Boundaries

- Never commit `.env.local` or print its values.
- Ask before adding or upgrading dependencies.
- Do not edit the block between the `nextjs-agent-rules` markers below.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->