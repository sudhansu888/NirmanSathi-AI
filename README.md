# NirmanSathi AI 🏠📐
> **AI-Powered Building Plan Review & Compliance Platform for Homeowners**

NirmanSathi is an AI-powered building plan review platform designed to help homeowners identify potential architectural design mistakes and building regulation issues before construction begins. Powered by Google Gemini AI, it analyzes architectural blueprints, extracts room dimensions and structural details, detects potential building compliance issues using deterministic rule-based calculations, and provides smart improvement suggestions. The platform also features an interactive 3D house viewer, building plan visualization, and professional PDF report generation. It aims to make building plan reviews more accessible, transparent, and understandable for homeowners through technology, verified building guidelines, and AI-assisted insights.

---

## ✨ Key Features

1. **Multimodal Blueprint Analysis (Google Gemini AI)**
   - Upload PDF or raster architectural floor plans.
   - Multimodal optical extraction captures room names, metric dimensions ($L \times W$), room types, and confidence scores.
   - Automatically detects boundary setbacks and staircase geometry parameters.

2. **Deterministic Building Compliance Engine (Zero Hallucination)**
   - 100% deterministic mathematical evaluations grounded in official municipal bylaws and national codes:
     - **KMC Rule 50 & NBC 2016 Part 3 Cl. 4.12:** Minimum habitable room area ($\ge 9.5\text{ m}^2$) and clear width ($\ge 2.40\text{ m}$).
     - **KMC Rule 51:** Minimum kitchen area ($\ge 4.5\text{ m}^2$) and clear width ($\ge 1.80\text{ m}$).
     - **KMC Rule 52 & 54(3):** Bathroom ventilation and sanitation standards.
     - **KMC Rule 54(2):** Window daylighting area ratio ($\ge 10\%$ of floor area).
     - **KMC Rule 58 & NBC 2016 Part 4 Cl. 4.8:** Staircase safety standards (flight width $\ge 1.0\text{ m}$, tread $\ge 0.25\text{ m}$, riser $\le 0.19\text{ m}$).
     - **KMC Rule 62(2):** Mandatory rear boundary open space / setback ($\ge 2.0\text{ m}$).
     - **Eco-Niwas Samhita (ENS 2021) §4.3:** Solar heat gain and fenestration orientation warnings for west-facing windows.

3. **Live Editable Extracted Plan Summary**
   - Fixed, responsive data grid with real-time recalculations on keystroke (`oninput`).
   - Dynamic area recalculation (\(A = L \times W\)) and total built-up area tracking.
   - Instantly add or remove rooms with complete downstream synchronization across all subsequent steps.

4. **Interactive 2D CAD Layout & 3D House Viewer**
   - **Dynamic CAD Overlay:** Real-time inline SVG floor plan showing door swings, window indicators, and dimension strings.
   - **Three.js 3D House Viewer:** Extrudes 2D confirmed rooms into a 3D building with interactive OrbitControls, wall/floor toggles, room inspector, and solar position slider simulating real-time daylight angles.

5. **Smart Architectural Fix Proposals & Version Control**
   - Generate actionable fix options for non-compliant checks.
   - Immutable version tracking (`v1` $\to$ `v2` $\to$ `v3`) with before-and-after dimension comparison matrix.

6. **Homeowner Packet & PDF Report Export**
   - Generate a comprehensive, print-ready second opinion report.
   - Includes Confirmed Space Schedule, Deterministic Audit Findings, Contractor Questions, and verified bylaw citations.

7. **Phone-First Trilingual Interface**
   - Native device simulator for Mobile (390px), Tablet (768px), and Desktop responsive views.
   - Instant language switching across **English**, **Hindi (हिंदी)**, and **Bengali (বাংলা)**.

---

## 🏗️ Repository Architecture

```text
├── app/                  # Frontend single-page app (Responsive UI, CAD Overlay, Three.js 3D Viewer)
├── brief/                # Architectural and project requirements
├── contract/             # JSON Schemas (Plan, Finding, Version, Site Study) - Single source of truth
├── docs/                 # Architecture, API specs, database schema, and security policies
├── infrastructure/       # Cloud Run service configs, Dockerfile, and Firebase security rules
├── knowledge/            # Bylaw knowledge sources (KMC Rules, NBC 2016, ENS 2021, Rule Catalog)
├── packages/             # Shared typescript libraries (rule-engine, shared-contract)
├── rule-engine/          # Deterministic architectural rule implementations
├── samples/              # Ground truth floor plans and sample test fixtures
├── scripts/              # Automated test runners, schema validators, and safety audit scripts
└── server/               # Node.js backend server and Gemini API proxy services
```

---

## 🚀 Quickstart & Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or v20+)
- Google Gemini API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sudhansu888/NirmanSathi-AI.git
   cd NirmanSathi-AI
   ```

2. **Configure Environment Variables:**
   ```bash
   cp .env.example .env
   ```
   Add your Gemini API key in `.env`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Start the Local Server:**
   ```bash
   node server/src/local_server.js
   ```
   Open your browser at **`http://localhost:8080`**.

---

## 🧪 Verification & Testing Suite

Run the full validation suite to verify contract compliance, ground-truth error detection, and safety rules:

```bash
# Run all master tests
node scripts/run-tests.js

# Validate contract schemas
node scripts/validate-contract.js

# Verify against ground-truth sample plan
node scripts/check-sample.js

# Run codebase safety and security audit
node scripts/safety-audit.js
```

---

## ⚠️ Important Disclaimer

> **A second opinion, not a municipal approval or legal sanction.**  
> NirmanSathi is an educational and advisory decision-support platform designed to empower homeowners with independent verification. Structural safety, soil analysis, and statutory building plan approval remain under the sole jurisdiction of your licensed structural engineer, architect, and local municipal corporation.
