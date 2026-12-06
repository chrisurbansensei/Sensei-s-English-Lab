# Master Lexicon — Development Journal

## V2.2.0-dev.001 · 2026-12-06

- Baseline Part 1 commit: 1b16ffe1d032adcd954416f4a6e1110765e456eb.
- Part 2 source and grammar engine commit: 35a2fa13c5897254bdb719287a8757b1ab745886.
- Priority: complete existing B1/B2 families before wider general/topic-specific A1–C2 lexicon.
- Binding scope distinction: the new master grammar policy in checkpoint-001.mjs supersedes the earlier eight-passive limitation for the Master Lexicon only. The existing student Dojo and its eight-pattern default are unchanged.
- All 12 active and 12 passive tense/aspect patterns represented; four marked passives require explicit review and approval per sense and are excluded from ordinary B1/B2 practice.
- Source audit: 395/395 original headwords, 320/320 exact exam targets and 346 accepted answer occurrences preserved across the existing expanded database; exact source and exam comparisons passed.
- New batch: 12 of 276 source groups, 18 source headwords, 229 lexical/expression rows (72 nouns, 50 adjectives, 18 adverbs, 20 verbs, 69 expressions), 43 draft verb-sense records. This is an additive editorial overlay, not a fully certified dictionary.
- Tests: validateData() passed in Node.js; selfTest() passed with 576 master fixture combinations and 480 default Dojo fixture combinations. Local files matched GitHub blob IDs 3a203b9fc73f82d3b858e60d568e130183b9be0e and 532183773694d74b47e9764733828c1df459ed52.
- No live game integration or teacher certification. No new exercise contexts certified. All rare passive approvals for real senses remain empty.
- Outstanding: canonical stable lemma/sense IDs, sense-specific noun countability and classification, complete word-family reconciliation, pronunciation, variants, attestation, register, CEFR where supported, full expressions and contexts, nonfinite/modal constructions, pedagogical feedback, and application integration.
- Resume: zero-based source group index 12 in development/family-database-a-f.json. Continue editorial review of remaining 264 groups, then close outstanding verification and integration gates for all groups. Do not equate editorial-pass status with completion.
- Every checkpoint: commit source + cumulative journal to GitHub; also provide local ZIP. Never overwrite an earlier checkpoint or alter live applications without validation.

### Reproduce current module tests (Node.js)

From this directory:

```sh
node --input-type=module -e 'import {validateData} from "./checkpoint-001.mjs"; import {selfTest} from "./master-verb-engine.mjs"; console.log(validateData(),selfTest())'
```

The local checkpoint ZIP contains the new modules and journal, not the entire inherited repository. For a full independent copy, download the ZIP of the pinned Part 2 GitHub commit in the release manifest. The earlier files are inherited unchanged on the Part 2 branch.
