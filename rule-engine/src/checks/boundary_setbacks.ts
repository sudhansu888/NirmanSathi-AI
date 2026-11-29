import { PlanData, Finding } from '../../contract';

/**
 * Check 5: Boundary Setbacks
 * Source: Kolkata Municipal Corporation Building Rules, Rule 62
 * Standard:
 * - Front Setback: >= 1.2 m (for road width <= 7 m)
 * - Rear Setback: >= 2.0 m clear open space
 * - Side Setbacks: Side 1 >= 1.2 m, Side 2 >= 1.2 m
 */
export function checkBoundarySetbacks(plan: PlanData): Finding[] {
  const findings: Finding[] = [];
  const s = plan.setbacks;

  // Front Setback
  const minFrontReq = 1.2;
  if (s.front_m < minFrontReq) {
    findings.push({
      id: 'finding_setback_front',
      check_id: 'check_boundary_setbacks',
      target_id: 'setbacks.front_m',
      target_name: 'Front Setback',
      label: 'Must fix',
      plain_reason: `The front setback is ${s.front_m.toFixed(2)} m, which is less than the mandatory ${minFrontReq} m required for buildings abutting roads up to 7 m width.`,
      source_document: 'Kolkata Municipal Corporation Building Rules, Rule 62(1)',
      builder_question: `Can the building line be shifted back to achieve at least ${minFrontReq} m front open space?`
    });
  } else {
    findings.push({
      id: 'finding_setback_front',
      check_id: 'check_boundary_setbacks',
      target_id: 'setbacks.front_m',
      target_name: 'Front Setback',
      label: 'Looks fine',
      plain_reason: `Front setback is ${s.front_m.toFixed(1)} m, meeting the required minimum ${minFrontReq} m open space for abutting roads up to 7 m width.`,
      source_document: 'Kolkata Municipal Corporation Building Rules, Rule 62(1)',
      builder_question: `Does the front yard provide adequate space for vehicular access and gate swing?`
    });
  }

  // Rear Setback
  const minRearReq = 2.0;
  if (s.rear_m < minRearReq) {
    findings.push({
      id: 'finding_setback_rear',
      check_id: 'check_boundary_setbacks',
      target_id: 'setbacks.rear_m',
      target_name: 'Rear Setback',
      label: 'Must fix',
      plain_reason: `The rear boundary setback is ${s.rear_m.toFixed(1)} m, which is less than the mandatory minimum ${minRearReq.toFixed(1)} m clear rear open space required for residential buildings in Kolkata.`,
      source_document: 'Kolkata Municipal Corporation Building Rules, Rule 62(2)',
      builder_question: `Can the building footprint be shifted forward or adjusted to maintain a minimum ${minRearReq.toFixed(1)} m clear rear setback across the plot width?`
    });
  } else {
    findings.push({
      id: 'finding_setback_rear',
      check_id: 'check_boundary_setbacks',
      target_id: 'setbacks.rear_m',
      target_name: 'Rear Setback',
      label: 'Looks fine',
      plain_reason: `Rear setback is ${s.rear_m.toFixed(2)} m, comfortably meeting the mandatory ${minRearReq.toFixed(1)} m minimum rear open space.`,
      source_document: 'Kolkata Municipal Corporation Building Rules, Rule 62(2)',
      builder_question: `Are you planning rainwater harvesting or a soak pit in this rear open area?`
    });
  }

  // Side 1 & Side 2 Setbacks
  const minSideReq = 1.2;
  if (s.side1_m < minSideReq) {
    findings.push({
      id: 'finding_setback_side1',
      check_id: 'check_boundary_setbacks',
      target_id: 'setbacks.side1_m',
      target_name: 'Side 1 Setback',
      label: 'Must fix',
      plain_reason: `Side 1 open space is ${s.side1_m.toFixed(2)} m, which is less than the ${minSideReq} m minimum required for fire access and air circulation.`,
      source_document: 'Kolkata Municipal Corporation Building Rules, Rule 62(3)',
      builder_question: `Can the side wall be adjusted to leave a full ${minSideReq} m clear pathway?`
    });
  }
  if (s.side2_m < minSideReq) {
    findings.push({
      id: 'finding_setback_side2',
      check_id: 'check_boundary_setbacks',
      target_id: 'setbacks.side2_m',
      target_name: 'Side 2 Setback',
      label: 'Must fix',
      plain_reason: `Side 2 open space is ${s.side2_m.toFixed(2)} m, falling below the mandatory ${minSideReq} m side setback.`,
      source_document: 'Kolkata Municipal Corporation Building Rules, Rule 62(3)',
      builder_question: `Can we preserve a minimum ${minSideReq} m side open space?`
    });
  }

  return findings;
}
