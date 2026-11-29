---
name: rule-checks
description: Use this skill when executing, implementing, or modifying the six deterministic architectural checks against confirmed plan data.
---

# Rule Checks Skill

This skill governs the execution of the 6 MVP building bylaw checks. All checks must be computed using 100% deterministic code (zero AI hallucination) referencing official files in `knowledge/`.

## The 6 Mandatory Checks

### 1. Room Minimum Area and Width
- **Rule Source**: *KMC Building Rules (Rule 50/51)* & *NBC 2016 Part 3 Clause 4.12*.
- **Standard**:
  - Habitable Room (Bedrooms, Living): Minimum area $\ge 9.5\,\text{m}^2$, minimum clear width $\ge 2.4\,\text{m}$.
  - Kitchen: Minimum area $\ge 4.5\,\text{m}^2$ (with separate dining or wash) or $5.0\,\text{m}^2$, minimum width $\ge 1.8\,\text{m}$.
  - Bathroom / WC: Standalone WC $\ge 1.1\,\text{m}^2$ (min width $0.9\,\text{m}$); combined bath & WC $\ge 1.8\,\text{m}^2$ (min width $1.0\,\text{m}$).
- **Evaluation**: Compare confirmed `room.area` and `min(room.length, room.width)` against threshold.

### 2. Window Area vs Floor Area for Light and Air
- **Rule Source**: *KMC Building Rules (Rule 54)* & *NBC 2016 Part 3 Clause 4.14*.
- **Standard**: Total external window opening area must be $\ge 1/10$th ($10\%$) of the room's floor area for habitable rooms, directly opening to external air or an interior courtyard.
- **Evaluation**: $\sum (\text{window.glazing\_area}) \ge 0.10 \times \text{room.area}$.

### 3. Bathroom and Kitchen Ventilation
- **Rule Source**: *KMC Building Rules (Rule 54(2))* & *NBC 2016 Part 3 Clause 4.14.3*.
- **Standard**: Every bathroom and water closet must have an external ventilation opening of at least $0.3\,\text{m}^2$ opening directly to exterior air, or into an open-to-sky ventilation shaft of minimum internal dimension $1.2\,\text{m} \times 1.0\,\text{m}$ (area $\ge 1.2\,\text{m}^2$).
- **Evaluation**: If bathroom has 0 exterior windows and no declared ventilation shaft $\rightarrow$ flag as `Must fix`.

### 4. Staircase Width, Riser, and Tread
- **Rule Source**: *NBC 2016 Part 4 Clause 4.8* & *KMC Building Rules (Rule 58)*.
- **Standard**:
  - Minimum clear staircase flight width: $\ge 1.0\,\text{m}$ (for residential).
  - Maximum riser height: $\le 190\,\text{mm}$ ($0.19\,\text{m}$).
  - Minimum tread width: $\ge 250\,\text{mm}$ ($0.25\,\text{m}$).
  - Minimum vertical headroom: $\ge 2.2\,\text{m}$.
- **Evaluation**: Check each staircase parameter. If tread $< 0.25\,\text{m}$ or width $< 1.0\,\text{m}$ or riser $> 0.19\,\text{m} \rightarrow$ flag as `Must fix`.

### 5. Boundary Setbacks
- **Rule Source**: *KMC Building Rules (Rule 62 & Schedule)*.
- **Standard**:
  - Front Setback: $\ge 1.2\,\text{m}$ (for roads up to $7\,\text{m}$ width; wider roads require $1.5\,\text{m}$ to $1.8\,\text{m}$).
  - Rear Setback: Minimum clear open rear space $\ge 2.0\,\text{m}$ (for buildings up to $10\,\text{m}$ height).
  - Side Setbacks: Minimum clear side space 1 $\ge 1.2\,\text{m}$, side space 2 $\ge 1.2\,\text{m}$.
- **Evaluation**: Compare confirmed `setbacks.front`, `setbacks.rear`, `setbacks.side1`, `setbacks.side2` with municipal minimums.

### 6. Window Direction and Solar Heat Ingress
- **Rule Source**: *Eco-Niwas Samhita 2021 (Code for Residential Buildings, Section 4.2)*.
- **Standard**: Bedrooms located with unshaded glazing facing West receive direct afternoon solar radiation (peak thermal gain $14:00 - 17:00$ in Indian climates), increasing cooling load and thermal discomfort. Requires external shading (chhajjas $\ge 0.6\,\text{m}$) or secondary cross-ventilation.
- **Evaluation**: Calculate room window azimuth relative to plot orientation. If only window faces West ($240^\circ - 300^\circ$) without cross ventilation $\rightarrow$ flag with warning and architectural mitigation.
