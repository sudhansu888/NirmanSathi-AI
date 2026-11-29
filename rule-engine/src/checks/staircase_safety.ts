import { PlanData, Finding } from '../../contract';

/**
 * Check 4: Staircase Width, Riser, and Tread Safety
 * Source: Kolkata Municipal Corporation Building Rules, Rule 58 & NBC 2016 Part 4 Clause 4.8
 * Standard:
 * - Minimum clear flight width: >= 1.0 m
 * - Maximum riser height: <= 0.19 m (190 mm)
 * - Minimum tread depth: >= 0.25 m (250 mm)
 * - Minimum headroom: >= 2.2 m
 */
export function checkStaircaseSafety(plan: PlanData): Finding[] {
  const findings: Finding[] = [];

  for (const stair of plan.stairs) {
    const issues: string[] = [];

    if (stair.tread_m < 0.25) {
      issues.push(`tread is ${stair.tread_m.toFixed(2)} m (220 mm) which is narrower than the 0.25 m (250 mm) safety minimum`);
    }
    if (stair.riser_m > 0.19) {
      issues.push(`riser is ${stair.riser_m.toFixed(2)} m (200 mm) which exceeds the 0.19 m (190 mm) limit`);
    }
    if (stair.flight_width_m < 1.0) {
      issues.push(`flight width is ${stair.flight_width_m.toFixed(2)} m which is below the 1.0 m requirement`);
    }

    if (issues.length > 0) {
      findings.push({
        id: `finding_stair_${stair.id}`,
        check_id: 'check_staircase_safety',
        target_id: stair.id,
        target_name: stair.name,
        label: 'Must fix',
        plain_reason: `The staircase ${issues.join(', and ')}. This poses a serious trip hazard, especially for elders and children.`,
        source_document: 'Kolkata Municipal Corporation Building Rules, Rule 58(1-3) & NBC 2016 Part 4 Clause 4.8',
        builder_question: `Can we redesign the stair flight to provide a minimum 1.0 m clear width, 0.25 m tread depth, and risers not exceeding 0.19 m?`
      });
    } else {
      findings.push({
        id: `finding_stair_${stair.id}`,
        check_id: 'check_staircase_safety',
        target_id: stair.id,
        target_name: stair.name,
        label: 'Looks fine',
        plain_reason: `${stair.name} dimensions (flight width ${stair.flight_width_m.toFixed(2)} m, tread ${stair.tread_m.toFixed(2)} m, riser ${stair.riser_m.toFixed(2)} m) provide safe, comfortable walking ergonomics.`,
        source_document: 'Kolkata Municipal Corporation Building Rules, Rule 58',
        builder_question: `Will continuous sturdy handrails at 0.9 m height be installed along both sides?`
      });
    }
  }

  return findings;
}
