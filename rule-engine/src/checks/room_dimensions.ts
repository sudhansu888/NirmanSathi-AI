import { PlanData, Finding } from '../../contract';

/**
 * Check 1: Room Minimum Area and Width
 * Source: Kolkata Municipal Corporation Building Rules, Rule 50, 51, 52
 * NBC 2016 Part 3 Clause 4.12
 */
export function checkRoomDimensions(plan: PlanData): Finding[] {
  const findings: Finding[] = [];

  for (const room of plan.rooms) {
    const minDimension = Math.min(room.length_m, room.width_m);

    if (room.type === 'habitable') {
      // Rule 50: Min area 9.5 m², Min width 2.4 m
      const minAreaReq = 9.5;
      const minWidthReq = 2.4;

      if (room.area_m2 < minAreaReq || minDimension < minWidthReq) {
        findings.push({
          id: `finding_dim_${room.id}`,
          check_id: 'check_room_dimensions',
          target_id: room.id,
          target_name: room.name,
          label: 'Must fix',
          plain_reason: `${room.name} provides ${room.area_m2.toFixed(1)} m² area and ${minDimension.toFixed(2)} m width, which does not meet the minimum requirement of ${minAreaReq} m² area and ${minWidthReq} m clear width for habitable rooms.`,
          source_document: 'Kolkata Municipal Corporation Building Rules, Rule 50 & NBC 2016 Part 3 Clause 4.12',
          builder_question: `Can we adjust adjacent partitions to ensure ${room.name} achieves at least ${minAreaReq} m² carpet area and ${minWidthReq} m clear width?`
        });
      } else {
        findings.push({
          id: `finding_dim_${room.id}`,
          check_id: 'check_room_dimensions',
          target_id: room.id,
          target_name: room.name,
          label: 'Looks fine',
          plain_reason: `${room.name} provides ${room.area_m2.toFixed(1)} m² area and ${minDimension.toFixed(2)} m clear width, comfortably exceeding the ${minAreaReq} m² area and ${minWidthReq} m width requirements.`,
          source_document: 'Kolkata Municipal Corporation Building Rules, Rule 50',
          builder_question: `Does this spacious layout allow your planned furniture and seating arrangement comfortably?`
        });
      }
    } else if (room.type === 'kitchen') {
      // Rule 51: Min area 4.5 m² (with dining) or 5.0 m², Min width 1.8 m
      const minAreaReq = 4.5;
      const minWidthReq = 1.8;

      if (room.area_m2 < minAreaReq || minDimension < minWidthReq) {
        findings.push({
          id: `finding_dim_${room.id}`,
          check_id: 'check_room_dimensions',
          target_id: room.id,
          target_name: room.name,
          label: 'Must fix',
          plain_reason: `${room.name} provides ${room.area_m2.toFixed(1)} m² area and ${minDimension.toFixed(2)} m width, which falls below the mandatory minimum of ${minAreaReq} m² area and ${minWidthReq} m width.`,
          source_document: 'Kolkata Municipal Corporation Building Rules, Rule 51',
          builder_question: `Can we expand the kitchen counter depth or width to provide at least ${minWidthReq} m clear working width?`
        });
      } else {
        findings.push({
          id: `finding_dim_${room.id}`,
          check_id: 'check_room_dimensions',
          target_id: room.id,
          target_name: room.name,
          label: 'Looks fine',
          plain_reason: `${room.name} provides ${room.area_m2.toFixed(1)} m² floor area and ${minDimension.toFixed(2)} m clear width, exceeding the minimum ${minAreaReq} m² and ${minWidthReq} m requirements.`,
          source_document: 'Kolkata Municipal Corporation Building Rules, Rule 51',
          builder_question: `Is the counter and sink layout optimized for your cooking workflow?`
        });
      }
    } else if (room.type === 'bath_wc') {
      // Rule 52: Combined bath + WC min area 1.8 m², min width 1.0 m
      const minAreaReq = 1.8;
      const minWidthReq = 1.0;

      if (room.area_m2 < minAreaReq || minDimension < minWidthReq) {
        findings.push({
          id: `finding_dim_${room.id}`,
          check_id: 'check_room_dimensions',
          target_id: room.id,
          target_name: room.name,
          label: 'Must fix',
          plain_reason: `${room.name} has ${room.area_m2.toFixed(1)} m² area and ${minDimension.toFixed(2)} m width, which is below the minimum ${minAreaReq} m² area and ${minWidthReq} m width for combined bath and toilet.`,
          source_document: 'Kolkata Municipal Corporation Building Rules, Rule 52(1)',
          builder_question: `Can the bathroom partition be adjusted to secure at least ${minAreaReq} m² usable space?`
        });
      } else {
        findings.push({
          id: `finding_dim_${room.id}`,
          check_id: 'check_room_dimensions',
          target_id: room.id,
          target_name: room.name,
          label: 'Looks fine',
          plain_reason: `${room.name} provides ${room.area_m2.toFixed(1)} m² usable area and ${minDimension.toFixed(2)} m width, meeting the required spatial comfort standards.`,
          source_document: 'Kolkata Municipal Corporation Building Rules, Rule 52(1)',
          builder_question: `Does the planned plumbing and wet/dry separation fit conveniently?`
        });
      }
    }
  }

  return findings;
}
