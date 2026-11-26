"use client";
export const dynamic = 'force-dynamic';
import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

export default function Designer() {
  const { lang } = useLang()
  const [reportName, setReportName] = useState("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<any[][]>([]);
  const [primaryKey, setPrimaryKey] = useState("");
  const [feedbackCols, setFeedbackCols] = useState<string[]>([""]);

  const handleExcel = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const lines = text.split("\n").map((l) => l.replace("\r", "")).filter((l) => l.trim() !== "");
      if (lines.length === 0) return;
      const h = lines[0].split(",").map((c) => c.trim());
      const data = lines.slice(1).map((line) => line.split(",").map((c) => c.trim()));
      setHeaders(h);
      setRows(data);
      alert(lang === 'EN' ? `${data.length} Rows found!` : `${data.length} টা Row পাওয়া গেছে!`);
    };
    reader.readAsText(file);
  };

  const saveReport = () => {
    if (!reportName.trim()) return alert(lang === 'EN' ? "Enter Report Name" : "Report Name দাও");
    if (headers.length === 0) return alert(lang === 'EN' ? "Upload Excel" : "Excel Upload করো");
    if (!primaryKey) return alert(lang === 'EN' ? "Select Primary Key" : "Primary Key সিলেক্ট করো");
    const old = JSON.parse(localStorage.getItem("biray_reports") || "[]");
    const newReport = {
      name: reportName.trim(),
      columns: headers,
      headers: headers,
      rows: rows,
      primaryKey,
      feedbackCols: feedbackCols.filter(Boolean),
      createdAt: new Date().toLocaleString("en-GB"),
    };
    localStorage.setItem("biray_reports", JSON.stringify([newReport, ...old]));
    alert(lang === 'EN' ? "Report Saved! Now check in Field Feedback." : "Report Save হয়ে গেছে! এখন Field Feedback এ গিয়ে দেখো।");
    setReportName(""); setHeaders([]); setRows([]); setPrimaryKey(""); setFeedbackCols([""]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Report Designer</h1>
          <Link href="/reports" className="text-sm border px-3 py-1.5 rounded-full">← Reports</Link>
        </div>
        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <label className="text-sm font-semibold">Report Name</label>
          <input value={reportName} onChange={(e) => setReportName(e.target.value)} placeholder={lang === 'EN' ? "e.g. Daily Collection" : "যেমন: Daily Collection"} className="w-full border rounded-xl px-3 py-2 mt-1" />
          <label className="text-sm font-semibold block mt-4">{lang === 'EN' ? 'Excel / CSV Upload (1 time)' : 'Excel / CSV Upload (১ বার)'}</label>
          <input type="file" accept=".csv,.xlsx,.xls" onChange={handleExcel} className="w-full border rounded-xl px-3 py-2 mt-1" />
          {headers.length > 0 && <p className="text-xs text-green-600 mt-1">{lang === 'EN' ? `✅ ${rows.length} Rows, ${headers.length} Columns — This Data will Auto show in Feedback` : `✅ ${rows.length} টা Row, ${headers.length} টা Column — এই Data টাই Feedback এ Auto দেখাবে`}</p>}
          {headers.length > 0 && (
            <>
              <label className="text-sm font-semibold block mt-4">Primary Key</label>
              <select value={primaryKey} onChange={(e) => setPrimaryKey(e.target.value)} className="w-full border rounded-xl px-3 py-2 mt-1">
                <option value="">-- Select --</option>
                {headers.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
              <label className="text-sm font-semibold block mt-4">{lang === 'EN' ? 'Feedback Columns (1-20)' : 'Feedback Columns (১-২০টা)'}</label>
              {feedbackCols.map((val, i) => (
                <div key={i} className="flex gap-2 mt-1">
                  <input value={val} onChange={(e) => { const c = [...feedbackCols]; c[i] = e.target.value; setFeedbackCols(c); }} className="flex-1 border rounded-xl px-3 py-2 text-sm" placeholder={`Feedback ${i + 1}`} />
                  <button onClick={() => setFeedbackCols(feedbackCols.filter((_, j) => j !== i))} className="text-xs border px-2 rounded-full">✕</button>
                </div>
              ))}
              <button onClick={() => { if (feedbackCols.length < 20) setFeedbackCols([...feedbackCols, ""]); }} className="text-xs border px-3 py-1 rounded-full mt-2">+ Add Feedback Column</button>
            </>
          )}
          <button onClick={saveReport} className="w-full mt-4 bg-black text-white py-3 rounded-xl font-semibold text-sm">Save & Publish</button>
        </div>
      </div>
    </div>
  );
}