# NirmanSathi Privacy Policy & Data Erasure Runbook

## 1. Principles of Data Processing
NirmanSathi processes architectural floor plan drawings exclusively to generate an independent second opinion for the homeowner.
- No personal architectural drawings are used for training public foundational models without explicit user consent.
- Personal identity and contact details are kept strictly segregated from floor plan geometric data.

## 2. Mandatory Pre-Upload Consent Notice
Before any document upload, the homeowner must review and accept the Trilingual Consent Notice explaining:
1. Nature of analysis (second opinion, not statutory engineering certification).
2. Third-party cloud processing (Google Cloud Run, Gemini API, Maps Air Quality).
3. Data retention and one-click erasure rights.

## 3. "Delete My Data" Implementation
When a homeowner triggers the `DELETE /api/v1/account/data` endpoint:
1. All Firestore documents associated with the homeowner's `userId` across `projects`, `extracted_plans`, `plan_versions`, `findings`, and `site_studies` are permanently purged via batch delete.
2. All uploaded blueprints, site photographs, and rendered assets in Firebase Storage under `/users/{userId}/*` are deleted.
3. User sessions and authentication credentials are terminated.
4. Confirmation is logged in `audit_logs` with PII redacted.
