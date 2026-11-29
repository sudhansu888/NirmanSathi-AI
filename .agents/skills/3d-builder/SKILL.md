---
name: 3d-builder
description: Use this skill when constructing the deterministic Three.js 3D building model and configuring the solar position slider from confirmed plan data.
---

# 3D Builder Skill

This skill converts confirmed 2D architectural dimensions into an accurate, interactive 3D web scene with real-time solar simulation.

## 1. Deterministic Geometry Construction
- **Zero AI Hallucination**: Wall boxes, floor slabs, door openings, and window cutouts are extruded strictly from confirmed plan measurements.
  - Wall thickness: standard $0.20\,\text{m}$ (exterior) and $0.125\,\text{m}$ (interior partition).
  - Ceiling height: $3.0\,\text{m}$ (standard residential clear height).
  - Door openings: cutout box matching `door.width_m` and standard height $2.1\,\text{m}$.
  - Window openings: cutout box matching `window.width_m` and `window.height_m` with sill height $0.9\,\text{m}$ (or $1.8\,\text{m}$ for bathroom ventilators).
  - Slabs: Floor slab ($0.15\,\text{m}$) and roof slab.

## 2. Interactive Sun Trajectory Slider
- Calculates sun azimuth and elevation based on geographic coordinates (Kolkata: $22.57^\circ\text{N}, 88.36^\circ\text{E}$) and seasonal dates (Solstices: June 21, Dec 21; Equinox: March 21).
- Time-of-day slider ($06:00$ to $18:00$) adjusts directional light angle, casting realistic dynamic shadows into rooms to visualize daylight penetration and afternoon West solar ingress.

## 3. Before & After Toggle
- Allows the homeowner to toggle seamlessly between `v1` (original plan with errors) and the latest revision `vN` (with accepted architectural fixes), highlighting changes in contrasting colors (e.g., green for added ventilation window).
