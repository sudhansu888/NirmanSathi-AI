# NirmanSathi Architecture Specification

## 1. System Overview
NirmanSathi provides an independent AI "second opinion" for Indian homeowners reviewing architectural floor plans before construction begins.

```text
+--------------------------------------------------------------+
|                Frontend: Next.js + React + Tailwind          |
|                  (Mobile-first, Trilingual, R3F)             |
+------------------------------+-------------------------------+
                               | HTTPS / WSS
                               v
+--------------------------------------------------------------+
|            Backend API Gateway: Node.js + Express            |
|             (Deployed on Google Cloud Run Service)           |
+--------------+---------------+---------------+---------------+
               |               |               |
               v               v               v
     +-----------------+ +-------------+ +---------------------+
     | Google Cloud    | |  Firebase   | | Deterministic       |
     | Services:       | |  Firestore  | | Rule Engine Package |
     | - Gemini Pro    | |  Storage    | | (Zero AI            |
     | - Gemini Flash  | |  Auth       | |  Hallucination)     |
     | - Maps AQI      | +-------------+ +---------------------+
     +-----------------+
```

## 2. Key Technology Choices
- **Frontend**: Next.js App Router with React and TypeScript, styled with Tailwind CSS. Incorporates React Three Fiber and Three.js for deterministic 3D rendering.
- **Backend**: Node.js + Express TypeScript gateway hosted on Google Cloud Run.
- **Shared Packages**:
  - `@nirmansathi/shared-contract`: Single source of truth for all schemas.
  - `@nirmansathi/rule-engine`: Pure deterministic execution of building bylaws.
- **AI Integration**:
  - Google Gemini 1.5/2.5 Pro: Multimodal vision for plan interpretation and blueprint analysis.
  - Google Gemini Flash: Homeowner explanations and builder inquiry framing.
- **Data Persistence**:
  - Firebase Authentication: Identity and token verification.
  - Firebase Firestore: User projects, confirmed plan versions, and finding records.
  - Firebase Storage: Uploaded blueprint PDFs/images, site photographs, and PDF reports.
