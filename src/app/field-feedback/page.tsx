"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

export default function FieldFeedback() {
  const { lang } = useLang()
  const [reports, setReports] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [selectedName, setSelectedName] = useState("");
  const [selectedPK, setSelectedPK] = useState("");
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const r = localStorage.getItem("biray_reports");
    if (r) {
      const list = JSON.parse(r);
      setReports(list);
      if (list.length > 0) setSelectedName(list[0].name);
    }
    const u = localStorage.getItem("biray_user");
    if (u) setUser(JSON.parse(u));
    const f = localStorage.getItem("biray_field_feedback");
    if (f) setFeedbacks(JSON.parse(f));
  }, []);

  const report = reports.find((x) => x.name === selectedName);
  const cols: string[] = report?.columns || report?.headers || [];
  const pk = report?.primaryKey || cols[0] || "";
  const feedbackCols: string[] = report?.feedbackCols || [];
  const rows: any[][] = report?.rows || [];

  const getRowObj = (row: any[]) => {
    const obj: any = {};
    cols.forEach((c, i) => { obj[c] = row[i] ?? "" });
    return obj;
  };

  const saveFeedback = () => {
    if (!report) return;
    if (!selectedPK) return alert(lang === 'EN' ? "Select a Row first" : "আগে একটা Row সিলেক্ট করো");
    const data: any = {};
    feedbackCols.forEach((c) => { data[c] = inputs[c] || "" });
    if (editingId) {
      const next = feedbacks.map((f) => f.id === editingId ? { ...f, data, updatedAt: new Date().toLocaleString("en-GB") } : f);
      setFeedbacks(next);
      localStorage.setItem("biray_field_feedback", JSON.stringify(next));
      setEditingId(null);
      alert(lang === 'EN' ? "Feedback Updated!" : "Feedback Update হয়ে গেছে!");
    } else {
      const item = {
        id: Date.now().toString(),
        reportName: selectedName,
        pkValue: selectedPK,
        data,
        createdBy: user?.email || user?.role || "Field Officer",
        role: user?.role || "Field Officer",
        createdAt: new Date().toLocaleString("en-GB"),
      };
      const next = [item, ...feedbacks];
      setFeedbacks(next);
      localStorage.setItem("biray_field_feedback", JSON.stringify(next));
      alert(lang === 'EN' ? "Feedback Saved!" : "Feedback Save হয়ে গেছে!");
    }
    setInputs({});
  };

  const startEdit = (f: any) => {
    setEditingId(f.id);
    setSelectedName(f.reportName);
    setSelectedPK(f.pkValue);
    setInputs(f.data || {});
  };

  const deleteFeedback = (id: string) => {
    if (!confirm(lang === 'EN' ? "Delete this Feedback?" : "এই Feedback টা Delete করবা?")) return;
    const next = feedbacks.filter((f) => f.id !== id);
    setFeedbacks(next);
    localStorage.setItem("biray_field_feedback", JSON.stringify(next));
  };

  const canEdit = (f: any) => {
    if (!user) return false;
    if (user.role === "Company Admin") return true;
    return f.createdBy === (user.email || user.role);
  };

  const myFeedbacks = feedbacks.filter((f) => f.reportName === selectedName);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Field Feedback</h1>
          <Link href="/reports" className="text-sm border px-3 py-1.5 rounded-full">← Reports</Link>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {lang === 'EN' ? <>You: <b>{user?.role || "Field Officer"} ({user?.role || "Field Officer"})</b> • You can Edit/Delete only your Feedback</> : <>তুমি: <b>{user?.role || "Field Officer"} ({user?.role || "Field Officer"})</b> • শুধু তোমার দেওয়া Feedback Edit/Delete করতে পারবা</>}
        </p>

        {/* 1. Report Select */}
        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <p className="font-bold">{lang === 'EN' ? '1. Select Report' : '1. Report সিলেক্ট করো'}</p>
          <select value={selectedName} onChange={(e) => { setSelectedName(e.target.value); setSelectedPK(""); setInputs({}); }} className="w-full border rounded-xl px-3 py-2 mt-2 font-bold">
            {reports.map((r: any) => <option key={r.name} value={r.name}>{r.name}</option>)}
          </select>
          {report && <p className="text-xs text-gray-500 mt-2">Selected: {report.name} • Primary: {pk} • Feedback: {feedbackCols.join(", ") || "—"}</p>}
          {reports.length === 0 && <p className="text-sm text-gray-500 mt-2">{lang === 'EN' ? 'No Reports yet — Create from Designer' : 'এখনো কোনো Report নাই — Designer থেকে বানাও'}</p>}
        </div>

        {/* 2. Table */}
        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <p className="font-bold">{lang === 'EN' ? `2. Select Row from Table — Click (${rows.length} Rows)` : `2. Table থেকে Row সিলেক্ট করো — ক্লিক করো (${rows.length} টা Row)`}</p>
          <div className="overflow-auto mt-3 border rounded-xl">
            <table className="w-full text-sm min-w-">
              <thead className="bg-[#0F2A4D] text-white"><tr>
                {cols.map((c) => <th key={c} className="text-left p-2 whitespace-nowrap">{c}{c === pk ? " ⭐" : ""}</th>)}
              </tr></thead>
              <tbody>
                {rows.map((row, i) => {
                  const obj = getRowObj(row);
                  const pkVal = String(obj[pk] ?? "");
                  const isSel = pkVal === selectedPK;
                  return (
                    <tr key={i} onClick={() => setSelectedPK(pkVal)} className={`border-b cursor-pointer ${isSel ? "bg-green-100 font-bold" : "hover:bg-gray-50"}`}>
                      {cols.map((c) => <td key={c} className="p-2 whitespace-nowrap">{String(obj[c] ?? "")}</td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {rows.length === 0 && <p className="text-center text-gray-400 py-4">{lang === 'EN' ? 'No Rows in this Report' : 'এই Report এ কোনো Row নাই'}</p>}
          {selectedPK && <p className="text-sm font-bold text-green-700 mt-2">✅ Selected: {selectedPK}</p>}
        </div>

        {/* 3. Feedback */}
        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <p className="font-bold">{lang === 'EN' ? '3. Give Feedback' : '3. Feedback দাও'}</p>
          {feedbackCols.map((c) => (
            <div key={c} className="mt-2">
              <label className="text-sm font-semibold">{c}</label>
              <input value={inputs[c] || ""} onChange={(e) => setInputs({ ...inputs, [c]: e.target.value })} placeholder={c} className="w-full border rounded-xl px-3 py-2 mt-1 text-sm" />
            </div>
          ))}
          <button onClick={saveFeedback} className="mt-3 bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold">{editingId ? (lang === 'EN' ? 'Update Feedback' : 'Feedback Update করো') : (lang === 'EN' ? 'Save Feedback' : 'Feedback Save করো')}</button>
          {editingId && <button onClick={() => { setEditingId(null); setInputs({}); }} className="ml-2 text-sm border px-4 py-2.5 rounded-full">Cancel</button>}
        </div>

        {/* Saved Feedbacks */}
        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <p className="font-bold">{lang === 'EN' ? `Saved Feedbacks (${myFeedbacks.length})` : `Saved Feedbacks (${myFeedbacks.length})`}</p>
          {myFeedbacks.length === 0 && <p className="text-sm text-gray-400 mt-2">{lang === 'EN' ? 'No Feedback yet' : 'এখনো কোনো Feedback নাই'}</p>}
          {myFeedbacks.map((f) => (
            <div key={f.id} className="border rounded-xl p-3 mt-2">
              <p className="text-xs text-gray-500">{f.pkValue} • {f.createdBy} • {f.createdAt}</p>
              {Object.entries(f.data || {}).map(([k, v]: any) => <p key={k} className="text-sm mt-1"><b>{k}:</b> {String(v)}</p>)}
              {canEdit(f) && (
                <div className="flex gap-2 mt-2">
                  <button onClick={() => startEdit(f)} className="text-xs border px-3 py-1 rounded-full">✏ Edit</button>
                  <button onClick={() => deleteFeedback(f.id)} className="text-xs border border-red-200 text-red-600 px-3 py-1 rounded-full">🗑 Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}