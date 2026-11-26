"use client";
export const dynamic = 'force-dynamic';
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

export default function ReportsPage() {
  const { lang } = useLang()
  const [reports, setReports] = useState<any[]>([]);
  const [perms, setPerms] = useState<any>({});
  const [role, setRole] = useState("Company Admin");
  const [editing, setEditing] = useState<number>(-1);
  const [renaming, setRenaming] = useState<number>(-1);
  const [newName, setNewName] = useState("");
  const [editName, setEditName] = useState("");
  const [editPK, setEditPK] = useState("");
  const [editFeedback, setEditFeedback] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("biray_reports");
    if (saved) setReports(JSON.parse(saved));
    const p = localStorage.getItem("biray_permissions");
    if (p) setPerms(JSON.parse(p));
    const u = localStorage.getItem("biray_user");
    if (u) setRole(JSON.parse(u).role);
  }, []);

  const saveAll = (next: any[]) => {
    setReports(next);
    localStorage.setItem("biray_reports", JSON.stringify(next));
  };

  const handleDelete = (index: number) => {
    const name = reports[index].name;
    if (!confirm(lang === 'EN' ? `Do you really want to Delete report "${name}"?` : `"${name}" রিপোর্টটা কি সত্যিই Delete করবা?`)) return;
    const next = reports.filter((_, i) => i !== index);
    saveAll(next);
    const newPerms = { ...perms };
    delete newPerms[name];
    setPerms(newPerms);
    localStorage.setItem("biray_permissions", JSON.stringify(newPerms));
    alert(lang === 'EN' ? "Report Deleted!" : "Report Delete হয়ে গেছে!");
  };

  const startRename = (index: number) => {
    setRenaming(index);
    setNewName(reports[index].name);
    setEditing(-1);
  };

  const saveRename = (index: number) => {
    if (!newName.trim()) return alert(lang === 'EN' ? "Enter new name" : "নতুন নাম দাও");
    const oldName = reports[index].name;
    const next = [...reports];
    next[index] = { ...next[index], name: newName.trim() };
    saveAll(next);
    if (perms[oldName]) {
      const newPerms = { ...perms };
      newPerms[newName.trim()] = newPerms[oldName];
      delete newPerms[oldName];
      setPerms(newPerms);
      localStorage.setItem("biray_permissions", JSON.stringify(newPerms));
    }
    setRenaming(-1);
    alert(lang === 'EN' ? "Renamed!" : "Rename হয়ে গেছে!");
  };

  const startEdit = (index: number) => {
    const r = reports[index];
    setEditing(index);
    setRenaming(-1);
    setEditName(r.name);
    setEditPK(r.primaryKey || "");
    setEditFeedback(r.feedbackCols || [""]);
  };

  const saveEdit = (index: number) => {
    if (!editName.trim()) return alert(lang === 'EN' ? "Enter Report Name" : "Report Name দাও");
    if (!editPK) return alert(lang === 'EN' ? "Select Primary Key" : "Primary Key সিলেক্ট করো");
    const oldName = reports[index].name;
    const next = [...reports];
    next[index] = {
      ...next[index],
      name: editName.trim(),
      primaryKey: editPK,
      feedbackCols: editFeedback.filter(Boolean),
    };
    saveAll(next);
    if (oldName !== editName.trim() && perms[oldName]) {
      const newPerms = { ...perms };
      newPerms[editName.trim()] = newPerms[oldName];
      delete newPerms[oldName];
      setPerms(newPerms);
      localStorage.setItem("biray_permissions", JSON.stringify(newPerms));
    }
    setEditing(-1);
    alert(lang === 'EN' ? "Edit Saved!" : "Edit Save হয়ে গেছে!");
  };

  const visibleReports = reports.filter((r) => {
    if (role === "Company Admin") return true;
    const allowed = perms[r.name];
    if (!allowed || allowed.length === 0) return true;
    return allowed.includes(role);
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Reports</h1>
          <div className="flex gap-2">
            <Link href="/reports/designer" className="text-sm bg-black text-white px-3 py-1.5 rounded-full">+ Designer</Link>
            <Link href="/permissions" className="text-sm border px-3 py-1.5 rounded-full">Permissions</Link>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-1">{lang === 'EN' ? <>You: <b>{role}</b> — Admin can Rename / Edit / Delete.</> : <>তুমি: <b>{role}</b> — Admin Rename / Edit / Delete করতে পারবে।</>}</p>

        {reports.length === 0 && (
          <div className="bg-white rounded-2xl shadow p-5 mt-4 text-center">
            <p className="font-semibold">{lang === 'EN' ? 'No reports yet' : 'এখনো কোনো রিপোর্ট নাই'}</p>
            <Link href="/reports/designer" className="inline-block mt-3 bg-black text-white px-4 py-2 rounded-full text-sm">{lang === 'EN' ? 'Create Report →' : 'Report বানাও →'}</Link>
          </div>
        )}

        {visibleReports.map((r: any) => {
          const realIndex = reports.findIndex((x) => x.name === r.name && x.createdAt === r.createdAt);
          const isEditing = editing === realIndex;
          const isRenaming = renaming === realIndex;
          return (
            <div key={realIndex} className="bg-white rounded-2xl shadow p-4 mt-3">
              {isRenaming && (
                <div className="flex gap-2">
                  <input value={newName} onChange={(e) => setNewName(e.target.value)} className="border rounded-lg px-2 py-1 text-sm flex-1" />
                  <button onClick={() => saveRename(realIndex)} className="text-xs bg-black text-white px-3 py-1 rounded-full">Save</button>
                  <button onClick={() => setRenaming(-1)} className="text-xs border px-3 py-1 rounded-full">Cancel</button>
                </div>
              )}

              {isEditing && (
                <div>
                  <p className="font-semibold text-sm">📝 Edit Report Design</p>
                  <label className="block text-xs font-semibold mt-3">Report Name</label>
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full border rounded-lg px-2 py-1.5 text-sm mt-1" />
                  <label className="block text-xs font-semibold mt-3">Primary Key</label>
                  <select value={editPK} onChange={(e) => setEditPK(e.target.value)} className="w-full border rounded-lg px-2 py-1.5 text-sm mt-1">
                    <option value="">-- Select --</option>
                    {r.columns?.map((c: string) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <label className="block text-xs font-semibold mt-3">{lang === 'EN' ? 'Feedback Columns (1-20)' : 'Feedback Columns (১-২০টা)'}</label>
                  {editFeedback.map((val, i) => (
                    <div key={i} className="flex gap-2 mt-1">
                      <input value={val} onChange={(e) => { const copy = [...editFeedback]; copy[i] = e.target.value; setEditFeedback(copy); }} className="flex-1 border rounded-lg px-2 py-1.5 text-sm" placeholder={`Feedback ${i + 1}`} />
                      <button onClick={() => setEditFeedback(editFeedback.filter((_, j) => j !== i))} className="text-xs border px-2 rounded-full">✕</button>
                    </div>
                  ))}
                  <button onClick={() => { if (editFeedback.length < 20) setEditFeedback([...editFeedback, ""]); }} className="text-xs border px-3 py-1 rounded-full mt-2">+ Add Feedback Column</button>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => saveEdit(realIndex)} className="text-sm bg-black text-white px-4 py-1.5 rounded-full">Save Edit</button>
                    <button onClick={() => setEditing(-1)} className="text-sm border px-4 py-1.5 rounded-full">Cancel</button>
                  </div>
                </div>
              )}

              {!isEditing && !isRenaming && (
                <div className="flex justify-between items-start gap-2">
                  <div className="flex-1">
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-xs text-gray-500 mt-1">Primary: {r.primaryKey}</p>
                    <p className="text-xs text-gray-500">Columns: {r.columns?.join(", ") || "—"}</p>
                    <p className="text-xs text-gray-500">Feedback: {r.feedbackCols?.join(", ") || "—"}</p>
                    <p className="text- text-gray-400 mt-1">{r.createdAt}</p>
                  </div>
                  {role === "Company Admin" && (
                    <div className="flex flex-col gap-1 shrink-0">
                      <button onClick={() => startRename(realIndex)} className="text-xs border px-2.5 py-1 rounded-full">✏ Rename</button>
                      <button onClick={() => startEdit(realIndex)} className="text-xs border px-2.5 py-1 rounded-full">📝 Edit</button>
                      <button onClick={() => handleDelete(realIndex)} className="text-xs border border-red-200 text-red-600 px-2.5 py-1 rounded-full">🗑 Delete</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}