# Rule 8: Immutable Version Control for Plan Revisions

1. Every accepted architectural fix creates a new immutable version (`v1` -> `v2` -> `v3`).
2. No previous plan version is ever overwritten, muted, or destroyed.
3. Every version record must store:
   - Unique version ID.
   - Parent version ID reference.
   - Version number.
   - Created timestamp (ISO 8601).
   - Owner ID & approval stamp.
   - Change summary & accepted fix IDs.
   - Complete snapshot of `PlanData`.
   - Snapshot of recalculated `Finding` outputs.
4. All 6 rule checks and 3D geometry must automatically re-run on the new version.
5. Rejected suggestions leave the current version completely unmodified.
