# NirmanSathi: Project Brief

## Overview & Flow
NirmanSathi provides an independent AI "second opinion" for Indian home builders and plot owners reviewing architectural floor plans before construction begins.

The user flow is strictly structured in 8 steps:
1. **Consent & Upload**: Homeowner reviews the safety consent notice, then uploads architectural drawings (PDF/image) along with site plot details, location, and optional builder notes.
2. **Read & Confirm**: The drawing is analyzed by multimodal vision to extract structured plan data (rooms, dimensions, doors, windows, setbacks). The owner confirms or edits all counts and measurements overlaid on the plan drawing.
3. **Review & Four-Part Findings**: A deterministic rule engine runs checks against official local municipal bylaws (KMC) and national standards (NBC 2016, Eco Niwas Samhita 2021). Every finding provides:
   - One of three labels: `Must fix`, `Ask engineer`, or `Looks fine`.
   - Plain language reason explaining the issue or strength.
   - Exact official source document and clause reference.
   - A constructive, respectful question to present to the builder or architect.
4. **Site Study**: Incorporates plot orientation, local solar trajectory (sun path), live air quality indices (Maps Air Quality API), and site photos to provide environmental hints.
5. **Fixes & Immutable Versions**: Homeowner reviews suggested fixes. Accepting a fix creates a new immutable plan version (`v1`, `v2`, etc.). All checks re-run automatically to ensure a fix does not introduce new issues.
6. **Deterministic 3D View**: A 3D model is constructed directly from confirmed plan dimensions (walls, openings, slabs) with an interactive sun slider.
7. **Illustrative Visuals**: Generative models render 3D perspectives or walkthrough clips solely to dress the scene, prominently watermarked as "Illustrative".
8. **Owner Packet**: A clean, shareable summary packet containing findings, builder questions, verified plan revisions, and 3D links, switchable across English, Hindi (हिंदी), and Bengali (বাংলা).

---

## The Three Fundamental Safety Rules

1. **Second Opinion, Not Certification**:
   NirmanSathi is strictly a second opinion. Never use words like "approved", "safe", "compliant", "certified", or "accurate" in any owner-facing context. Structural stability and official regulatory approvals remain the sole responsibility of licensed structural engineers and municipal authorities. Structural matters are always marked `Ask engineer`.

2. **AI Never Hallucinates Numbers or Structure**:
   All measurements, counts, and spatial checks are calculated deterministically by code from confirmed plan data. AI never invents limits or regulatory clauses; rule values come solely from provided municipal knowledge texts. The 3D geometry is generated purely from confirmed measurements—never hallucinated by generative models.

3. **Owner Autonomy & Immutable Versioning**:
   No drawing or dimension changes without the owner's explicit confirmation. Fixes never overwrite previous data; each accepted adjustment creates an immutable, timestamped revision.

---

## Two-Day Scope & Standards

- **Zero Simulation / Zero Hardcoding**: Every feature connects end to end with real services (Gemini Pro multimodal API, Gemini Flash, Three.js, real rule verification).
- **Phone-First Experience**: High-contrast, touch-friendly UI ($\ge 48\text{px}$ touch targets), fully responsive for mobile screens, with English, Hindi, and Bengali localization.
- **Fail-Safe & Private**: Data stored securely, with a one-click "Delete My Data" feature. If any external API fails or times out, clear error notifications and verified fallbacks ensure the app never crashes or presents a blank screen.
