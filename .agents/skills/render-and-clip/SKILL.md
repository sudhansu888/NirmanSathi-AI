---
name: render-and-clip
description: Use this skill when generating photorealistic room renders or walk clips from deterministic 3D camera views using generative models.
---

# Render and Clip Skill

This skill governs the hand-off of 3D camera snapshots to generative vision models (Nano Banana 2 / Omni), enforcing strict structural fidelity, illustrative watermarking, and reliable fallbacks.

## 1. Scene Capture & Handoff
- The Three.js canvas captures a high-resolution snapshot from a fixed perspective (e.g. living room or master bedroom interior view).
- The prompt instructs the generative model:
  - Keep all structural room geometries, wall boundaries, door cutouts, and window openings exactly identical to the input 3D frame.
  - Apply realistic residential architectural finishes (plaster, warm lighting, tile flooring, window glazing, tasteful Indian residential interior decor).
  - Do NOT alter dimensions, relocate doors, or add fake windows.

## 2. Mandatory "Illustrative" Watermarking
- Every generated still image and video clip must carry a visible, prominent overlay badge:
  `"ILLUSTRATIVE — A SECOND OPINION"`
- Metadata and UI labels must explicitly designate the asset as illustrative.

## 3. Graceful Fallback System
- Generative APIs can encounter high latency, rate quotas, or transient failures.
- If a live call fails, times out, or alters structural geometry:
  - Display the crisp, interactive deterministic 3D Three.js view directly.
  - Optionally offer a pre-rendered verified fallback asset, clearly tagged `"Saved fallback asset"`.
  - The application must never show a blank screen or broken loader.
