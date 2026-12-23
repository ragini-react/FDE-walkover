const format = (iso: string, month: "short" | "long") =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric", timeZone: "UTC" });

/** "23 Dec 2026" */
export const shortDate = (iso: string) => format(iso, "short");
/** "23 December 2026" */
export const longDate = (iso: string) => format(iso, "long");
