# Workflow: /demo-run

## Description
Walks the entire homeowner journey through the browser subagent at mobile phone width ($390 \times 844\,\text{px}$), capturing screenshots and testing responsiveness and trilingual support.

## Execution Steps
1. Launch local test server or connect to live address.
2. Delegate to browser subagent with viewport configured to mobile device dimensions.
3. Walkthrough sequence:
   - Step 1: Open landing page, review consent notice, toggle language (EN -> HI -> BN).
   - Step 2: Upload floor plan drawing.
   - Step 3: View interactive confirmation overlay; inspect low-confidence flags; confirm plan data.
   - Step 4: Review findings list with 4-part cards and builder questions.
   - Step 5: Answer site environmental questions; view live AQI hints and sun trajectory.
   - Step 6: Review fix proposals; accept fix; verify creation of immutable revision `v2`.
   - Step 7: Interact with 3D model, move sun slider from morning to afternoon, toggle before/after.
   - Step 8: View owner packet and test "Delete My Data" feature.
4. Capture screenshots for every step and compile walkthrough artifact.
