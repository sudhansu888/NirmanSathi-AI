import { PlanData, Finding } from '../../contract';

/**
 * Check 2: Window Area vs Floor Area for Light and Air
 * Source: Kolkata Municipal Corporation Building Rules, Rule 54(2)
 * Standard: Total aggregate opening area >= 10% (1/10th) of floor area.
 */
export function checkWindowVentilation(plan: PlanData): Finding[] {
  const findings: Finding[] = [];

  for (const room of plan.rooms) {
    if (room.type === 'habitable') {
      const roomWindows = plan.windows.filter(w => w.room_id === room.id && w.external);
      const totalGlazingArea = roomWindows.reduce((sum, w) => sum + w.glazing_area_m2, 0);
      const ratio = room.area_m2 > 0 ? (totalGlazingArea / room.area_m2) : 0;
      const minRequired = room.area_m2 * 0.10;

      if (ratio < 0.10) {
        findings.push({
          id: `finding_light_${room.id}`,
          check_id: 'check_window_ventilation',
          target_id: room.id,
          target_name: room.name,
          label: 'Must fix',
          plain_reason: `${room.name} has ${totalGlazingArea.toFixed(2)} m² of external window openings, which is ${(ratio * 100).toFixed(1)}% of its floor area. This falls below the mandatory 10% minimum (${minRequired.toFixed(2)} m²) for adequate natural light and fresh air.`,
          source_document: 'Kolkata Municipal Corporation Building Rules, Rule 54(2) & NBC 2016 Part 3 Clause 4.14',
          builder_question: `Can we enlarge the window opening to at least ${minRequired.toFixed(2)} m² or add an additional window to maximize natural daylight?`
        });
      } else {
        findings.push({
          id: `finding_light_${room.id}`,
          check_id: 'check_window_ventilation',
          target_id: room.id,
          target_name: room.name,
          label: 'Looks fine',
          plain_reason: `${room.name} window opening is ${totalGlazingArea.toFixed(2)} m², which is ${(ratio * 100).toFixed(1)}% of the floor area, comfortably exceeding the 10% minimum for natural daylight and ventilation.`,
          source_document: 'Kolkata Municipal Corporation Building Rules, Rule 54(2)',
          builder_question: `Would you prefer operable sliding or casement shutters for maximum breeze?`
        });
      }
    }
  }

  return findings;
}
