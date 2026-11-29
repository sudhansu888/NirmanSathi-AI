# Workflow: /start-step

## Description
Reads the brief and contract, restates the current step objectives, produces a formal implementation plan, and requests user approval before modifying code.

## Execution Steps
1. **Context Ingestion**:
   - Re-read `brief/BRIEF.md`.
   - Re-read `contract/contract.json` and `contract/index.ts`.
   - Review the 14 workspace rules in `AGENTS.md`.

2. **Step Scoping**:
   - Restate the exact scope, user-facing behavior, and acceptance criteria for the target step (Steps 0 through 8).
   - Identify which files and folders will be created or updated.

3. **Implementation Plan Generation**:
   - Write or update the artifact with the step-specific implementation plan.
   - Request user feedback and confirmation before touching code.
