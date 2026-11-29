// BI Ray Transformation Engine - Deterministic Rule Engine
// AI only suggests, this engine calculates. No AI numbers.
// Power BI Power Query level - 40 features
export type Row = Record<string, any>;
export type Step = { id: string; type: string; label: string; params: any };

export function trimText(v: any) { return typeof v === "string" ? v.trim() : v; }
export function cleanText(v: any) { return typeof v === "string" ? v.replace(/[\x00-\x1F\x7F]/g, "").trim() : v; }
export function toUpper(v: any) { return typeof v === "string" ? v.toUpperCase() : v; }
export function toLower(v: any) { return typeof v === "string" ? v.toLowerCase() : v; }
export function toProper(v: any) { return typeof v === "string" ? v.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase()) : v; }
export function extractFirst(v: any, n: number) { return typeof v === "string" ? v.slice(0, n) : v; }
export function replaceErrors(rows: Row[], col: string, replacement: any = 0) {
  return rows.map((r) => ({ ...r, [col]: r[col] === null || r[col] === undefined || r[col] === "Error" || Number.isNaN(r[col]) ? replacement : r[col] }));
}
export function fillDown(rows: Row[], col: string) {
  let last: any = null;
  return rows.map((r) => { if (r[col] !== null && r[col] !== "" && r[col] !== undefined) last = r[col]; return { ...r, [col]: r[col] ?? last }; });
}
export function fillUp(rows: Row[], col: string) {
  let next: any = null;
  const out = [...rows].reverse().map((r) => { if (r[col] !== null && r[col] !== "" && r[col] !== undefined) next = r[col]; return { ...r, [col]: r[col] ?? next }; });
  return out.reverse();
}
export function addIndex(rows: Row[]) { return rows.map((r, i) => ({ Index: i + 1, ...r })); }
export function keepTopN(rows: Row[], n: number) { return rows.slice(0, n); }
export function removeTopN(rows: Row[], n: number) { return rows.slice(n); }
export function roundNum(v: any, decimals = 0) { const n = Number(v); return isNaN(n) ? v : Math.round(n * Math.pow(10, decimals)) / Math.pow(10, decimals); }
export function dateParts(dateStr: any) {
  const d = new Date(dateStr); if (isNaN(d.getTime())) return { Year: "", Month: "", Quarter: "", Week: "" };
  return { Year: d.getFullYear(), Month: d.toLocaleString("en", { month: "short" }), Quarter: "Q" + (Math.floor(d.getMonth() / 3) + 1), Week: Math.ceil(d.getDate() / 7) };
}
export function pivotColumn(rows: Row[], rowCol: string, colCol: string, valCol: string) {
  const cols = Array.from(new Set(rows.map((r) => String(r[colCol]))));
  const grouped: Record<string, any> = {};
  rows.forEach((r) => { const k = String(r[rowCol]); if (!grouped[k]) grouped[k] = { [rowCol]: r[rowCol] }; grouped[k][String(r[colCol])] = r[valCol]; });
  return { rows: Object.values(grouped), cols };
}
export function profile(rows: Row[]) {
  if (!rows.length) return [];
  const cols = Object.keys(rows[0]);
  return cols.map((c) => {
    const vals = rows.map((r) => r[c]);
    const nulls = vals.filter((v) => v === null || v === "" || v === undefined).length;
    const uniques = new Set(vals.map((v) => String(v))).size;
    return { column: c, rows: rows.length, nullPercent: Math.round((nulls / rows.length) * 100), uniquePercent: Math.round((uniques / rows.length) * 100), uniqueCount: uniques };
  });
}
export function toMCode(steps: Step[]) {
  // M Language View - read-only preview
  let code = "let\n";
  steps.forEach((s, i) => { code += `    Step${i + 1} = // ${s.label}\n`; });
  code += '    Source = Excel.Workbook(File.Contents("data.xlsx"))\nin\n    Source';
  return code;
}
export function aiSuggest(columns: string[]): string[] {
  // AI Suggestion - local, no token cost, only column names used
  const s: string[] = [];
  if (columns.includes("Sales") && columns.includes("Cost")) s.push("Create Profit = Sales - Cost");
  if (columns.includes("Order Date") || columns.includes("Date")) s.push("Extract Year, Month, Quarter from Date");
  if (columns.includes("Phone")) s.push("Extract First 3 characters from Phone for Area Code");
  if (columns.includes("Region")) s.push("Fill Down Region to fill empty cells");
  if (columns.includes("Sales")) s.push("Round Sales to 0 decimals");
  return s.length ? s : ["Upload Excel/CSV to see AI suggestions. Only column names + 5 sample rows are used."];
}
