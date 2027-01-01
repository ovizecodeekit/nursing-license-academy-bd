# Release gates
- [x] Public no-login architecture, local browser storage
- [x] Curriculum catalogue and starter content
- [x] Practice / timed mocks, progress, flashcards, study planner
- [ ] Complete all 265 planned lessons, 4,000 unique MCQs, 300+ illustrations, 1,000+ flashcards, 20 curated mocks
- [ ] Review complete current BNMC BSc curriculum and examination pattern
- [ ] Verify permission and authenticity for previous papers
- [ ] Qualified human clinical review; review record for each reference, fact, diagram and question
- [ ] Accessibility and security review, deployment and production smoke tests

Source: BNMC revised BSc Nursing curriculum dated 18 July 2023. This has been located, but current applicability and detailed coverage need verification. Academic exam marks must not be equated with licensing exam rules. No claim of official endorsement or pass guarantee.

Drafts must be clearly marked and not counted as approved. Preview pages are noindex via robots.txt until official release.

The 25-course academic crosswalk is recorded in [CURRICULUM-MAP.md](CURRICULUM-MAP.md); final lesson-level mapping and current edition applicability are open. Architecture amendment: no accounts, cloud datastore, protected admin or server exam integrity. Local storage and reviewed source changes in GitHub are the selected workflow.

## Preview milestone status
- 28 draft lessons, 116 distinct original draft MCQs, 116 question-derived study flashcards, 28 conceptual diagrams; every planned study module has an introductory lesson.
- Initial software preview passed lint, strict TypeScript, 10 unit / data-integrity tests, 4 browser E2E tests and a local production build. First production Vercel build returned READY and the homepage, curriculum, practice and ADPIE lesson returned HTTP 200.
- No clinical approval, verified previous papers, official licensing rules or complete question/lesson quotas. Production hosting is not equivalent to full educational release; metadata and headers remain noindex.
- No reviewed anatomical/clinical illustrations yet. Original concept diagrams are draft educational visuals and are tracked separately.
