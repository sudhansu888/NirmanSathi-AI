import { PlanData, Finding } from '../../contract';
import { checkRoomDimensions } from './checks/room_dimensions';
import { checkWindowVentilation } from './checks/window_ventilation';
import { checkBathKitchenVentilation } from './checks/bath_kitchen_vent';
import { checkStaircaseSafety } from './checks/staircase_safety';
import { checkBoundarySetbacks } from './checks/boundary_setbacks';
import { checkSolarThermalOrientation } from './checks/solar_thermal_orientation';

/**
 * NirmanSathi Deterministic Rule Engine
 * Executes all 6 mandatory MVP checks on confirmed PlanData.
 * Zero AI hallucination — 100% deterministic code evaluation.
 */
export function runAllRuleChecks(plan: PlanData): Finding[] {
  const allFindings: Finding[] = [];

  // Check 1: Room Minimum Area and Width
  allFindings.push(...checkRoomDimensions(plan));

  // Check 2: Window Area vs Floor Area
  allFindings.push(...checkWindowVentilation(plan));

  // Check 3: Bathroom and Kitchen Ventilation
  allFindings.push(...checkBathKitchenVentilation(plan));

  // Check 4: Staircase Safety
  allFindings.push(...checkStaircaseSafety(plan));

  // Check 5: Boundary Setbacks
  allFindings.push(...checkBoundarySetbacks(plan));

  // Check 6: Solar Thermal Orientation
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
