# Workflow: /run-tests

## Description
Executes unit tests, integration tests, contract validation, and check sample tests across the monorepo packages.

## Execution Steps
1. Run contract validation: `scripts/validate-contract.js`.
2. Run rule engine deterministic checks: `scripts/check-sample.js`.
3. Run mathematical and geometry unit tests (solar angle calculations, setback boundaries, staircase ergonomics).
4. Output test results with pass/fail counts and terminal execution proofs.
