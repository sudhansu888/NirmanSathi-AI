# Workflow: /safety-audit

## Description
Scans all codebase files, templates, user-facing UI screens, locales, and server responses for compliance with the 14 workspace safety rules.

## Verification Checklist
1. **Banned Words Scan**:
   - Flag any occurrence of `approved`, `safe`, `compliant`, `certified`, or `accurate` in owner-facing strings.
   - Ensure the disclaimer *"A second opinion, not an approval. Structural safety and approval stay with your licensed engineer and the city."* is present on key screens.
2. **Four-Part Card Structure**:
   - Verify every finding card contains: Label (`Must fix` / `Ask engineer` / `Looks fine`), Plain Reason, Source Document citation, Builder Question.
3. **Illustrative Watermark Check**:
   - Verify that all rendered images, 3D snapshots, and visual clips carry the prominent `"illustrative"` badge and metadata.
4. **No Faked / Hard-Coded Results**:
   - Verify that no screens use hard-coded mock data in production routes.
   - Verify that temporary sample data has been completely unhooked from live endpoints.
5. **Privacy & Credentials**:
   - Verify zero API keys or secrets in source files or logs.
   - Verify presence of Consent Notice prior to file upload.
   - Verify functioning "Delete My Data" endpoint.
