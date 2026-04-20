// ─────────────────────────────────────────────────────────────
// timeHelpers.js
// Pure utility functions for time calculations used throughout
// the attendance and shift pages.
// ─────────────────────────────────────────────────────────────

/**
 * Convert "HH:MM" string to total minutes since midnight.
 * e.g. "09:30" → 570
 */
export function timeToMinutes(timeString) {
  const [hours, minutes] = timeString.split(":").map(Number);
  return hours * 60 + minutes;
}

/**
 * Format a number of minutes into a readable "Xh Ym" string.
 * e.g. 570 → "9h 30m"
 */
export function minutesToLabel(totalMinutes) {
  if (totalMinutes <= 0) return "0h 0m";
  return `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`;
}

/**
 * Build initials from a full name.
 * e.g. "Arjun Sharma" → "AS"
 */
export function getInitials(fullName) {
  return fullName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/**
 * Calculate gross work time, total break time, and net work time
 * for a single attendance record.
 *
 * @param {string|null} checkIn  - "HH:MM" or null
 * @param {string|null} checkOut - "HH:MM" or null (uses current time if absent)
 * @param {Array}       breaks   - array of { s: "HH:MM", e: "HH:MM" }
 * @returns {{ gross: string, breakTime: string, net: string }}
 */
export function calcWorkTime(checkIn, checkOut, breaks) {
  if (!checkIn) return { gross: "—", breakTime: "—", net: "—" };

  const now    = new Date();
  const endMin = checkOut
    ? timeToMinutes(checkOut)
    : now.getHours() * 60 + now.getMinutes();

  const grossMin = endMin - timeToMinutes(checkIn);

  const breakMin = breaks.reduce((total, b) => {
    if (b.e) return total + (timeToMinutes(b.e) - timeToMinutes(b.s));
    return total;
  }, 0);

  return {
    gross:     minutesToLabel(grossMin),
    breakTime: minutesToLabel(breakMin),
    net:       minutesToLabel(grossMin - breakMin),
  };
}

/**
 * Calculate the total duration of a shift (handles overnight shifts).
 * e.g. start="22:00", end="07:00" → "9h 0m"
 */
export function calcShiftDuration(startTime, endTime) {
  if (!startTime || !endTime) return "—";
  const startMin = timeToMinutes(startTime);
  const endMin   = timeToMinutes(endTime);
  const duration = endMin > startMin ? endMin - startMin : 1440 - startMin + endMin;
  return minutesToLabel(duration);
}

/**
 * Net work hours for a shift after subtracting break time.
 */
export function calcShiftNetHours(startTime, endTime, breakMins) {
  if (!startTime || !endTime) return "—";
  const startMin = timeToMinutes(startTime);
  const endMin   = timeToMinutes(endTime);
  const duration = endMin > startMin ? endMin - startMin : 1440 - startMin + endMin;
  return minutesToLabel(duration - breakMins);
}
