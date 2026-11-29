---
name: fix-proposer
description: Use this skill when generating actionable architectural fix proposals for non-compliant checks and creating immutable plan revisions.
---

# Fix Proposer Skill

This skill governs the systematic remediation of findings, preserving version immutability and continuous rule verification.

## 1. One Change Per Proposal
- Each `Must fix` finding generates a targeted, atomic fix proposal.
- Example:
  - *Finding*: Bathroom has no external window or shaft ($0.0\,\text{m}^2$).
  - *Proposal*: Add a $0.6\,\text{m} \times 0.6\,\text{m}$ ($0.36\,\text{m}^2$) high-level louvered window on the rear wall opening into the rear setback.
- Reasons, trade-offs, and estimated space impact are explicitly detailed.

## 2. Owner Acceptance & Immutable Versioning
- The owner can click **Accept Fix** or **Reject / Keep As-Is**.
- Accepting a fix **never overwrites** the existing plan data.
- It instantiates a new plan revision:
  - `v1` $\rightarrow$ Initial confirmed plan data
  - `v2` $\rightarrow$ After accepting Fix #1 (e.g. bathroom window added)
  - `v3` $\rightarrow$ After accepting Fix #2 (e.g. staircase tread widened to $0.25\,\text{m}$)
- Each version retains its timestamp, list of changes, and previous parent version ID.

## 3. Automated Re-Verification
- Upon accepting any fix, the full rule engine automatically re-executes all 6 checks on the new version.
- This ensures that fixing one dimension (e.g., widening a stair) does not violate another (e.g. encroaching into living room clearance or minimum room width).
