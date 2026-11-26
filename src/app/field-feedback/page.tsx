"use client";
export const dynamic = 'force-dynamic';
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

const DEMO_HEADERS = ["Agent Point ID","Agent Point Name","Zone","Field Officer","Email","PTP Amount","Collected Amount","Due Amount","Date"];
const DEMO_ROWS = [
  ["AP-101","Mirpur Point","Dhaka North","Rahim Uddin","rahim@demo.com","45000","42000","3000","2026-11-25"],
  ["AP-102","Uttara Point","Dhaka North","Karim Sheikh","karim@demo.com","52000","48000","4000","2026-11-25"],
  ["AP-103","Banani Point","Dhaka North","Nasrin Akter","nasrin@demo.com","38000","35000","3000","2026-11-25"],
  ["AP-104","Chattogram Point","Chattogram","Faruk Ahmed","faruk@demo.com","60000","55000","5000","2026-11-25"],
  ["AP-109","Rangpur Point","Rangpur","Arif Rahman","arif@demo.com","55000","30000","25000","2026-11-25"],
];
const DEMO_FEEDBACK_COLS = ["PTP Amount","Collected Amount","Due Amount","Remarks","Next Visit Date"];

export default function FieldFeedback() {
  const { lang } = useLang()
  const [reports, setReports] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [headers, setHeaders] = useState<string[]>(DEMO_HEADERS);
  const [rows, setRows] = useState<any[][]>(DEMO_ROWS);
  const [selectedRow, setSelectedRow] = useState<number>(-1);
  const [feedbackVals, setFeedbackVals] = useState<any>({});
  const [savedFeedback, setSavedFeedback] = useState<any[]>([]);
  const [editingIndex, setEditingIndex] = useState<number>(-1);
  const [editVals, setEditVals] = useState<any>({});
  // Login করা User + Role
  const [currentUser, setCurrentUser] = useState({ id: "guest", name: "Guest", role: "Field Officer" });

  // Admin কিনা?
  const isAdmin = ["Company Admin","Admin","Super Admin"].includes(currentUser.role) || currentUser.role.toLowerCase().includes("admin");

  useEffect(() => {
    let myId = "guest";
    let myName = "Guest";
    let myRole = "Field Officer";
    try {
      const u = JSON.parse(localStorage.getItem("biray_user") || "null");
      if (u) {
        myId = u.email || u.id || u.name || u.username || "guest";
        myName = u.name || u.username || u.email || "Guest";
        myRole = u.role || "Field Officer";
      }
    } catch {}
    if (myId === "guest") {
      let savedId = localStorage.getItem("biray_my_id");
      if (!savedId) {
        savedId = "user-" + Math.random().toString(36).slice(2, 8);
        localStorage.setItem("biray_my_id", savedId);
      }
      myId = savedId;
      myName = localStorage.getItem("biray_my_name") || "Field Officer";
    }
    setCurrentUser({ id: myId, name: myName, role: myRole });

    let list: any[] = [];
    try { list = JSON.parse(localStorage.getItem("biray_reports") || "[]"); } catch { list = []; }
    list = list.filter((r: any) => r.name && r.name !== "?" && r.name.trim() !== "");
    if (list.length === 0) {
      const demoReport = { name: "Daily Collection", columns: DEMO_HEADERS, headers: DEMO_HEADERS, rows: DEMO_ROWS, primaryKey: "Agent Point ID", feedbackCols: DEMO_FEEDBACK_COLS, createdAt: new Date().toLocaleString("en-GB") };
      list = [demoReport];
      localStorage.setItem("biray_reports", JSON.stringify(list));
    }
    setReports(list);
    const first = list[0];
    setSelected(first);
    setHeaders(first.columns || DEMO_HEADERS);
    setRows(DEMO_ROWS);
    const f = localStorage.getItem("biray_feedbacks");
    if (f) { try { setSavedFeedback(JSON.parse(f)); } catch {} }
  }, []);

  const selectReport = (rep: any) => {
    setSelected(rep);
    setSelectedRow(-1);
    setFeedbackVals({});
    setEditingIndex(-1);
    setHeaders(rep.columns || DEMO_HEADERS);
    setRows(DEMO_ROWS);
  };

  const saveFeedback = () => {
    if (!selected) return alert(lang === 'EN' ? "Select a report first" : "আগে রিপোর্ট সিলেক্ট করো");
    if (selectedRow < 0) return alert(lang === 'EN' ? "Select a Row from Table first" : "আগে Table থেকে একটা Row সিলেক্ট করো");
    const cols = selected.feedbackCols || DEMO_FEEDBACK_COLS;
    for (const c of cols) {
      if (!String(feedbackVals[c] || "").trim()) return alert(lang === 'EN' ? `Empty: ${c}` : `খালি আছে: ${c}`);
    }
    const pkCol = selected.primaryKey || "Agent Point ID";
    const pkIndex = headers.indexOf(pkCol);
    const pkValue = pkIndex >= 0 ? rows[selectedRow][pkIndex] : `Row ${selectedRow + 1}`;
    const entry = { report: selected.name, primaryKey: pkCol, primaryValue: pkValue, ownerId: currentUser.id, ownerName: currentUser.name, ownerRole: currentUser.role, values: feedbackVals, time: new Date().toLocaleString("en-GB") };
    const next = [entry, ...savedFeedback];
    setSavedFeedback(next);
    localStorage.setItem("biray_feedbacks", JSON.stringify(next));
    setFeedbackVals({});
    alert(lang === 'EN' ? `Feedback Saved! (${pkCol}: ${pkValue})` : `Feedback Save হয়ে গেছে! (${pkCol}: ${pkValue})`);
  };

  // শুধু Owner + Admin পারবে কিনা চেক
  const canEditDelete = (f: any) => {
    if (!f.ownerId) return true; // পুরনো Feedback
    if (f.ownerId === currentUser.id) return true; // নিজেরটা
    if (isAdmin) return true; // Admin এরটা
    return false;
  };

  const isMine = (f: any) => !f.ownerId || f.ownerId === currentUser.id;

  const startEditFeedback = (index: number) => {
    if (!canEditDelete(savedFeedback[index])) return alert(lang === 'EN' ? "This Feedback is not yours, you cannot Edit." : "এই Feedback তোমার না, তুমি Edit করতে পারবা না।");
    setEditingIndex(index);
    setEditVals({ ...(savedFeedback[index].values || {}) });
  };

  const saveEditFeedback = (index: number) => {
    if (!canEditDelete(savedFeedback[index])) return alert(lang === 'EN' ? "This Feedback is not yours, you cannot Edit." : "এই Feedback তোমার না, তুমি Edit করতে পারবা না।");
    const next = [...savedFeedback];
    next[index] = { ...next[index], values: editVals, time: new Date().toLocaleString("en-GB") + " (Edited)" };
    setSavedFeedback(next);
    localStorage.setItem("biray_feedbacks", JSON.stringify(next));
    setEditingIndex(-1);
    alert(lang === 'EN' ? "Feedback Edit Saved!" : "Feedback Edit Save হয়ে গেছে!");
  };

  const deleteFeedback = (index: number) => {
    if (!canEditDelete(savedFeedback[index])) return alert(lang === 'EN' ? "This Feedback is not yours, you cannot Delete." : "এই Feedback তোমার না, তুমি Delete করতে পারবা না।");
    if (!confirm(lang === 'EN' ? "Delete this Feedback?" : "এই Feedback টা Delete করবা?")) return;
    const next = savedFeedback.filter((_, i) => i !== index);
    setSavedFeedback(next);
    localStorage.setItem("biray_feedbacks", JSON.stringify(next));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Field Feedback</h1>
          <Link href="/reports" className="text-sm border px-3 py-1.5 rounded-full">← Reports</Link>
        </div>
        <p className="text-sm text-gray-500 mt-1">{lang === 'EN' ? 'You:' : 'তুমি:'} <b>{currentUser.name} ({currentUser.role})</b> {isAdmin ? (lang === 'EN' ? "• You are Admin, you can Edit/Delete everyone's Feedback" : "• তুমি Admin, সবার Feedback Edit/Delete করতে পারবা") : (lang === 'EN' ? "• You can only Edit/Delete your Feedback" : "• শুধু তোমার দেওয়া Feedback Edit/Delete করতে পারবা")}</p>

        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <p className="font-semibold text-sm">{lang === 'EN' ? '1. Select Report' : '1. Report সিলেক্ট করো'}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {reports.map((rep: any) => (
              <button key={rep.name} onClick={() => selectReport(rep)} className={`text-xs px-3 py-1.5 rounded-full border ${selected?.name === rep.name ? "bg-black text-white" : ""}`}>{rep.name}</button>
            ))}
          </div>
          {selected && <p className="text-xs text-gray-600 mt-2">{lang === 'EN' ? 'Selected:' : 'Selected:'} <b>{selected.name}</b> • {lang === 'EN' ? 'Primary:' : 'Primary:'} <b>{selected.primaryKey}</b> • {lang === 'EN' ? 'Feedback:' : 'Feedback:'} <b>{(selected.feedbackCols || DEMO_FEEDBACK_COLS).join(", ")}</b></p>}
        </div>

        <div className="bg-white rounded-2xl shadow p-4 mt-4 overflow-x-auto">
          <p className="font-semibold text-sm">{lang === 'EN' ? `2. Select Row from Table — Click (${rows.length} Rows)` : `2. Table থেকে Row সিলেক্ট করো — ক্লিক করো (${rows.length} টা Row)`}</p>
          <table className="w-full text-xs border mt-2 whitespace-nowrap">
            <thead><tr className="bg-gray-100">{headers.map((h) => <th key={h} className="border px-2 py-1 text-left">{h}{h === selected?.primaryKey ? " ⭐" : ""}</th>)}</tr></thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} onClick={() => setSelectedRow(ri)} className={`cursor-pointer ${selectedRow === ri ? "bg-yellow-100" : "hover:bg-gray-50"}`}>
                  {row.map((cell: any, ci: number) => <td key={ci} className="border px-2 py-1">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <p className="font-semibold text-sm">{lang === 'EN' ? `3. Give Feedback ${selectedRow >= 0 ? `— Row ${selectedRow + 1}` : ""}` : `3. Feedback দাও ${selectedRow >= 0 ? `— Row ${selectedRow + 1}` : ""}`}</p>
          {(selected?.feedbackCols || DEMO_FEEDBACK_COLS).map((col: string) => (
            <div key={col} className="mt-2">
              <label className="text-xs font-semibold">{col}</label>
              <input value={feedbackVals[col] || ""} onChange={(e) => setFeedbackVals({ ...feedbackVals, [col]: e.target.value })} placeholder={lang === 'EN' ? `${col} Write...` : `${col} লিখো...`} className="w-full border rounded-xl px-3 py-2 mt-1 text-sm" />
            </div>
          ))}
          <button onClick={saveFeedback} className="w-full mt-3 bg-black text-white py-3 rounded-xl font-semibold text-sm">{lang === 'EN' ? 'Save Feedback' : 'Feedback Save করো'}</button>
        </div>

        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <p className="font-semibold text-sm">{lang === 'EN' ? `Previous Feedback (${savedFeedback.length})` : `আগের Feedback (${savedFeedback.length})`}</p>
          {savedFeedback.length === 0 && <p className="text-sm text-gray-400 mt-2">{lang === 'EN' ? 'No Feedback yet' : 'এখনো কোনো Feedback নাই'}</p>}
          {savedFeedback.map((f: any, i: number) => {
            const mine = isMine(f);
            const can = canEditDelete(f);
            return (
              <div key={i} className="border rounded-xl p-3 mt-2">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="text-xs font-semibold">{f.report} • {f.primaryKey}: {f.primaryValue}</p>
                    <p className="text- text-gray-500">{lang === 'EN' ? 'Given by:' : 'দিয়েছে:'} <b>{f.ownerName || "Unknown"}</b> {mine ? (lang === 'EN' ? "• ✅ Your Feedback" : "• ✅ তোমার Feedback") : isAdmin ? (lang === 'EN' ? "• 👑 As Admin you can Edit" : "• 👑 Admin হিসেবে তুমি Edit করতে পারবা") : (lang === 'EN' ? "• 🔒 Other person's Feedback" : "• 🔒 অন্য জনের Feedback")}</p>
                  </div>
                  {can && editingIndex !== i && (
                    <div className="flex gap-1 shrink-0">
                      <button onClick={() => startEditFeedback(i)} className="text-xs border px-2.5 py-1 rounded-full">✏ Edit</button>
                      <button onClick={() => deleteFeedback(i)} className="text-xs border border-red-200 text-red-600 px-2.5 py-1 rounded-full">🗑 Delete</button>
                    </div>
                  )}
                  {!can && <span className="text- bg-gray-100 px-2 py-1 rounded-full shrink-0">{lang === 'EN' ? 'View only' : 'শুধু দেখতে পারবা'}</span>}
                </div>
                {editingIndex === i ? (
                  <div className="mt-2">
                    {Object.keys(editVals).map((col) => (
                      <div key={col} className="mt-2">
                        <label className="text-xs font-semibold">{col}</label>
                        <input value={editVals[col] || ""} onChange={(e) => setEditVals({ ...editVals, [col]: e.target.value })} className="w-full border rounded-xl px-3 py-2 mt-1 text-sm" />
                      </div>
                    ))}
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => saveEditFeedback(i)} className="text-xs bg-black text-white px-4 py-1.5 rounded-full">Save Edit</button>
                      <button onClick={() => setEditingIndex(-1)} className="text-xs border px-4 py-1.5 rounded-full">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-1">
                    {f.values && Object.entries(f.values).map(([k, v]: any) => <p key={k} className="text-sm">{k}: <b>{v}</b></p>)}
                    <p className="text- text-gray-400 mt-1">{f.time}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}