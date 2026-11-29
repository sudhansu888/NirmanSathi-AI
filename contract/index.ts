/**
 * NirmanSathi - Core Data Contracts
 * Single source of truth for PlanData, Finding, PlanVersion, and SiteStudy.
 *
 * Rules:
 * - AI never decides numbers. All check inputs come from confirmed PlanData.
 * - Every finding must have exactly 4 parts: label, plain_reason, source_document, builder_question.
 * - Every accepted fix creates an immutable PlanVersion; previous versions are never overwritten.
 * - Units are always metres (m) and square metres (m²).
 */

export type FindingLabel = 'Must fix' | 'Ask engineer' | 'Looks fine';
export type FindingOutcome = 'PASS' | 'POTENTIAL_ISSUE' | 'NEEDS_INFORMATION' | 'NOT_APPLICABLE';
export type FindingSeverity = 'high' | 'medium' | 'low' | 'info';

export type RoomType =
  | 'habitable'
  | 'kitchen'
  | 'bath_wc'
  | 'wc_only'
  | 'bath_only'
  | 'circulation'
  | 'balcony'
  | 'utility';

export type CompassDirection =
  | 'North'
  | 'South'
  | 'East'
  | 'West'
  | 'North-East'
  | 'North-West'
  | 'South-East'
  | 'South-West';

export interface PlotData {
  width_m: number;
  depth_m: number;
  total_area_m2: number;
  north_azimuth_deg: number; // 0 to 360 degrees
  front_facing?: CompassDirection | string;
  abutting_road_width_m?: number;
}

export interface SetbacksData {
  front_m: number;
  rear_m: number;
  side1_m: number;
  side2_m: number;
  confidence?: number; // 0.0 to 1.0
}

export interface RoomData {
  id: string;
  name: string;
  type: RoomType;
  floor: number; // 0 = Ground Floor, 1 = First Floor, etc.
  length_m: number;
  width_m: number;
  area_m2: number;
  ceiling_height_m?: number;
  confidence?: number; // 0.0 to 1.0 proposal
}

export interface DoorData {
  id: string;
  name?: string;
  connected_rooms: string[]; // room IDs or 'exterior'
  width_m: number;
  height_m: number;
  wall_side?: string;
  confidence?: number;
}

export interface WindowData {
  id: string;
  room_id: string;
  width_m: number;
  height_m: number;
  glazing_area_m2: number;
  facing_direction: CompassDirection | string;
  azimuth_deg: number; // 0 to 360 degrees
  external?: boolean;
  confidence?: number;
}

export interface VentilationShaftData {
  id: string;
  name: string;
  length_m: number;
  width_m: number;
  area_m2: number;
  open_to_sky: boolean;
  confidence?: number;
}

export interface StaircaseData {
  id: string;
  name?: string;
  flight_width_m: number;
  riser_m: number;
  tread_m: number;
  headroom_m: number;
  num_risers?: number;
  confidence?: number;
}

export interface PlanConfirmation {
  status: 'pending' | 'confirmed' | 'rejected';
  confirmedByOwner: boolean;
  confirmedAt?: string;
  confirmedByUserId?: string;
}

/**
 * Confirmed Plan Data structure.
 * Single Source of Truth for all calculations.
 */
export interface PlanData {
  schemaVersion: string;
  projectId: string;
  projectName?: string;
  city: string;
  municipalBody?: string;
  units: 'm';
  plot: PlotData;
  setbacks: SetbacksData;
  rooms: RoomData[];
  doors: DoorData[];
  windows: WindowData[];
  ventilation_shafts?: VentilationShaftData[];
  stairs: StaircaseData[];
  confirmation: PlanConfirmation;
}

/**
 * Finding format - strictly 4 parts as defined by Rule 7.
 * Banned words: approved, safe, compliant, certified, accurate.
 */
export interface Finding {
  id: string;
  check_id:
    | 'check_room_dimensions'
    | 'check_window_ventilation'
    | 'check_bath_kitchen_vent'
    | 'check_staircase_safety'
    | 'check_boundary_setbacks'
    | 'check_solar_thermal_orientation';
  rule_id: string;
  target_id: string; // e.g. 'room_bath_01', 'stair_main_01', 'setbacks.rear_m'
  target_name: string;

  // --- Mandatory 4 parts ---
  label: FindingLabel;
  outcome: FindingOutcome;
  severity?: FindingSeverity;
  plain_reason: string;
  source_document: string;
  clause_reference: string;
  builder_question: string;

  calculation_details?: Record<string, any>;
  timestamp: string;
}

/**
 * Immutable Plan Version.
 */
export interface PlanVersion {
  version_id: string; // e.g., 'v1', 'v2', 'v3'
  version_number: number; // 1, 2, 3...
  parent_version_id: string | null;
  timestamp: string; // ISO 8601
  owner_id: string;
  change_summary: string;
  accepted_fix_ids?: string[];
  plan_data: PlanData;
  findings_snapshot: Finding[];
}

/**
 * Site Study data including photos, owner questionnaire, and live AQI.
 */
export interface SiteStudyData {
  plot_id: string;
  project_id: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  photos: {
    side:
      | 'front_road'
      | 'north_boundary'
      | 'south_boundary'
      | 'east_boundary'
      | 'west_boundary'
      | 'neighbor_structures'
      | 'waterlogging_plinth'
      | 'compass';
    file_url: string;
    caption?: string;
  }[];
  answers: {
    monsoon_waterlogging: boolean;
    road_traffic_noise: 'low' | 'moderate' | 'heavy';
    prevailing_breeze: string;
  };
  air_quality?: {
    aqi: number;
    category: string;
    dominant_pollutant: string;
    concentration?: string;
    architectural_hint?: string;
  };
  sun_path: {
    latitude: number;
    longitude: number;
    peak_west_heat_hours: string;
  };
  created_at: string;
}
