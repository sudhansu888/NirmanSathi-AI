# Rule 3: Zero Fake Data & Real Integrations Standard

1. Every feature must work end to end using real APIs and services.
2. No static or hard-coded application results in production routes.
3. No fake API responses or simulated processing.
4. No mock delays presented as actual AI processing.
5. No fake authentication or database operations.
6. No placeholder functionality in an accepted milestone.
7. Temporary fixtures and sample data are permitted only during early scaffolding and automated unit tests. They must be clearly isolated under `fixtures/` and never leak into production endpoints.
