# Company review agents

Each JSON file is one independently maintained company lesson. Assign different company files to parallel agents; one agent owns a company's file during a review. The parent reviewer integrates and publishes the batch.

Preserve the learning sequence: recognisable products or services, basic operating mechanics, distinctive company questions and risks, then financial interpretation. Explain unfamiliar terms before using them. Do not add a generic share-ownership tutorial or repeat the overview in the deeper explanation.

Follow the repository-root plain-language standard for every review and future company addition. Refex is the concrete style example: explain the actual work, the customer, the payment and the costs. An industry label is not an explanation. Describe unfamiliar objects and tasks before using their technical names; define essential terms locally. Review all existing pre-financial fields for assumed knowledge, including research prompts, rather than simplifying only the opening paragraph.

Use primary company or exchange disclosures. Keep scope and dates clear. A prospectus does not establish exchange admission. Use `listingLabel` when current listing status is unverified. Distinguish historical or discontinued businesses from current offerings. Do not claim a clinical or nutritional benefit from brand positioning.

Actual financial amounts belong only in `financialNotes` or a verified `financial` record. Preserve existing snapshots unless a separately authorised financial review establishes a correction. Never allocate company profit to a brand from its sales share. Keep period, units, standalone/consolidated scope and the profit definition together. Pending verification is different from non-disclosure.

Maintain the existing JSON schema: summary, description, money, customers, drivers, four quick answers, groups, basics, steps (with an optional stepsTitle), specifics, five watch entries (question, reason, investigation guidance), risks, three helps, three or four hurts, context, primary sources, final financialNotes and checked date. Every company uses the same page, so there is no layout switch and no quiz. Optional catalogue or listing corrections must be supported by the cited source. Checking lesson sources does not re-date every legacy catalogue entry.

After editing, run `node scripts/build-company-lessons.cjs` from the repository root. The generated `dist/profile-lessons.js` is not the authoring source. Run `node --test tests/*.test.cjs` and `node scripts/build-company-lessons.cjs --check`; the parent reviewer handles combined browser checks and publishing. Avoid changing other company files or shared rendering code during parallel research.

The lesson format is defined once in `content/lesson-template/template.json` (each section's purpose, size limits and the rules a lesson cannot break). Run `node scripts/check-lessons.cjs <company>` before publishing: errors block publishing, warnings (undefined abbreviations, vague labels, very long sentences) need a person to read them. The template, not an existing lesson, is the source of truth for structure; Refex remains the style example.

New lessons can also be drafted from sources with `scripts/draft-lesson.cjs` and approved with `scripts/publish-draft.cjs`; drafts live in `content/drafts/` (local and git-ignored) and are not read by the site until approved. A person must read every draft, especially its risks, company boundaries and any evidence marked "to check by hand".

Business-coverage reviews must include the official business/brand map, relevant subsidiaries or associates, and recent completed or proposed changes. Record the reviewed sources and limitations per company in `content/source-reviews/`; a whole-company coverage pass does not establish that every product variant was verified. Use `content/companies/<id>.json` for searchable product names and catalogue descriptions. Avoid adding a second `products` list to a lesson: legacy overrides can hide catalogue updates. Recheck the effective rendered list after loading the company and lesson bundles together.

Before publishing a changed summary, quick answer, business group or product list, update the company’s source-backed business map in `content/business-reviews/`. Its scope fingerprint must match the current source files; each independently identified material activity must be visible in the final page. Current business-directory and group-structure sources must be available to the reader. Keep a short limitations/exclusions note. Never edit the legacy baseline merely to pass tests.

Check the default rendered reading path as well as the JSON: define unfamiliar words at the encounter, keep financial ratios/percentages and accounting metrics in the final figures section, and preserve every research question’s practical investigation instructions. Do not restore long duplicate paragraphs just because a source field is not rendered.
