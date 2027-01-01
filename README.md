# Nursing License Academy BD

Independent, free, bilingual study platform for the BNMC BSc Nursing licensing examination. **Development preview, not a clinically reviewed V1 release.**

## Local development

Node.js 24 and pnpm. No authentication, database, API keys or environment variables required. All student state is stored in browser localStorage. Content is versioned in GitHub.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Production output is static in `out/`. Vercel can build the Next.js app using `pnpm build`. Do not advertise the preview as a complete or official exam preparation resource.

## Implemented

- Six-phase subject catalogue, bilingual draft lesson reader, global search, responsive navigation, dark mode, favicon
- Local lesson completion, bookmarks, quiz and timed mock sessions, history, dashboard, flashcards, plan, preferences and validated backup export/restore/reset
- Static generation for all routes; configurable mock settings and 20 fixed draft practice forms; refresh-safe expiry and option ordering
- Transparent content targets, complete editorial topic roadmap and pending-review pages

## Not complete

- 265 planned lessons / 4,000 distinct questions / 300+ illustrations / 1,000+ cards / 20 curated mocks.
- Qualified clinical review, source checking, verified BNMC exam settings and authentic past-paper permission.
- No clinical dosing/normal-value references until verified and reviewed.
- The client-only assessment engine is for practice, not high-stakes testing: answer keys can be inspected with developer tools.
- No cloud sync, login, database or admin dashboard by revised user decision; changes via GitHub review.

See [release gates](docs/RELEASE.md).
