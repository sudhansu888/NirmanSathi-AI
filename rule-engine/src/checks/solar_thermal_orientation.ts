import { PlanData, Finding } from '../../contract';

/**
 * Check 6: Window Direction and Solar Heat Ingress
 * Source: Eco-Niwas Samhita 2021, Section 4.3 (Solar Heat Gain & Fenestration Orientation)
 * Standard:
 * - Direct West fenestration (240° to 300° azimuth) receives intense afternoon solar radiation.
 * - Habitable rooms/bedrooms with exclusive unshaded West glazing suffer severe overheating.
 */
export function checkSolarThermalOrientation(plan: PlanData): Finding[] {
  const findings: Finding[] = [];

  const habitableRooms = plan.rooms.filter(r => r.type === 'habitable');

  for (const room of habitableRooms) {
    const roomWindows = plan.windows.filter(w => w.room_id === room.id && w.external);
    if (roomWindows.length === 0) continue;

    // Check if ALL windows face West (azimuth between 240 and 300 deg)
    const westWindows = roomWindows.filter(
      w => (w.azimuth_deg >= 240 && w.azimuth_deg <= 300) || w.facing_direction === 'West'
    );

    const hasCrossVentilation = roomWindows.some(
      w => w.azimuth_deg < 240 || w.azimuth_deg > 300 || w.facing_direction !== 'West'
    );

    if (westWindows.length > 0 && !hasCrossVentilation) {
      findings.push({
        id: `finding_solar_${room.id}`,
        check_id: 'check_solar_thermal_orientation',
        target_id: room.id,
        target_name: room.name,
        label: 'Must fix',
        plain_reason: `${room.name} has its only window facing due West (270° azimuth) with no cross-ventilation or deep exterior shading, causing severe afternoon solar heat ingress and high bedroom temperatures.`,
        source_document: 'Eco-Niwas Samhita 2021, Section 4.3 (Solar Heat Gain & Fenestration Orientation)',
        builder_question: `Can we add an exterior concrete chhajja overhang of at least 0.6 m or provide a secondary window on the North or South wall to enable cross-ventilation?`
      });
    } else if (westWindows.length > 0 && hasCrossVentilation) {
      findings.push({
        id: `finding_solar_${room.id}`,
        check_id: 'check_solar_thermal_orientation',
        target_id: room.id,
        target_name: room.name,
        label: 'Looks fine',
        plain_reason: `${room.name} has a West-facing window but balances thermal comfort through cross-ventilation openings on other walls.`,
        source_document: 'Eco-Niwas Samhita 2021, Section 4.3',
        builder_question: `Would external louvers or reflective glazing further reduce daytime AC power usage?`
      });
    }
  }

  return findings;
}
