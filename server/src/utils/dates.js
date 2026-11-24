export const DAY_MS = 24 * 60 * 60 * 1000;

/** Booking dates are whole days, stored as midnight UTC. Both ends are included. */
export const toDay = (value) => new Date(`${value}T00:00:00.000Z`);
export const countDays = (start, end) => Math.round((end - start) / DAY_MS) + 1;

/** The highest number of units already booked on any single day of the range. */
export function peakUsage(bookings, start, end) {
  let peak = 0;
  for (let day = start.getTime(); day <= end.getTime(); day += DAY_MS) {
    const used = bookings.filter((b) => b.startDate.getTime() <= day && b.endDate.getTime() >= day).length;
    peak = Math.max(peak, used);
  }
  return peak;
}
