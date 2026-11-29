# NirmanSathi: Contract Specification (One-Page Spec)

This document specifies the canonical shapes for Plan Data, Findings, and Plan Versions. Every agent, screen, and server gateway adheres strictly to this contract.

---

## 1. Plan Data Shape (`PlanData`)
Represents the architectural layout of the home confirmed by the owner.

- **`plan_id`**: Unique text identifier for the plan drawing.
- **`project_name`**: Name of the homeowner's project (e.g. "Kolkata G+1 Residential").
- **`city`**: Municipal jurisdiction (e.g. "Kolkata").
- **`municipal_body`**: Local authority responsible for bylaws (e.g. "Kolkata Municipal Corporation").
- **`plot`**:
  - `width_m`: Frontage width of the plot in metres ($m$).
  - `depth_m`: Depth of the plot from front to back in metres ($m$).
  - `total_area_m2`: Total plot ground area in square metres ($m^2$).
  - `north_azimuth_deg`: Angle of true North relative to the drawing ($0^\circ$ to $360^\circ$).
  - `front_facing`: Compass direction the plot faces (e.g. North, South, East, West).
  - `abutting_road_width_m`: Width of the access street in front of the plot in metres ($m$).
- **`setbacks`**:
  - `front_m`: Distance from front boundary to building wall in metres ($m$).
  - `rear_m`: Distance from rear boundary to building wall in metres ($m$).
  - `side1_m`: Distance from left/west boundary to building wall in metres ($m$).
  - `side2_m`: Distance from right/east boundary to building wall in metres ($m$).
  - `confidence`: AI extraction certainty ($0.0$ to $1.0$).
- **`rooms`** (List of spaces):
  - `id`: Unique room identifier (e.g. "room_living_01").
  - `name`: Friendly name (e.g. "Living Room", "Kitchen", "Master Bedroom", "Attached Bathroom").
  - `type`: Space category ("habitable", "kitchen", "bath_wc", "circulation", "balcony").
  - `floor`: Floor index ($0$ for Ground Floor, $1$ for First Floor).
  - `length_m`: Longest interior dimension in metres ($m$).
  - `width_m`: Clear width between opposite walls in metres ($m$).
  - `area_m2`: Usable carpet area in square metres ($m^2$).
  - `ceiling_height_m`: Clear height from floor finish to ceiling in metres ($m$).
  - `confidence`: Confidence mark ($0.0$ to $1.0$). Values $< 0.85$ are highlighted for owner review.
- **`doors`** (List of doors):
  - `id`: Door identifier.
  - `name`: Friendly label (e.g. "Main Entrance Door").
  - `connected_rooms`: List of room IDs linked by this door or "exterior".
  - `width_m`: Clear opening width in metres ($m$).
  - `height_m`: Clear opening height in metres ($m$).
  - `wall_side`: Wall location ("North", "South", "East", "West", "Internal").
  - `confidence`: Confidence mark ($0.0$ to $1.0$).
- **`windows`** (List of windows & ventilators):
  - `id`: Window identifier.
  - `room_id`: ID of the room containing this window.
  - `width_m`: Window width in metres ($m$).
  - `height_m`: Window height in metres ($m$).
  - `glazing_area_m2`: Total openable daylight/ventilation area in square metres ($m^2$).
  - `facing_direction`: Compass face ("North", "South", "East", "West").
  - `azimuth_deg`: Exact exterior azimuth angle ($0^\circ$ to $360^\circ$).
  - `external`: True if opens to outside air or open-to-sky courtyard; false if enclosed.
  - `confidence`: Confidence mark ($0.0$ to $1.0$).
- **`ventilation_shafts`** (List of interior open-to-sky shafts):
  - `id`, `name`, `length_m`, `width_m`, `area_m2`, `open_to_sky`, `confidence`.
- **`stairs`** (List of staircases):
  - `id`, `name`, `flight_width_m`, `riser_m`, `tread_m`, `headroom_m`, `confidence`.

---

## 2. Four-Part Finding Shape (`Finding`)
The mandatory four-part structure for every rule check output. Banned words (*approved, safe, compliant, certified, accurate*) are strictly forbidden.

- **`id`**: Unique finding ID.
- **`check_id`**: Identifying the rule check (e.g. `check_bath_kitchen_vent`).
- **`target_id`**: The entity flagged (e.g. `room_bath_01`).
- **`target_name`**: Human-readable name of the element (e.g. "Attached Bathroom").
- **`label`**: Exactly one of:
  - `Must fix`: Definite violation of local health/safety building bylaws.
  - `Ask engineer`: Questions involving structural load, columns, or soil.
  - `Looks fine`: Confirmed adherence to spatial standards.
- **`plain_reason`**: Non-technical explanation of the reason in simple terms.
- **`source_document`**: Official citation from `knowledge/` (e.g. "Kolkata Municipal Corporation Building Rules, Rule 54(3)").
- **`builder_question`**: Constructive question for the owner to discuss with their builder.

---

## 3. Plan Version Shape (`PlanVersion`)
Guarantees immutability. No version is ever overwritten; every accepted fix creates a new revision.

- **`version_id`**: Version string (e.g. "v1", "v2", "v3").
- **`version_number`**: Sequential integer ($1, 2, 3\dots$).
- **`timestamp`**: Creation timestamp in ISO 8601 format.
- **`parent_version_id`**: ID of previous version (null for "v1").
- **`change_summary`**: Description of what was modified (e.g. "Added 0.36 m² rear ventilation window to Attached Bathroom").
- **`accepted_fix_ids`**: List of IDs of fixes applied.
- **`plan_data`**: Full snapshot of `PlanData` for this version.
- **`findings_snapshot`**: Re-evaluated findings for this specific version.
