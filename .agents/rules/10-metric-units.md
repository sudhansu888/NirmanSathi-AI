# Rule 10: Strict Metric Units & Dimensional Normalization

1. Metres ($m$) and square metres ($m^2$) are the canonical internal units across the entire system.
2. The ingestion pipeline accepts drawings in millimetres ($mm$), centimetres ($cm$), metres ($m$), feet ($ft$), and inches ($in$).
3. All incoming dimensions are normalized to metres:
   - $1\text{ ft} = 0.3048\text{ m}$
   - $1\text{ in} = 0.0254\text{ m}$
   - $1\text{ mm} = 0.001\text{ m}$
4. Always display the explicit unit ($m$ or $m^2$) alongside any numerical value in user-facing UI and reports.
5. Never silently assume an unknown drawing scale or missing dimension.
