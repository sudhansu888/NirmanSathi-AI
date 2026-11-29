# Workflow: /validate-contract

## Description
Validates that TypeScript types and JSON Schemas agree, ensures sample PlanData passes schema validation, detects breaking changes in contract definitions, and rejects missing mandatory properties.

## Execution Steps
1. Ingest `contract/index.ts` and `contract/contract.json` (as well as individual schemas: `plan.schema.json`, `finding.schema.json`, `version.schema.json`, `site-study.schema.json`).
2. Run automated validation script `scripts/validate-contract.ts` (or `scripts/validate-contract.js`).
3. Validate:
   - `samples/sample_plan_data.json` matches `plan.schema.json`.
   - `samples/answer_key.json` findings match `finding.schema.json`.
   - Edge case: PlanData with missing mandatory fields (e.g. missing `plot` or `rooms`) is correctly rejected.
4. Output structured contract validation report.
