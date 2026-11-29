# Workflow: /check-sample

## Description
Executes the deterministic rule engine checks on `samples/sample_plan_data.json`, compares findings against `samples/answer_key.json`, and reports matches, misses, and false alarms.

## Execution Steps
1. **Load Inputs**:
   - Read confirmed ground truth plan data: `samples/sample_plan_data.json`.
   - Read ground truth answer key: `samples/answer_key.json`.
   - Read municipal knowledge base: `knowledge/kmc_building_rules.txt`, `knowledge/nbc_2016_extracts.txt`, `knowledge/eco_niwas_samhita.txt`.

2. **Execute Checks**:
   - Run the 6 core checks in `rule-engine/src/engine.ts`.
   - Collect all produced four-part findings.

3. **Compare & Report**:
   - For each planted error in the answer key:
     1. Unventilated bathroom
     2. Tight staircase tread/width
     3. West-facing bedroom window heat ingress
     4. Rear boundary setback encroachment
   - Verify that all planted errors are found (`Must fix`).
   - Verify that compliant rooms/areas are correctly identified (`Looks fine`).
   - Verify zero false alarms and zero fabricated municipal clauses.
