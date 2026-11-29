# NirmanSathi API Specification (v1)

Base URL: `/api/v1`

## Endpoints

### Projects & Blueprints
- `POST /projects`: Create a new homeowner project.
- `GET /projects`: List projects owned by authenticated user.
- `GET /projects/:id`: Retrieve single project details.
- `DELETE /projects/:id`: Delete a project and associated assets.
- `POST /projects/:id/consent`: Record explicit owner consent before upload.
- `POST /projects/:id/blueprints`: Upload architectural blueprint file (PDF/PNG/JPG).
- `POST /blueprints/:id/analyze`: Initiate Gemini Pro multimodal extraction (asynchronous job).
- `GET /blueprints/:id/result`: Retrieve extraction candidate and confidence metadata.

### Plans & Confirmation
- `PUT /plans/:id`: Edit candidate dimensions on confirmation screen.
- `POST /plans/:id/confirm`: Explicit owner confirmation sealing plan data.
- `POST /plans/:id/review`: Execute the deterministic rule engine against confirmed data.
- `GET /reviews/:id`: Retrieve 4-part findings list.

### Fix Proposals & Versions
- `POST /fixes`: Generate suggested corrections for non-compliant checks.
- `POST /fixes/:id/decision`: Accept or reject a proposal. Accepting creates an immutable version (`v1` -> `v2`).
- `GET /projects/:id/versions`: Retrieve complete version history tree.
- `GET /versions/:id`: Retrieve specific version snapshot.
- `GET /versions/:id/model`: Generate deterministic 3D Three.js mesh data.

### Environmental & Site Context
- `POST /projects/:id/site-study`: Submit site questionnaire and upload photographs.
- `GET /site-study/:id/air-quality`: Retrieve live Google Maps Air Quality data for plot location.

### Reporting & Privacy
- `POST /reports`: Generate downloadable trilingual builder packet PDF.
- `DELETE /account/data`: Request complete GDPR/privacy data deletion across Firestore, Storage, and sessions.
