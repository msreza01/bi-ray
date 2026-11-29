"use client";
import { useState } from "react";
import { SAMPLE_USERS, DEFAULT_PRICING, UserRow } from "@/lib/admin";

export default function AdminStudio() {
  const [users, setUsers] = useState<UserRow[]>(SAMPLE_USERS);
  const [pricing, setPricing] = useState(DEFAULT_PRICING);
  const [levels, setLevels] = useState(["Company", "Region", "District", "Upazila", "Agent Point"]);
  const [newLevel, setNewLevel] = useState("");
  const [twoFA, setTwoFA] = useState(true);
  const [language, setLanguage] = useState("English (Default)");
  const [theme, setTheme] = useState("Microsoft Blue (Default)");
  const [audit] = useState([
    { time: "2026-11-29 21:00", user: "Super Admin", action: "Changed Pricing - Tokens 500 BDT" },
    { time: "2026-11-29 20:30", user: "Super Admin", action: "Added Hierarchy Level: Upazila" },
    { time: "2026-11-29 20:00", user: "Rahim Uddin", action: "Synced 3 Field Entries" },
  ]);
  const toggleUser = (id: string) => setUsers(users.map((u) => u.id === id ? { ...u, status: u.status === "Active" ? "Disabled" : "Active" } : u));
  const addLevel = () => { if (newLevel.trim()) { setLevels([...levels, newLevel.trim()]); setNewLevel(""); } };
  const resetAll = () => { setUsers(SAMPLE_USERS); setPricing(DEFAULT_PRICING); setLevels(["Company", "Region", "District", "Upazila", "Agent Point"]); setTwoFA(true); setLanguage("English (Default)"); setTheme("Microsoft Blue (Default)"); };
  return (
    <div className="space-y-4">
      <div className="card p-4">
        <h2 className="font-bold text-[18px]">Super Admin Panel — 15 Features • Level 1 No-Code • 1 Minute Change</h2>
        <p className="text-[13px] text-[#6B7280]">English default. 90% changes here in 1 minute, no code. Auto Backup ON. Every module has Reset. History never deleted on hierarchy change.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => alert("Backup created: backup-2026-11-29.zip - Auto Backup ON")}>Backup Now</button>
          <button className="px-3 py-2 bg-white border rounded font-semibold" onClick={() => alert("Restore point selected - Preview before Restore")}>Restore</button>
          <button className="px-3 py-2 bg-white border rounded font-semibold" onClick={() => alert("Audit Log Exported to Excel")}>Export Audit Log</button>
          <button className="px-3 py-2 bg-white border rounded font-semibold" onClick={resetAll}>Reset Everything to Default</button>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">Total Users</p><p className="text-[24px] font-bold text-[#0078D4]">{users.length}</p><p className="text-[12px]">Active: {users.filter((u) => u.status === "Active").length}</p></div>
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">AI Tokens Used</p><p className="text-[24px] font-bold text-[#0078D4]">{users.reduce((a, u) => a + u.tokensUsed, 0).toLocaleString()} / 100,000</p><p className="text-[12px]">Quota: 75% used</p></div>
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">Storage Used</p><p className="text-[24px] font-bold text-[#0078D4]">{users.reduce((a, u) => a + u.storageGB, 0).toFixed(1)} GB / 10 GB</p><p className="text-[12px]">Auto alert at 80%</p></div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-4">
          <p className="font-bold">💰 Pricing Management — Change in 1 Minute (Dynamic)</p>
          <p className="text-[12px] text-[#6B7280]">Admin sets price, user buys extra Tokens / Storage from Billing.</p>
          <div className="mt-3 space-y-2 text-[13px]">
            <div className="flex justify-between items-center"><span>1 Lakh AI Tokens Price ({pricing.currency})</span><input type="number" value={pricing.tokenPricePerLakh} onChange={(e) => setPricing({ ...pricing, tokenPricePerLakh: Number(e.target.value) })} className="input !w-[120px]" /></div>
            <div className="flex justify-between items-center"><span>10 GB Storage Price ({pricing.currency})</span><input type="number" value={pricing.storagePricePer10GB} onChange={(e) => setPricing({ ...pricing, storagePricePer10GB: Number(e.target.value) })} className="input !w-[120px]" /></div>
          </div>
          <p className="text-[12px] mt-2 text-green-700">✅ Saved instantly. Billing page will show new price. No code, no deploy.</p>
        </div>
        <div className="card p-4">
          <p className="font-bold">🏢 Hierarchy Management — Dynamic + Resettable</p>
          <p className="text-[12px] text-[#6B7280]">Add / Remove / Rename / Reorder. IDs never change. BDO can be absent.</p>
          <div className="mt-2 flex flex-wrap gap-2">{levels.map((l, i) => <span key={l} className="px-2 py-1 bg-[#EAF4FF] rounded text-[13px]">{i + 1}. {l} <button onClick={() => setLevels(levels.filter((x) => x !== l))} className="ml-1 text-red-600">×</button></span>)}</div>
          <div className="flex gap-2 mt-3"><input value={newLevel} onChange={(e) => setNewLevel(e.target.value)} placeholder="New Level Name e.g. BDO" className="input flex-1" /><button onClick={addLevel} className="btn-primary">Add Level</button></div>
          <p className="text-[12px] mt-2">⚠️ Label change is safe. Agent Point ID stays stable. History/Feedback never deleted.</p>
        </div>
      </div>
      <div className="card p-4">
        <p className="font-bold">👥 User Management + Roles & Permissions</p>
        <table className="w-full text-[13px] mt-3"><thead><tr><th className="text-left p-2 border">Name</th><th className="text-left p-2 border">Email</th><th className="text-left p-2 border">Role</th><th className="text-left p-2 border">Tokens</th><th className="text-left p-2 border">Storage</th><th className="text-left p-2 border">Status</th><th className="text-left p-2 border">Action</th></tr></thead><tbody>{users.map((u) => <tr key={u.id}><td className="p-2 border font-bold">{u.name}</td><td className="p-2 border">{u.email}</td><td className="p-2 border">{u.role}</td><td className="p-2 border">{u.tokensUsed.toLocaleString()}</td><td className="p-2 border">{u.storageGB} GB</td><td className="p-2 border">{u.status}</td><td className="p-2 border"><button onClick={() => toggleUser(u.id)} className="px-2 py-1 bg-white border rounded text-[12px]">{u.status === "Active" ? "Disable" : "Enable"}</button></td></tr>)}</tbody></table>
        <p className="text-[12px] mt-2">Roles: Super Admin, Admin, Supervisor, Field Officer, Viewer — Permissions per module: View / Edit / Delete / Export. Change in 1 minute.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-4"><p className="font-bold">🔐 Security Settings</p><div className="text-[13px] mt-2 space-y-2"><label className="flex justify-between"><span>Two-Factor Auth (2FA)</span><input type="checkbox" checked={twoFA} onChange={(e) => setTwoFA(e.target.checked)} /></label><p>Password Policy: Min 8 chars, 1 number, 1 symbol • Session: 8 hours • Login alerts ON • API Keys: 2 active • GDPR: Export/Delete My Data ready</p></div></div>
        <div className="card p-4"><p className="font-bold">🎨 System Settings</p><div className="text-[13px] mt-2 space-y-2"><div className="flex justify-between"><span>Default Language</span><select value={language} onChange={(e) => setLanguage(e.target.value)} className="input !w-[160px]"><option>English (Default)</option><option>Bangla</option></select></div><div className="flex justify-between"><span>Theme</span><select value={theme} onChange={(e) => setTheme(e.target.value)} className="input !w-[160px]"><option>Microsoft Blue (Default)</option><option>Teal</option><option>Purple</option><option>Green</option><option>Orange</option><option>Grey</option></select></div><p>Timezone: Asia/Dhaka • 1-click theme change • Reset to Microsoft Blue</p></div></div>
      </div>
      <div className="card p-4"><p className="font-bold">📋 Audit Log / Activity</p><table className="w-full text-[13px] mt-2"><tbody>{audit.map((a, i) => <tr key={i}><td className="p-2 border">{a.time}</td><td className="p-2 border">{a.user}</td><td className="p-2 border">{a.action}</td></tr>)}</tbody></table></div>
      <div className="card p-4"><p className="font-bold">All 15 Admin + Security Features — Included</p><p className="text-[13px] text-[#6B7280] mt-1">1 Super Admin Dashboard, 2 User Management, 3 Roles & Permissions, 4 Hierarchy Management, 5 Pricing (Tokens + Storage), 6 Theme Management, 7 Backup & Restore, 8 Audit Log, 9 Security (2FA, Password, Session), 10 Data Privacy / GDPR, 11 API Keys / Integrations, 12 AI Token Usage & Quota, 13 Storage Usage & Quota, 14 System Settings (Language, Timezone), 15 Reset Everything. All Dynamic + Resettable. Level 1 No-Code.</p></div>
    </div>
  );
}
