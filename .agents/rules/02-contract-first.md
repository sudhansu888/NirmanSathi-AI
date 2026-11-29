# Rule 2: Contract-First Development

1. The data contract in `contract/` is the single source of truth across frontend, backend, rule engine, and 3D visualization.
2. The contract must be finalized, schema-validated, and verified before the blueprint reader, rule engine, or 3D builder is modified.
3. Every change to data shapes must be synchronized across:
   - `contract/index.ts` (TypeScript types)
   - `contract/contract.json` & individual schemas (`plan.schema.json`, etc.)
   - `packages/shared-contract/`
   - Frontend and backend validators (Zod/JSON Schema).
4. Run `/validate-contract` before declaring contract changes complete.
