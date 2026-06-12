/** "2026-03-01" → "March 2026". Month granularity is enough for a portfolio. */
export function formatDate(iso: string): string {
  const [year, month] = iso.split("-").map(Number);
  const name = new Date(Date.UTC(year, month - 1)).toLocaleString("en-US", {
    month: "long",
    timeZone: "UTC",
  });
  return `${name} ${year}`;
}
