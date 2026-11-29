# Workflow: /deployment-check

## Description
Verifies production environment variables, Cloud Run configuration, Secret Manager bindings, Firebase rules, and health endpoints.

## Execution Steps
1. Verify `.env.example` contains all required variables for Gemini, Firebase, and Google Maps.
2. Verify `infrastructure/firebase/firestore.rules` and `infrastructure/firebase/storage.rules` enforce project-level access control.
3. Verify `server/Dockerfile` builds cleanly without dev dependencies.
4. Verify `/health` endpoint responds with healthy status and correct service version.
