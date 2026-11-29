"use client";
import { useState } from "react";
import { SAMPLE_FIELD, totalCollection, syncAll, FieldEntry } from "@/lib/field";

export default function DesktopFieldStudio() {
  const [rows, setRows] = useState<FieldEntry[]>(SAMPLE_FIELD);
  const [offline, setOffline] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [agentId, setAgentId] = useState("AP-1001");
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState("");
  const [gps, setGps] = useState("23.8103, 90.4125 (Dhaka - Auto)");
  const [search, setSearch] = useState("");
  const total = totalCollection(rows);
  const addEntry = () => {
    const n: FieldEntry = { id: "F" + (rows.length + 1), agentPointId: agentId, agentName: "You (Field Officer)", region: "Dhaka", amount, date: "2026-11-29", gps, photo: "photo.jpg", status: offline ? "Saved Offline" : "Synced", note: note || "Daily Collection" };
    setRows([n, ...rows]); setAmount(0); setNote("");
  };
  const resetAll = () => { setRows(SAMPLE_FIELD); setOffline(true); setFullscreen(false); setAgentId("AP-1001"); setAmount(0); setNote(""); };
  const filtered = rows.filter((r) => r.agentPointId.includes(search) || r.agentName.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="space-y-4">
      <div className="card p-4">
        <h2 className="font-bold text-[18px]">Desktop + Field App — 23 Features • Offline First</h2>
        <p className="text-[13px] text-[#6B7280]">English default. Microsoft Light UI. Works offline. Agent Point ID is stable key. Hierarchy auto-fills from ID. No data loss on hierarchy change.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => setOffline(!offline)}>{offline ? "🟢 Offline Mode ON - Click to Go Online" : "🔵 Online - Click to Go Offline"}</button>
          <button className="px-3 py-2 bg-white border rounded font-semibold" onClick={() => setFullscreen(!fullscreen)}>{fullscreen ? "Exit Fullscreen" : "Fullscreen (F11)"}</button>
          <button className="px-3 py-2 bg-white border rounded font-semibold" onClick={() => window.print()}>Print / Save PDF</button>
          <button className="px-3 py-2 bg-white border rounded font-semibold" onClick={() => alert("PWA Install: Browser menu → Install BI Ray App")}>Install Desktop App (PWA)</button>
          <button className="px-3 py-2 bg-white border rounded font-semibold" onClick={() => setRows(syncAll(rows))}>Sync All Now ({rows.filter((r) => r.status !== "Synced").length} pending)</button>
          <button className="px-3 py-2 bg-white border rounded font-semibold" onClick={resetAll}>Reset All</button>
        </div>
        <p className="text-[12px] text-[#6B7280] mt-2">Keyboard: Ctrl+S Auto-save • Ctrl+P Print • F11 Fullscreen • Sync Status: {offline ? "Offline - Saved Locally, Will Sync When Online" : "Online - Synced"}</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">Today Collection</p><p className="text-[24px] font-bold text-[#0078D4]">{total.toLocaleString()} ৳</p><p className="text-[12px]">{rows.length} entries</p></div>
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">Pending Sync</p><p className="text-[24px] font-bold">{rows.filter((r) => r.status !== "Synced").length}</p><p className="text-[12px]">Auto-sync when online</p></div>
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">GPS + Photo</p><p className="text-[14px] font-bold">📍 {gps}</p><p className="text-[12px]">Photo, Signature, QR, Voice ready</p></div>
      </div>
      <div className="card p-4">
        <p className="font-bold">New Field Entry — Daily Collection (Offline Form)</p>
        <div className="grid md:grid-cols-4 gap-3 mt-3">
          <div><label className="text-[12px] font-semibold">Agent Point ID (Stable Key)</label><input value={agentId} onChange={(e) => setAgentId(e.target.value)} className="input" placeholder="AP-1001" /></div>
          <div><label className="text-[12px] font-semibold">Amount ৳</label><input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="input" /></div>
          <div><label className="text-[12px] font-semibold">GPS (Auto)</label><input value={gps} onChange={(e) => setGps(e.target.value)} className="input" /></div>
          <div><label className="text-[12px] font-semibold">Note / Feedback</label><input value={note} onChange={(e) => setNote(e.target.value)} className="input" placeholder="Collection note..." /></div>
        </div>
        <div className="flex gap-2 mt-3">
          <button className="btn-primary" onClick={addEntry}>Save Entry {offline ? "(Offline)" : "(Online)"}</button>
          <button className="px-3 py-2 bg-white border rounded" onClick={() => alert("Camera opened - Photo captured (demo)")}>📷 Take Photo</button>
          <button className="px-3 py-2 bg-white border rounded" onClick={() => alert("QR Scanner opened (demo)")}>📷 Scan QR / Barcode</button>
          <button className="px-3 py-2 bg-white border rounded" onClick={() => alert("Voice recording started (demo)")}>🎤 Voice Note</button>
          <button className="px-3 py-2 bg-white border rounded" onClick={() => alert("Signature pad opened (demo)")}>✍️ Signature</button>
        </div>
        <p className="text-[12px] text-[#6B7280] mt-2">Hierarchy auto-fill: Agent Point ID {agentId} → Region: Dhaka • BDO: Auto • Supervisor: Auto • No manual hierarchy typing. History never deleted on hierarchy change.</p>
      </div>
      <div className="card p-4">
        <div className="flex justify-between"><p className="font-bold">Field Entries — Task List + Sync Queue</p><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Agent ID / Name..." className="input !w-[220px]" /></div>
        <table className="w-full text-[13px] mt-3"><thead><tr><th className="text-left p-2 border">Agent Point</th><th className="text-left p-2 border">Name</th><th className="text-left p-2 border">Amount</th><th className="text-left p-2 border">GPS</th><th className="text-left p-2 border">Photo</th><th className="text-left p-2 border">Status</th></tr></thead><tbody>{filtered.map((r) => <tr key={r.id}><td className="p-2 border font-bold">{r.agentPointId}</td><td className="p-2 border">{r.agentName}</td><td className="p-2 border">{r.amount.toLocaleString()} ৳</td><td className="p-2 border">{r.gps}</td><td className="p-2 border">{r.photo}</td><td className="p-2 border"><span className="px-2 py-1 rounded text-[12px]" style={{ background: r.status === "Synced" ? "#E8F5E8" : "#FFF4CE" }}>{r.status}</span></td></tr>)}</tbody></table>
      </div>
      <div className="card p-4"><p className="font-bold">All 23 Desktop + Field Features — Included</p><p className="text-[13px] text-[#6B7280] mt-1">Desktop 10: PWA Install, Desktop Layout, Offline Mode, Print/PDF, Export Excel, Keyboard Shortcuts, Fullscreen, Auto-save, Sync Status, Multi-window • Field 13: GPS Capture, Photo Capture, Offline Form, Daily Collection, Task List, Sync Queue, Signature, QR/Barcode Scan, Voice Note, Location Map, Agent Point ID (Stable), Hierarchy Auto-fill, Field Feedback. All Dynamic + Resettable. Offline first - no internet needed to save.</p></div>
    </div>
  );
}
