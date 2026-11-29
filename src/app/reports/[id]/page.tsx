"use client";
export const dynamic = 'force-dynamic';
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
export default function ReportsPage() {
  const { lang } = useLang();
  const T = lang === 'EN' ? { you: "You:", can: "— Admin can Rename / Edit / Delete.", no: "No reports yet", create: "Create Report →", fb: "Feedback Columns (1-20)", delQ: (n: string) => `Do you really want to Delete report "${n}"?`, deleted: "Report Deleted!", newName: "Enter new name", renamed: "Renamed!", enterName: "Enter Report Name", selPK: "Select Primary Key", saved: "Edit Saved!" } : { you: "তুমি:", can: "— Admin Rename / Edit / Delete করতে পারবে।", no: "এখনো কোনো রিপোর্ট নাই", create: "Report বানাও →", fb: "Feedback Columns (১-২০টা)", delQ: (n: string) => `"${n}" রিপোর্টটা কি সত্যিই Delete করবা?`, deleted: "Report Delete হয়ে গেছে!", newName: "নতুন নাম দাও", renamed: "Rename হয়ে গেছে!", enterName: "Report Name দাও", selPK: "Primary Key সিলেক্ট করো", saved: "Edit Save হয়ে গেছে!" };
  const [reports, setReports] = useState<any[]>([]);
  const [perms, setPerms] = useState<any>({});
  const [role, setRole] = useState("Company Admin");
  const [editing, setEditing] = useState(-1);
  const [renaming, setRenaming] = useState(-1);
  const [newName, setNewName] = useState("");
  const [editName, setEditName] = useState("");
  const [editPK, setEditPK] = useState("");
  const [editFeedback, setEditFeedback] = useState<string[]>([]);
  useEffect(() => {
    const s = localStorage.getItem("biray_reports"); if (s) setReports(JSON.parse(s));
    const p = localStorage.getItem("biray_permissions"); if (p) setPerms(JSON.parse(p));
    const u = localStorage.getItem("biray_user"); if (u) setRole(JSON.parse(u).role);
  }, []);
  const saveAll = (n: any[]) => { setReports(n); localStorage.setItem("biray_reports", JSON.stringify(n)); };
  const savePerms = (n: any) => { setPerms(n); localStorage.setItem("biray_permissions", JSON.stringify(n)); };
  const handleDelete = (i: number) => {
    const name = reports[i].name;
    if (!confirm(T.delQ(name))) return;
    saveAll(reports.filter((_, x) => x !== i));
    const np = { ...perms }; delete np[name]; savePerms(np);
    alert(T.deleted);
  };
  const startRename = (i: number) => { setRenaming(i); setNewName(reports[i].name); setEditing(-1); };
  const saveRename = (i: number) => {
    if (!newName.trim()) return alert(T.newName);
    const old = reports[i].name; const next = [...reports]; next[i] = { ...next[i], name: newName.trim() }; saveAll(next);
    if (perms[old]) { const np = { ...perms }; np[newName.trim()] = np[old]; delete np[old]; savePerms(np); }
    setRenaming(-1); alert(T.renamed);
  };
  const startEdit = (i: number) => { const r = reports[i]; setEditing(i); setRenaming(-1); setEditName(r.name); setEditPK(r.primaryKey || ""); setEditFeedback(r.feedbackCols || [""]); };
  const saveEdit = (i: number) => {
    if (!editName.trim()) return alert(T.enterName);
    if (!editPK) return alert(T.selPK);
    const old = reports[i].name; const next = [...reports];
    next[i] = { ...next[i], name: editName.trim(), primaryKey: editPK, feedbackCols: editFeedback.filter(Boolean) };
    saveAll(next);
    if (old !== editName.trim() && perms[old]) { const np = { ...perms }; np[editName.trim()] = np[old]; delete np[old]; savePerms(np); }
    setEditing(-1); alert(T.saved);
  };
  const visible = reports.filter((r) => { if (role === "Company Admin") return true; const a = perms[r.name]; if (!a || a.length === 0) return true; return a.includes(role); });
  return (
    <div className="min-h-screen bg-gray-50 p-4"><div className="max-w-3xl mx-auto">
      <div className="flex justify-between items-center"><h1 className="text-xl font-bold">Reports</h1><div className="flex gap-2"><Link href="/reports/designer" className="text-sm bg-black text-white px-3 py-1.5 rounded-full">+ Designer</Link><Link href="/permissions" className="text-sm border px-3 py-1.5 rounded-full">Permissions</Link></div></div>
      <p className="text-sm text-gray-500 mt-1">{T.you} <b>{role}</b> {T.can}</p>
      {reports.length === 0 && (<div className="bg-white rounded-2xl shadow p-5 mt-4 text-center"><p className="font-semibold">{T.no}</p><Link href="/reports/designer" className="inline-block mt-3 bg-black text-white px-4 py-2 rounded-full text-sm">{T.create}</Link></div>)}
      {visible.map((r: any) => {
        const ri = reports.findIndex((x) => x.name === r.name && x.createdAt === r.createdAt);
        const isE = editing === ri; const isR = renaming === ri;
        return (<div key={ri} className="bg-white rounded-2xl shadow p-4 mt-3">
          {isR && (<div className="flex gap-2"><input value={newName} onChange={(e) => setNewName(e.target.value)} className="border rounded-lg px-2 py-1 text-sm flex-1" /><button onClick={() => saveRename(ri)} className="text-xs bg-black text-white px-3 py-1 rounded-full">Save</button><button onClick={() => setRenaming(-1)} className="text-xs border px-3 py-1 rounded-full">Cancel</button></div>)}
          {isE && (<div><p className="font-semibold text-sm">📝 Edit Report Design</p><label className="block text-xs font-semibold mt-3">Report Name</label><input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full border rounded-lg px-2 py-1.5 text-sm mt-1" /><label className="block text-xs font-semibold mt-3">Primary Key</label><select value={editPK} onChange={(e) => setEditPK(e.target.value)} className="w-full border rounded-lg px-2 py-1.5 text-sm mt-1"><option value="">-- Select --</option>{r.columns?.map((c: string) => <option key={c} value={c}>{c}</option>)}</select><label className="block text-xs font-semibold mt-3">{T.fb}</label>{editFeedback.map((val, i) => (<div key={i} className="flex gap-2 mt-1"><input value={val} onChange={(e) => { const c = [...editFeedback]; c[i] = e.target.value; setEditFeedback(c); }} className="flex-1 border rounded-lg px-2 py-1.5 text-sm" placeholder={`Feedback ${i + 1}`} /><button onClick={() => setEditFeedback(editFeedback.filter((_, j) => j !== i))} className="text-xs border px-2 rounded-full">✕</button></div>))}<button onClick={() => { if (editFeedback.length < 20) setEditFeedback([...editFeedback, ""]); }} className="text-xs border px-3 py-1 rounded-full mt-2">+ Add Feedback Column</button><div className="flex gap-2 mt-3"><button onClick={() => saveEdit(ri)} className="text-sm bg-black text-white px-4 py-1.5 rounded-full">Save Edit</button><button onClick={() => setEditing(-1)} className="text-sm border px-4 py-1.5 rounded-full">Cancel</button></div></div>)}
          {!isE && !isR && (<div className="flex justify-between items-start gap-2"><div className="flex-1"><p className="font-semibold">{r.name}</p><p className="text-xs text-gray-500 mt-1">Primary: {r.primaryKey}</p><p className="text-xs text-gray-500">Columns: {r.columns?.join(", ") || "—"}</p><p className="text-xs text-gray-500">Feedback: {r.feedbackCols?.join(", ") || "—"}</p><p className="text-gray-400 mt-1">{r.createdAt}</p></div>{role === "Company Admin" && (<div className="flex flex-col gap-1 shrink-0"><button onClick={() => startRename(ri)} className="text-xs border px-2.5 py-1 rounded-full">✏ Rename</button><button onClick={() => startEdit(ri)} className="text-xs border px-2.5 py-1 rounded-full">📝 Edit</button><button onClick={() => handleDelete(ri)} className="text-xs border border-red-200 text-red-600 px-2.5 py-1 rounded-full">🗑 Delete</button></div>)}</div>)}
        </div>);
      })}
    </div></div>
  );
}