// BI Ray Admin + Security Engine
export type UserRow = { id: string; name: string; email: string; role: string; status: "Active" | "Disabled"; tokensUsed: number; storageGB: number };
export const SAMPLE_USERS: UserRow[] = [
  { id: "U1", name: "Md. Shahin Reza", email: "admin@biray.com", role: "Super Admin", status: "Active", tokensUsed: 45000, storageGB: 2.4 },
  { id: "U2", name: "Rahim Uddin", email: "rahim@biray.com", role: "Field Officer", status: "Active", tokensUsed: 12000, storageGB: 0.8 },
  { id: "U3", name: "Nasrin Akter", email: "nasrin@biray.com", role: "Supervisor", status: "Active", tokensUsed: 18000, storageGB: 1.1 },
];
export type Pricing = { tokenPricePerLakh: number; storagePricePer10GB: number; currency: string };
export const DEFAULT_PRICING: Pricing = { tokenPricePerLakh: 500, storagePricePer10GB: 300, currency: "BDT" };
