# NirmanSathi Firestore Database Schema

## Collections Structure

### `users/{userId}`
- `email`: string
- `displayName`: string
- `preferredLanguage`: `'en' | 'hi' | 'bn'`
- `createdAt`: timestamp
- `lastActive`: timestamp

### `projects/{projectId}`
- `ownerId`: string (references `users.userId`)
- `name`: string
- `city`: string
- `municipalBody`: string
- `currentVersionId`: string
- `status`: `'draft' | 'analyzed' | 'confirmed' | 'reviewed'`
- `createdAt`: timestamp
- `updatedAt`: timestamp

### `extracted_plans/{planId}`
- `projectId`: string
- `blueprintUrl`: string
- `rawExtraction`: object (candidate PlanData)
- `confidenceScores`: map<string, number>
- `status`: `'needs_confirmation' | 'confirmed'`

### `plan_versions/{versionId}`
- `projectId`: string
- `versionNumber`: integer (1, 2, 3...)
- `parentVersionId`: string | null
- `ownerId`: string
- `changeSummary`: string
- `acceptedFixIds`: array<string>
- `planData`: object (canonical PlanData)
- `findingsSnapshot`: array<Finding>
- `createdAt`: timestamp

### `site_studies/{studyId}`
- `projectId`: string
- `coordinates`: { latitude: number, longitude: number }
- `answers`: object
- `photos`: array<{ side: string, fileUrl: string }>
- `airQualitySnapshot`: object
- `createdAt`: timestamp

### `consent_records/{consentId}`
- `userId`: string
- `projectId`: string
- `version`: string (e.g. "1.0.0")
- `acceptedAt`: timestamp
- `ipAddress`: string

### `audit_logs/{logId}`
- `userId`: string
- `action`: string
- `resourceType`: string
- `resourceId`: string
- `timestamp`: timestamp
