# Unresolved official and clinical verification

The following are release blockers, not claims that the rules are absent. The BNMC-linked sources located so far are listed on the site's References page. The historical notices are not treated as requirements for a future examination sitting.

| Requirement | Status | Evidence needed |
|---|---|---|
| Applicable BSc 4-year curriculum | Partly verified (2023 curriculum; later pre-print marked 2024) | Final approved edition and applicability to cohort |
| Comprehensive licensing blueprint | Unverified | Official course-specific topic and weighting specification |
| Question count | Unverified | Current sitting official notice or official format guidance |
| Duration/time limit | Historical evidence only | Current sitting official notice; February 2025 notice documented a planned 100-minute window |
| Scoring | Unverified | Official marks per question and total score |
| Pass threshold | Unverified | Licensing-specific pass rule, not academic GPA threshold |
| Negative marking | Unverified | Current official marking guidance |
| Eligibility | Historical application documents only | Current sitting official notice and eligibility requirements |
| Past papers | No authorized verified papers supplied | Authenticity, year, programme and republication permission |

## How to close
- The product owner should identify the intended BNMC cohort/sitting and obtain the final relevant official documents.
- A qualified nursing/medical reviewer must inspect lesson text, bilingual explanations, original questions and rationales, terminology, illustrations and citations, recording actual approvals with dates and evidence.
- An editorial reviewer should verify language, citation granularity and pedagogical quality.
- For official rules and review records, record actual source links, cohort, review reference and reviewer details as appropriate in `data/release-manifest.ts`. Never set a status to approved without the underlying review.
- Run `pnpm release:check`. This checks all counts plus presence of documented review and rule records. It intentionally fails today. A passing check does not itself prove validity of evidence: human review is required.
