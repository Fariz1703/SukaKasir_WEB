const TIME_ZONE = "Asia/Jakarta";

function getParts(iso: string | null | undefined, options: Intl.DateTimeFormatOptions) {
  if (!iso) return null;

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null; // tanggal tidak valid

  const parts = new Intl.DateTimeFormat("id-ID", {
    timeZone: TIME_ZONE,
    ...options,
  }).formatToParts(date);

  return (type: string) => parts.find((p) => p.type === type)?.value ?? "";
}

export function formatDate(iso?: string | null): string {
  const get = getParts(iso, { day: "2-digit", month: "2-digit", year: "2-digit" });
  return get ? `${get("day")}/${get("month")}/${get("year")}` : "-";
}

export function formatTimeString(time?: string | null): string {
  if (!time) return "-";
  const [hh, mm] = time.split(":");
  if (!hh || !mm) return "-";
  return `${hh.padStart(2, "0")}:${mm.padStart(2, "0")}`;
}