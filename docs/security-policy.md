# NirmanSathi Security Policy

## 1. Authentication & Access Control
- All API requests to `/api/v1/*` (except public health endpoints) require a valid Firebase Authentication JWT bearer token in the `Authorization` header.
- The backend verifies the token and enforces project-level authorization: users can only read, edit, or delete projects where `project.ownerId === request.auth.uid`.

## 2. Secrets Management
- Zero API keys or service credentials may exist in frontend code, client bundles, or git history.
- Production secrets (`GEMINI_API_KEY`, `GOOGLE_MAPS_API_KEY`, `FIREBASE_SERVICE_ACCOUNT`) are injected at runtime via Google Cloud Secret Manager.

## 3. Rate Limiting & Spending Guardrails
- IP-based rate limiting: 30 requests per minute per IP address.
- Project-level Gemini invocation quotas: configurable daily spending call cap (default 500 calls/day) to prevent billing runaway.

## 4. File Upload Safety
- File types restricted to PDF, PNG, JPEG.
- Maximum file size: 15 MB.
- Files scanned and stored in private Firebase Storage buckets accessible only via signed URLs with 15-minute expirations.
