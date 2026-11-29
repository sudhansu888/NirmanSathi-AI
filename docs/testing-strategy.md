# NirmanSathi Testing Strategy & Quality Assurance

## 1. Testing Pyramid
- **Unit Tests**:
  - Geometry calculations (polygon areas, setbacks, clear distances).
  - Unit conversions ($mm$, $cm$, $ft$, $in$ -> $m$).
  - Six deterministic rule checks against known edge cases.
  - Solar azimuth and elevation calculations.
  - JSON Schema validation.
- **Integration Tests**:
  - Gemini Pro structured response validation.
  - Firebase Authentication token validation.
  - Storage upload and signed URL generation.
  - Transactional version increments (`v1` -> `v2`).
- **End-to-End Tests**:
  - Full homeowner journey via Playwright:
    1. Consent acceptance -> 2. File upload -> 3. Dimension confirmation -> 4. Findings review -> 5. Fix acceptance -> 6. 3D viewer & sun slider -> 7. Packet download -> 8. Delete data.

## 2. Regression Gate (`/check-sample`)
No change to rule checks or plan contracts may be accepted unless `/check-sample` passes with:
- 100% of planted errors detected.
- 0 false alarms on compliant elements.
- Exact statutory citations.
