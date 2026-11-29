# NirmanSathi: Cloud Run Deployment Guide

Follow this guide to rebuild and deploy the entire NirmanSathi platform to Google Cloud Run from scratch.

---

## 1. Prerequisites & Required Google Cloud Services

Ensure you have:
1. A Google Cloud project with billing enabled.
2. Google Cloud CLI (`gcloud`) installed and authenticated.
3. The following APIs enabled:
   ```bash
   gcloud services enable \
     run.googleapis.com \
     secretmanager.googleapis.com \
     firestore.googleapis.com \
     storage.googleapis.com \
     airquality.googleapis.com
   ```

---

## 2. Setting Up Cloud Secrets in Secret Manager

Store sensitive credentials securely without committing them to git:

```bash
# 1. Gemini API Key (from Google AI Studio)
echo -n "YOUR_GEMINI_API_KEY" | gcloud secrets create gemini-api-key --data-file=-

# 2. Google Maps API Key (restricted to Air Quality API)
echo -n "YOUR_MAPS_API_KEY" | gcloud secrets create maps-api-key --data-file=-

# 3. Grant Secret Access to the Cloud Run Service Account
PROJECT_NUMBER=$(gcloud projects describe $(gcloud config get-value project) --format='value(projectNumber)')
gcloud secrets add-iam-policy-binding gemini-api-key \
  --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
gcloud secrets add-iam-policy-binding maps-api-key \
  --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

---

## 3. Building & Deploying to Cloud Run

Deploy directly using Google Cloud Buildpack / Dockerfile:

```bash
gcloud run deploy nirmansathi \
  --source . \
  --region asia-south1 \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars="NODE_ENV=production,DAILY_SPENDING_CALLS_CAP=500" \
  --set-secrets="GEMINI_API_KEY=gemini-api-key:latest,GOOGLE_MAPS_API_KEY=maps-api-key:latest" \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 5
```

---

## 4. Post-Deployment Verification Checklist

1. **Access Public URL**: Open the generated `https://nirmansathi-*.a.run.app` on a mobile phone browser.
2. **Review Consent Notice**: Verify the mandatory disclaimer appears before file upload.
3. **Test Trilingual Switch**: Toggle between English, Hindi (हिंदी), and Bengali (বাংলা).
4. **Test Plan Confirmation**: Verify interactive overlay highlights low-confidence items.
5. **Verify 4-Part Findings**: Check that all findings display Label, Reason, Citation, and Builder Question.
6. **Verify 3D Sun Slider**: Move slider between 06:00 and 18:00 and observe shadow projection.
7. **Test Data Erasure**: Click "Delete My Data" and verify that all session storage and records are purged.
