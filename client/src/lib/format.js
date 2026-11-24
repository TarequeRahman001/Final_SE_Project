export const money = (value) => `$${Number(value).toLocaleString("en-US")}`;

/** Booking days are stored at midnight UTC, so they are shown in UTC as well. */
export const formatDay = (value) =>
  new Date(value).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });

/** A date as YYYY-MM-DD in the visitor's own time zone. */
export const localDay = (date = new Date()) => {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export const daysBetween = (start, end) => Math.round((new Date(end) - new Date(start)) / 86_400_000) + 1;
