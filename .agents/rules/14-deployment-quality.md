# Rule 14: Deployment Quality, Secret Isolation & No Mocking

1. Production Deployment Target:
   - Backend & Cloud Gateway on Google Cloud Run.
   - Frontend web application on Firebase Hosting.
   - Database on Firebase Firestore.
   - File storage on Firebase Storage.
2. Secret Isolation:
   - Keep all privileged keys (Gemini API, Google Maps, Firebase Service Account) strictly server-side in Google Cloud Secret Manager.
   - Use `.env.example` as canonical reference for all environment variables.
   - Ask for required credentials when missing; never invent, hard-code, or mock an API key.
3. Production Error Handling:
   - If a real integration fails, display an honest, clear error with retry option.
   - Never silently fall back to mock data or placeholder responses in production.
