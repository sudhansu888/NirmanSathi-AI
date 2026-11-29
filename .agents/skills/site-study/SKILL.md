---
name: site-study
description: Use this skill when guiding the homeowner through plot orientation, environmental context, site questions, photo collection, and air quality lookup.
---

# Site Study Skill

This skill captures environmental ground realities that cannot be seen on flat architectural drawings alone, combining site photos, owner observations, live Air Quality lookups, and calculated solar geometry.

## 1. Photo Intake List
Homeowner is prompted to capture or upload photos of:
1. Plot Frontage & Access Road (verifying actual road width).
2. North Boundary & Adjacent Properties (verifying setback realities).
3. South Boundary (evaluating winter sun access).
4. East Boundary (evaluating morning light).
5. West Boundary (evaluating afternoon solar heat and tall shading objects).
6. Neighboring Structures (identifying multi-storey shade or privacy considerations).
7. Waterlogging Marks or Low Lying Signs (checking road-to-plinth relationship).
8. Compass Orientation snapshot (confirming North azimuth).

## 2. Three Environmental Questions
1. **Monsoon Waterlogging**: *"Does water accumulate on the access road or plot during peak monsoon showers?"*
2. **Road Traffic & Noise**: *"Is the access road subject to heavy commercial traffic, bus routes, or market noise?"*
3. **Prevailing Breeze**: *"From which direction do you experience refreshing evening breezes (typically South-South-East in Kolkata)?"*

## 3. Real Google Maps Air Quality API Lookup
- Using the plot coordinates or postal code (e.g. Kolkata Pin Codes $700001 - 700160$), query the Maps Air Quality API.
- Surface live AQI, primary pollutant (e.g. $\text{PM}_{2.5}$), and practical architectural hints (e.g., recommend air intake filters, strategic foliage buffers facing the road).

## 4. Wording Requirement
All findings and recommendations produced from this skill must explicitly include the phrase:
`"Hints from your photos and answers"`  
to make it clear this is advisory context based on owner inputs.
