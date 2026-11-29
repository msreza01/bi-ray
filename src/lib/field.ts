// BI Ray Desktop + Field Engine - Deterministic
export type FieldEntry = { id: string; agentPointId: string; agentName: string; region: string; amount: number; date: string; gps: string; photo: string; status: "Saved Offline" | "Synced" | "Pending"; note: string };
export const SAMPLE_FIELD: FieldEntry[] = [
  { id: "F1", agentPointId: "AP-1001", agentName: "Rahim Uddin", region: "Dhaka", amount: 12500, date: "2026-11-29", gps: "23.8103, 90.4125", photo: "receipt.jpg", status: "Synced", note: "Daily Collection" },
  { id: "F2", agentPointId: "AP-1002", agentName: "Karim Mia", region: "Chattogram", amount: 9800, date: "2026-11-29", gps: "22.3569, 91.7832", photo: "shop.jpg", status: "Saved Offline", note: "New shop visit" },
  { id: "F3", agentPointId: "AP-1003", agentName: "Nasrin Akter", region: "Sylhet", amount: 15400, date: "2026-11-29", gps: "24.8949, 91.8687", photo: "collection.jpg", status: "Pending", note: "Collection + Feedback" },
];
export function totalCollection(rows: FieldEntry[]) { return rows.reduce((a, r) => a + r.amount, 0); }
export function syncAll(rows: FieldEntry[]): FieldEntry[] { return rows.map((r) => ({ ...r, status: "Synced" as const })); }
