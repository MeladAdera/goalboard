export const SITE_NAME = { ar: "Hang It", en: "Hang It" } as const;   // one name in both languages

/** Arabic-Indic digits, no grouping: 2027 -> "٢٠٢٧". */
export const arDigits = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

/**
 * The year that is ending. During the first week of January we still treat
 * the previous year as "current", so late visitors see a consistent story.
 */
export function currentYear(now = new Date()): number {
  const y = now.getFullYear();
  return now.getMonth() === 0 && now.getDate() <= 7 ? y - 1 : y;
}

export function hijriYear(d: Date): number {
  try {
    const s = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { year: "numeric" }).format(d);
    const n = parseInt(s, 10);
    if (n > 1400) return n;
  } catch {}
  return Math.round((d.getFullYear() - 622) * (33 / 32)); // rough fallback
}

export function years(now = new Date()) {
  const Y = currentYear(now), N = Y + 1;
  const H = hijriYear(new Date(N, 0, 1));
  return { Y, N, n2: String(N).slice(-2), H };
}

/** Fill {Y} {N} {n2} {H} (Latin digits) and {YA} {NA} {n2A} {HA} (Arabic digits). */
export function fillYears(s: string, y = years()): string {
  return s
    .replace(/\{YA\}/g, arDigits(y.Y)).replace(/\{NA\}/g, arDigits(y.N))
    .replace(/\{n2A\}/g, arDigits(y.n2)).replace(/\{HA\}/g, arDigits(y.H))
    .replace(/\{Y\}/g, String(y.Y)).replace(/\{N\}/g, String(y.N))
    .replace(/\{n2\}/g, y.n2).replace(/\{H\}/g, String(y.H));
}

/** Deep-fill every string (and string-returning function) in a table. */
export function fillDeep<T>(v: T): T {
  if (typeof v === "string") return fillYears(v) as T;
  if (typeof v === "function") {
    const f = v as unknown as (...a: unknown[]) => unknown;
    return ((...a: unknown[]) => fillDeep(f(...a))) as T;
  }
  if (Array.isArray(v)) return v.map(fillDeep) as T;
  if (v && typeof v === "object") {
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) o[k] = fillDeep(x);
    return o as T;
  }
  return v;
}

export const YR = years();
