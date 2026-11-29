# NirmanSathi Workspace Rules (14 Mandatory Directives)

Team: APEX WARCODE  
Platform: Google Cloud Run + Firebase Hosting  
Core AI: Google Gemini API  

Every agent, subagent, and engineer operating in this repository must strictly adhere to these 14 rules without exception:

1. [01-project-architecture.md](.agents/rules/01-project-architecture.md): **Read Brief & Contract First**. Read `AGENTS.md`, `brief/BRIEF.md`, and `contract/index.ts` first. Never rewrite working modules without inspecting dependencies.
2. [02-contract-first.md](.agents/rules/02-contract-first.md): **Contract-First Development**. The data contracts in `contract/` are the single source of truth across all layers. Validate schemas before coding milestones.
3. [03-no-fake-data.md](.agents/rules/03-no-fake-data.md): **Zero Fake Data & Real Integrations**. No static mock results, fake delays, or simulated processing in production.
4. [04-ai-extraction.md](.agents/rules/04-ai-extraction.md): **AI Never Decides Final Numbers**. AI vision proposes candidates with confidence and source bounding boxes. Only owner-confirmed values enter rule calculations and 3D geometry.
5. [05-deterministic-rules.md](.agents/rules/05-deterministic-rules.md): **Deterministic Building Rules Engine**. All compliance checks execute via 100% deterministic code calculations with zero AI hallucination.
6. [06-source-verification.md](.agents/rules/06-source-verification.md): **Verified Knowledge Only**. Rule values originate strictly from `knowledge/` (KMC, NBC 2016, ENS 2021). Never invent limits or clauses.
7. [07-owner-consent.md](.agents/rules/07-owner-consent.md): **Owner Consent & Privacy Notice**. No plan changes without explicit owner approval. Mandatory trilingual consent modal before upload.
8. [08-version-control.md](.agents/rules/08-version-control.md): **Immutable Version Control**. Every accepted fix creates a new saved immutable version (`v1` -> `v2` -> `v3`). Previous versions are never overwritten.
9. [09-privacy-security.md](.agents/rules/09-privacy-security.md): **Privacy, Security & Erasure**. Firebase Auth, Firestore security rules, server-side Secret Manager, and a functional "Delete My Data" feature.
10. [10-metric-units.md](.agents/rules/10-metric-units.md): **Metric Units Everywhere**. Metres ($m$) and square metres ($m^2$) canonical throughout. Normalize incoming units; never assume scales.
11. [11-mobile-first.md](.agents/rules/11-mobile-first.md): **Phone-First Trilingual Interface**. Mobile-first responsive layouts ($\ge 48\text{px}$ touch targets) with rapid switcher for English, Hindi (हिंदी), and Bengali (বাংলা).
12. [12-illustrative-assets.md](.agents/rules/12-illustrative-assets.md): **Illustrative Labeling on All Visuals**. Every AI render/clip must prominently display "ILLUSTRATIVE – NOT AN ENGINEERING DRAWING". 3D geometry is extruded deterministically.
13. [13-testing-required.md](.agents/rules/13-testing-required.md): **Done Means Proven**. Every milestone must pass unit tests, integration tests, and mobile walkthrough before sign-off.
14. [14-deployment-quality.md](.agents/rules/14-deployment-quality.md): **Deployment Quality & Secret Isolation**. Production deployable on Cloud Run + Firebase. Ask for credentials when missing; never mock or invent keys.
