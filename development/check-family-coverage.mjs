import { readFileSync } from 'node:fs';
const inventory = JSON.parse(readFileSync(new URL('./family-coverage-inventory.json', import.meta.url), 'utf8'));
const policy = JSON.parse(readFileSync(new URL('./linguistic-coverage-policy.json', import.meta.url), 'utf8'));
const required = ['lexicalFamily','nounClassification','verbsAndTenses','participlesAndGerunds','adjectivesAndAdverbs','lexicalNegatives','phrasesAndCollocations','senseAndContextReview'];
const seen = new Set();
const open = [];
for (const row of inventory.records) {
  if (!row.base || seen.has(row.base)) throw Error('Duplicate or absent source headword: '+row.base);
  seen.add(row.base);
  const pending = required.filter(key => {
    const review = row.review?.[key];
    // A bare "verified" string is insufficient: require an auditable record.
    if (!review || typeof review !== 'object') return true;
    if (review.status === 'not_applicable' || review.status === 'rare_recognition_only') return !String(review.reason || '').trim();
    return review.status !== 'verified' || !String(review.reviewedBy || '').trim() || !String(review.evidence || '').trim();
  });
  if (pending.length) open.push({base:row.base,pending});
}
console.log(JSON.stringify({policy:policy.version,headwords:seen.size,reviewComplete:seen.size-open.length,reviewPending:open.length,pending:open},null,2));
if (open.length) process.exitCode = 1;
// This is a review-completeness gate, not a substitute for grammar validation,
// exact exam coverage, browser tests, or verification that exercises are loaded.
