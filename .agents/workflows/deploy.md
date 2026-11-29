# Workflow: /deploy

## Description
Deploys the NirmanSathi Cloud Run service and web application, configures Secret Manager environment variables, runs verification checks against the live public URL, and tests mobile responsiveness.

## Execution Steps
1. **Pre-flight Check**:
   - Run `/safety-audit` to ensure zero banned words and zero hard-coded credentials.
   - Verify all tests pass (`/check-sample`).
2. **Build & Package**:
   - Containerize gateway and application with Docker.
3. **Cloud Run Deployment**:
   - Deploy container to Cloud Run with memory/CPU limits and spending cap configured.
   - Map Secret Manager secrets for Gemini API Key, Maps API Key, and Firebase configuration.
4. **Live Verification**:
   - Access live public URL on mobile viewport.
   - Run sanity check: sign in, upload drawing, verify live rule engine response, test "Delete My Data".
