import { PlanData, Finding } from '../../contract';

/**
 * Check 3: Bathroom and Kitchen Ventilation
 * Source: Kolkata Municipal Corporation Building Rules, Rule 54(3-4) & Rule 51(3)
 * Standard:
 * - Bathroom/WC requires exterior opening >= 0.3 m² OR ventilation shaft >= 1.2m x 1.0m (1.2 m²).
 * - Kitchen requires exterior window >= 1.0 m².
 */
export function checkBathKitchenVentilation(plan: PlanData): Finding[] {
  const findings: Finding[] = [];

  // Check Bathrooms / WCs
  const sanitaryRooms = plan.rooms.filter(
    r => r.type === 'bath_wc' || r.type === 'wc_only' || r.type === 'bath_only'
  );

  for (const bath of sanitaryRooms) {
    const bathWindows = plan.windows.filter(w => w.room_id === bath.id && w.external);
    const totalVentArea = bathWindows.reduce((sum, w) => sum + w.glazing_area_m2, 0);

    const hasAdequateShaft = plan.ventilation_shafts && plan.ventilation_shafts.some(
      s => s.open_to_sky && s.area_m2 >= 1.2 && Math.min(s.length_m, s.width_m) >= 1.0
    );

    if (totalVentArea < 0.3 && !hasAdequateShaft) {
      findings.push({
        id: `finding_vent_${bath.id}`,
        check_id: 'check_bath_kitchen_vent',
        target_id: bath.id,
        target_name: bath.name,
        label: 'Must fix',
        plain_reason: `${bath.name} has no exterior window or ventilation shaft opening to the outside air, which will trap moisture and cause foul odor build-up.`,
        source_document: 'Kolkata Municipal Corporation Building Rules, Rule 54(3)',
        builder_question: `Can we add a 0.3 m² high-level louvered window on the rear wall or provide an open-to-sky ventilation shaft of minimum 1.2 m × 1.0 m for this bathroom?`
      });
    } else {
      findings.push({
        id: `finding_vent_${bath.id}`,
        check_id: 'check_bath_kitchen_vent',
        target_id: bath.id,
        target_name: bath.name,
        label: 'Looks fine',
        plain_reason: `${bath.name} is equipped with direct exterior ventilation (${totalVentArea.toFixed(2)} m²), ensuring proper exhaust of moisture and odor.`,
        source_document: 'Kolkata Municipal Corporation Building Rules, Rule 54(3)',
        builder_question: `Will you be installing an additional exhaust fan for accelerated steam ventilation?`
      });
    }
  }

  // Check Kitchens
  const kitchens = plan.rooms.filter(r => r.type === 'kitchen');
  for (const kit of kitchens) {
    const kitWindows = plan.windows.filter(w => w.room_id === kit.id && w.external);
    const totalKitVent = kitWindows.reduce((sum, w) => sum + w.glazing_area_m2, 0);

    if (totalKitVent < 1.0) {
      findings.push({
        id: `finding_vent_${kit.id}`,
        check_id: 'check_bath_kitchen_vent',
        target_id: kit.id,
        target_name: kit.name,
        label: 'Must fix',
        plain_reason: `${kit.name} has ${totalKitVent.toFixed(2)} m² exterior opening, which is less than the 1.0 m² required for safe dispersion of cooking heat and fumes.`,
        source_document: 'Kolkata Municipal Corporation Building Rules, Rule 51(3)',
        builder_question: `Can we expand the kitchen window to at least 1.0 m² opening to exterior air?`
      });
    } else {
      findings.push({
        id: `finding_vent_${kit.id}`,
        check_id: 'check_bath_kitchen_vent',
        target_id: kit.id,
        target_name: kit.name,
        label: 'Looks fine',
        plain_reason: `${kit.name} provides ${totalKitVent.toFixed(2)} m² exterior window opening, comfortably exceeding the 1.0 m² requirement for cooking ventilation.`,
        source_document: 'Kolkata Municipal Corporation Building Rules, Rule 51(3)',
        builder_question: `Is the chimney duct cutout positioned close to this external window?`
      });
    }
  }

  return findings;
}
