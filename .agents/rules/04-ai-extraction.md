# Rule 4: AI Extraction Separation & Numerical Governance

1. AI never decides final numbers. AI vision only extracts or proposes candidate numerical values from architectural drawings.
2. Every extracted numerical value must preserve:
   - Extracted value and detected unit.
   - Confidence score ($0.0$ to $1.0$).
   - Source drawing page and region bounding box.
   - Extraction status (`needs_confirmation` vs `confirmed`).
3. Maintain three strict data categories:
   - `ai_extracted`: Raw proposal from vision models.
   - `owner_confirmed`: Explicitly validated or edited by homeowner.
   - `system_calculated`: Derived by deterministic code from confirmed values.
4. Only `owner_confirmed` inputs may enter building-rule calculations and final 3D geometry generation.
5. If a required value is missing or uncertain, stop and prompt the homeowner for confirmation.
