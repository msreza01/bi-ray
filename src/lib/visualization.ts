// BI Ray Visualization Engine - Deterministic Rule Engine
// AI only suggests, this engine calculates. No AI numbers.
export type VRow = { Region: string; Month: string; Sales: number; Cost: number; Profit: number; Qty: number };
export const SAMPLE: VRow[] = [
  { Region: "Dhaka", Month: "Jan", Sales: 12000, Cost: 8000, Profit: 4000, Qty: 120 },
  { Region: "Dhaka", Month: "Feb", Sales: 15000, Cost: 9000, Profit: 6000, Qty: 150 },
  { Region: "Dhaka", Month: "Mar", Sales: 18000, Cost: 10000, Profit: 8000, Qty: 180 },
  { Region: "Chattogram", Month: "Jan", Sales: 9000, Cost: 6000, Profit: 3000, Qty: 90 },
  { Region: "Chattogram", Month: "Feb", Sales: 11000, Cost: 7000, Profit: 4000, Qty: 110 },
  { Region: "Chattogram", Month: "Mar", Sales: 14000, Cost: 8000, Profit: 6000, Qty: 140 },
  { Region: "Sylhet", Month: "Jan", Sales: 7000, Cost: 5000, Profit: 2000, Qty: 70 },
  { Region: "Sylhet", Month: "Feb", Sales: 8000, Cost: 5000, Profit: 3000, Qty: 80 },
  { Region: "Sylhet", Month: "Mar", Sales: 10000, Cost: 6000, Profit: 4000, Qty: 100 },
];
export function sum(rows: VRow[], col: keyof VRow) { return rows.reduce((a, r) => a + Number(r[col] || 0), 0); }
export function avg(rows: VRow[], col: keyof VRow) { return rows.length ? sum(rows, col) / rows.length : 0; }
export function forecast(rows: VRow[]) {
  // Simple linear trend on Sales - rule engine, not AI
  const vals = rows.map((r) => r.Sales);
  const n = vals.length; const avgX = (n - 1) / 2; const avgY = vals.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0; vals.forEach((y, x) => { num += (x - avgX) * (y - avgY); den += (x - avgX) * (x - avgX); });
  const slope = den ? num / den : 0; const next = Math.round(avgY + slope * (n - avgX));
  return { nextMonthForecast: next, trend: slope > 0 ? "Up" : slope < 0 ? "Down" : "Flat", slope: Math.round(slope) };
}
export function aiVisualSuggest(columns: string[]): string[] {
  const s: string[] = [];
  if (columns.includes("Sales")) s.push("Bar Chart: Sales by Region - best for comparison");
  if (columns.includes("Month")) s.push("Line Chart: Sales over Month - best for trend");
  if (columns.includes("Region")) s.push("Donut Chart: Sales share by Region");
  if (columns.includes("Profit")) s.push("Waterfall: Profit breakdown by Region");
  s.push("Q&A: Type 'Sales by Region' to get chart automatically");
  return s;
}
export const THEMES = [
  { id: "blue", name: "Microsoft Blue (Default)", primary: "#0078D4", light: "#EAF4FF" },
  { id: "teal", name: "Teal", primary: "#008272", light: "#E6F4F2" },
  { id: "purple", name: "Purple", primary: "#5C2E91", light: "#F3EBFA" },
  { id: "green", name: "Green", primary: "#107C10", light: "#E8F5E8" },
  { id: "orange", name: "Orange", primary: "#D83B01", light: "#FDEDE6" },
  { id: "grey", name: "Grey", primary: "#616161", light: "#F3F3F3" },
];
