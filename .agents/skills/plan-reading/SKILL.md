---
name: plan-reading
description: Use this skill when an uploaded floor plan drawing (PDF or image) needs to be converted into structured plan data (rooms, dimensions, doors, windows, walls, setbacks).
---

# Plan Reading Skill

This skill defines how architectural floor plan drawings are parsed into confirmed, structured geometric plan data using Gemini Pro vision models, complete with confidence scoring and interactive confirmation.

## 1. Plan Data Schema Elements
Every extracted plan must strictly populate:
- `plot`: width ($m$), depth ($m$), total area ($m^2$), orientation (North azimuth angle $0^\circ$ to $360^\circ$).
- `rooms`: list of rooms, each having:
  - `id`: unique identifier (e.g., `room_living_01`)
  - `name`: functional name (`living_room`, `bedroom_1`, `kitchen`, `bath_attached`, etc.)
  - `length`: length in metres ($m$)
  - `width`: width in metres ($m$)
  - `area`: computed area ($m^2$)
  - `floor`: floor number (e.g., `0` for Ground Floor)
  - `confidence`: confidence score $0.0$ to $1.0$
- `doors`: list of doors with `id`, `connected_rooms`, `width_m`, `wall_side`, `confidence`.
- `windows`: list of windows with `id`, `room_id`, `width_m`, `height_m`, `facing_direction` (`N`, `S`, `E`, `W`, etc.), `glazing_area_m2`, `confidence`.
- `stairs`: staircase details with `width_m`, `riser_m`, `tread_m`, `headroom_m`, `confidence`.
- `setbacks`: front ($m$), rear ($m$), side 1 ($m$), side 2 ($m$).

## 2. Gemini Pro Multimodal Extraction Strategy
1. The drawing image/PDF is pre-processed (ensuring orientation and scale legend / dimension markers are legible).
2. The vision prompt directs Gemini Pro to read written dimension annotations (e.g. `12'0" x 10'0"` converted to metric `3.66m x 3.05m`, or explicit metric dimensions `3.50 x 3.00`).
3. If an annotation is blurry or ambiguous, the model must assign a low confidence score ($\le 0.70$) and flag it for human verification.
4. **Never assume or guess**: Any measurement or room boundary below $0.80$ confidence must be explicitly presented to the homeowner on the confirmation screen.

## 3. The Confirm Screen (Overlay)
The application renders the structured plan back over the uploaded drawing using an SVG/Canvas overlay:
- Green bounding box / polygons: High confidence ($\ge 0.85$).
- Amber / dashed boundary with attention tag: Low confidence ($< 0.85$) requiring tap-to-verify.
- User can tap any room, door, or window to adjust dimension numbers before submitting to the rule engine.
- Progress is blocked until the owner clicks "I Confirm This Plan Data".
