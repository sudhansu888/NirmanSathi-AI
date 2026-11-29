/**
 * NirmanSathi Solar Trajectory Calculator
 * Calculates accurate solar azimuth and elevation angles for Indian cities.
 * Default coordinates: Kolkata, West Bengal (22.5726° N, 88.3639° E).
 */

export interface SolarPosition {
  azimuth_deg: number; // 0 = North, 90 = East, 180 = South, 270 = West
  elevation_deg: number; // Degrees above horizon (0 to 90)
  is_daylight: boolean;
  peak_thermal_load: boolean; // True during 14:00 to 17:00 West sun exposure
}

/**
 * Calculates solar position for a given time of day.
 * @param decimalHour 6.0 to 18.0 (e.g. 14.5 for 2:30 PM)
 * @param latitude Latitude in degrees (default 22.57° N for Kolkata)
 * @param dayOfYear Day of year 1 to 365 (default 172 = June Summer Solstice)
 */
export function calculateSolarPosition(
  decimalHour: number,
  latitude: number = 22.57,
  dayOfYear: number = 172
): SolarPosition {
  // Solar declination angle delta
  const declination_rad = (23.45 * Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81)) * Math.PI) / 180;
  const lat_rad = (latitude * Math.PI) / 180;

  // Hour angle omega (-90 deg at 6 AM, 0 at noon, +90 deg at 6 PM)
  const hourAngle_deg = (decimalHour - 12) * 15;
  const hourAngle_rad = (hourAngle_deg * Math.PI) / 180;

  // Solar elevation (altitude) alpha
  const sinAlpha =
    Math.sin(lat_rad) * Math.sin(declination_rad) +
    Math.cos(lat_rad) * Math.cos(declination_rad) * Math.cos(hourAngle_rad);
  const elevation_rad = Math.asin(Math.max(-1, Math.min(1, sinAlpha)));
  const elevation_deg = Math.max(0, (elevation_rad * 180) / Math.PI);

  // Solar azimuth gamma (measured clockwise from North)
  let azimuth_deg = 180;
  if (elevation_deg > 0.1) {
    const cosGamma =
      (Math.sin(elevation_rad) * Math.sin(lat_rad) - Math.sin(declination_rad)) /
      (Math.cos(elevation_rad) * Math.cos(lat_rad));
    const gamma_rad = Math.acos(Math.max(-1, Math.min(1, cosGamma)));
    azimuth_deg = (gamma_rad * 180) / Math.PI;

    if (decimalHour > 12) {
      azimuth_deg = 360 - azimuth_deg;
    }
  }

  const isDaylight = elevation_deg > 0 && decimalHour >= 5.5 && decimalHour <= 18.5;
  // West exposure peak heat: between 14:00 and 17:00 when azimuth is 240° - 300°
  const peakThermalLoad = isDaylight && decimalHour >= 14.0 && decimalHour <= 17.0;

  return {
    azimuth_deg: Math.round(azimuth_deg * 10) / 10,
    elevation_deg: Math.round(elevation_deg * 10) / 10,
    is_daylight: isDaylight,
    peak_thermal_load: peakThermalLoad
  };
}
