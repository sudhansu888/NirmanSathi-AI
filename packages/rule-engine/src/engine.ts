import { PlanData, Finding } from '../../../contract/index';
import { checkRoomDimensions } from '../../../rule-engine/src/checks/room_dimensions';
import { checkWindowVentilation } from '../../../rule-engine/src/checks/window_ventilation';
import { checkBathKitchenVentilation } from '../../../rule-engine/src/checks/bath_kitchen_vent';
import { checkStaircaseSafety } from '../../../rule-engine/src/checks/staircase_safety';
import { checkBoundarySetbacks } from '../../../rule-engine/src/checks/boundary_setbacks';
import { checkSolarThermalOrientation } from '../../../rule-engine/src/checks/solar_thermal_orientation';

/**
 * NirmanSathi Deterministic Rule Engine
 * Evaluates confirmed PlanData against verified building bylaws.
 */
export function runAllRuleChecks(plan: PlanData): Finding[] {
  const allFindings: Finding[] = [];

  allFindings.push(...checkRoomDimensions(plan));
  allFindings.push(...checkWindowVentilation(plan));
  allFindings.push(...checkBathKitchenVentilation(plan));
  allFindings.push(...checkStaircaseSafety(plan));
  allFindings.push(...checkBoundarySetbacks(plan));
  allFindings.push(...checkSolarThermalOrientation(plan));

  return allFindings;
}

export {
  checkRoomDimensions,
  checkWindowVentilation,
  checkBathKitchenVentilation,
  checkStaircaseSafety,
  checkBoundarySetbacks,
  checkSolarThermalOrientation
};
