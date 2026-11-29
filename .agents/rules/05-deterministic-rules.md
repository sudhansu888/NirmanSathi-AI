# Rule 5: Deterministic Building Rules Engine

1. All compliance checks must execute via 100% deterministic code calculations (TypeScript/JavaScript).
2. Zero AI hallucination in numerical checks: AI models must never evaluate whether a room passes or fails building code thresholds.
3. Every check evaluates:
   - Input validation.
   - Jurisdiction applicability.
   - Deterministic spatial calculation.
   - Source verification from official bylaws.
   - Missing information handling (`NEEDS_INFORMATION`).
4. Re-running the same confirmed plan inputs must deterministically produce identical findings every single time.
