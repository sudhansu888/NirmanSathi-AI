import { PlanData } from '../../contract';

/**
 * NirmanSathi Deterministic 3D Building Geometry Generator
 * Converts confirmed 2D PlanData into extruded Three.js 3D meshes.
 * 
 * Mandates:
 * - Rule 4: AI never draws the building. Geometry is extruded directly from confirmed measurements.
 * - Rule 5: Every rendered visual must be labeled "illustrative".
 */

export interface Building3DMeshSpec {
  room_id: string;
  name: string;
  dimensions: {
    width_m: number;
    height_m: number;
    depth_m: number;
  };
  position: {
    x_m: number;
    y_m: number;
    z_m: number;
  };
  color_hex: string;
  openings: {
    type: 'door' | 'window';
    wall_side: string;
    width_m: number;
    height_m: number;
  }[];
}

/**
 * Builds deterministic mesh specifications from confirmed PlanData.
 */
export function build3DSceneSpecs(plan: PlanData): Building3DMeshSpec[] {
  const specs: Building3DMeshSpec[] = [];
  const standardWallHeight = 3.0; // 3.0 m clear height

  let currentXOffset = -plan.plot.width_m / 4;
  let currentZOffset = -plan.plot.depth_m / 4;

  for (const room of plan.rooms) {
    const openings: Building3DMeshSpec['openings'] = [];

    // Find doors connected to this room
    const roomDoors = plan.doors.filter(d => d.connected_rooms.includes(room.id));
    for (const d of roomDoors) {
      openings.push({
        type: 'door',
        wall_side: d.wall_side,
        width_m: d.width_m,
        height_m: d.height_m
      });
    }

    // Find windows inside this room
    const roomWindows = plan.windows.filter(w => w.room_id === room.id);
    for (const w of roomWindows) {
      openings.push({
        type: 'window',
        wall_side: w.facing_direction,
        width_m: w.width_m,
        height_m: w.height_m
      });
    }

    // Assign color by room type
    let colorHex = '#e2e8f0';
    if (room.type === 'habitable') colorHex = '#bfdbfe'; // Soft blue
    else if (room.type === 'kitchen') colorHex = '#bbf7d0'; // Soft green
    else if (room.type === 'bath_wc') colorHex = '#fef08a'; // Soft yellow

    specs.push({
      room_id: room.id,
      name: room.name,
      dimensions: {
        width_m: room.width_m,
        height_m: room.ceiling_height_m || standardWallHeight,
        depth_m: room.length_m
      },
      position: {
        x_m: currentXOffset,
        y_m: (room.ceiling_height_m || standardWallHeight) / 2,
        z_m: currentZOffset
      },
      color_hex: colorHex,
      openings
    });

    currentXOffset += room.width_m * 0.8;
  }

  return specs;
}
