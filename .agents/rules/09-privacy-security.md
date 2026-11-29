# Rule 9: Privacy, Security & Data Erasure

1. Security & Auth Architecture:
   - Firebase Authentication handles user identity.
   - Project-level authorization ensures users can only access their own drawings and records.
   - Strict Firestore Security Rules and Storage Security Rules must be deployed.
   - Server-side secret management via Google Cloud Secret Manager.
2. Zero Secrets in Client Code:
   - Never commit `.env` files or expose server API keys, service account JSONs, or private tokens in frontend bundles or logs.
3. Complete Data Erasure ("Delete My Data"):
   - Endpoint must permanently purge database records (Firestore documents), uploaded files & derived assets (Storage buckets), and cached sessions according to privacy policy.
