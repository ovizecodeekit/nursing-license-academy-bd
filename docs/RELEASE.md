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


## Expansion milestone
- 50 draft lessons (all 12 anatomy and all 12 physiology lesson slots; one introductory lesson for each other study module), 204 original draft MCQs, 204 question-derived draft flashcards, and 50 original concept maps.
- 215 upcoming lesson titles explicitly cover all remaining editorial slots, not counted as ready content.
- 20 deterministic, 100-question mixed practice forms, each containing all 25 academic study modules. Questions repeat between forms, and the duration is an illustrative practice choice. These are not reviewed curated mocks.
- Local progress can be exported and restored using a structurally validated JSON backup without registration; unsupported or malformed files are rejected.
- BNMC source register distinguishes the 2023 curriculum, the 2024 pre-print posted in 2025, and historical examination notices. Current exam settings and final current curriculum are unresolved.
- Full release check must remain failing until completed source verification, qualified review, and all target counts are met.

## Professional nursing milestone
- 74 draft lessons, 300 original draft MCQs, 300 question-derived draft flashcards and 74 concept maps.
- All planned lesson slots in basic Anatomy and Physiology plus Nursing Management, Education, Research, Biostatistics, Informatics and Professional English are authored as draft material.
- 191 editorial topics remain upcoming. Targets for question bank, reviewed illustrations, flashcards and clinical approval still remain unmet.

## 101-lesson milestone
- Published draft content: 101 lessons, 408 original draft MCQs, 408 question-derived draft flashcards, 101 concept diagrams.
- 13 of the 28 editorial study modules now reach the planned lesson allocation: five basic medical science subjects; Infection Prevention and Control; Forensic Nursing/Laws/Ethics; and six professional subjects.
- Remaining roadmap has 164 upcoming lessons. These are not counted as published.
- 20 fixed draft mixed practice forms remain functional. They are not independently approved mock exams.
- Structured release manifest and verification register distinguish actual human review, official evidence and draft counts.
