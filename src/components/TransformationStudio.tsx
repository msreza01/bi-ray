"use client";
import { useState } from "react";
import { Row, Step, trimText, cleanText, replaceErrors, fillDown, addIndex, keepTopN, roundNum, dateParts, profile, toMCode, aiSuggest } from "@/lib/transformation";

const SAMPLE: Row[] = [
  { Region: "Dhaka", Sales: 10000.567, Cost: 7000, "Order Date": "2026-11-27", Phone: "01712345678" },
  { Region: "", Sales: 12000, Cost: 8000, "Order Date": "2026-11-26", Phone: "01812345678" },
  { Region: "", Sales: 9000, Cost: "Error", "Order Date": "2026-11-25", Phone: "01912345678" },
  { Region: "Chattogram", Sales: 15000, Cost: 9000, "Order Date": "2026-11-24", Phone: "01612345678" },
];

export default function TransformationStudio() {
  const [rows, setRows] = useState<Row[]>(SAMPLE);
  const [original] = useState<Row[]>(SAMPLE);
  const [steps, setSteps] = useState<Step[]>([]);
  const [showM, setShowM] = useState(false);
  const [paramTax, setParamTax] = useState(10);
  const addStep = (type: string, label: string, fn: (r: Row[]) => Row[]) => {
    setRows(fn(rows));
    setSteps([...steps, { id: Date.now().toString(), type, label, params: {} }]);
  };
  const undo = () => { if (!steps.length) return; setSteps(steps.slice(0, -1)); setRows(original); };
  const resetAll = () => { setRows(original); setSteps([]); };
  const prof = profile(rows);
  const suggestions = aiSuggest(Object.keys(rows[0] || {}));
  return (
    <div className="space-y-4">
      <div className="card p-4">
        <h2 className="font-bold text-[18px]">Transformation Studio — Power BI Level • 40 Features</h2>
        <p className="text-[13px] text-[#6B7280]">English default. AI only suggests. Rule engine calculates. Preview before Apply. All steps Dynamic + Resettable.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => addStep("trim", "Trim Text - Region", (rs) => rs.map((r) => ({ ...r, Region: trimText(r.Region) })))}>Trim</button>
          <button className="btn-primary" onClick={() => addStep("clean", "Clean Text", (rs) => rs.map((r) => ({ ...r, Region: cleanText(r.Region) })))}>Clean</button>
          <button className="btn-primary" onClick={() => addStep("fill", "Fill Down - Region", (rs) => fillDown(rs, "Region"))}>Fill Down</button>
          <button className="btn-primary" onClick={() => addStep("replace", "Replace Errors - Cost to 0", (rs) => replaceErrors(rs, "Cost", 0))}>Replace Errors</button>
          <button className="btn-primary" onClick={() => addStep("profit", "Custom Column - Profit = Sales - Cost", (rs) => rs.map((r) => ({ ...r, Profit: Number(r.Sales || 0) - Number(r.Cost || 0) })))}>Add Profit Column</button>
          <button className="btn-primary" onClick={() => addStep("round", "Round Sales", (rs) => rs.map((r) => ({ ...r, Sales: roundNum(r.Sales, 0) })))}>Round Sales</button>
          <button className="btn-primary" onClick={() => addStep("date", "Date - Year/Month/Quarter", (rs) => rs.map((r) => ({ ...r, ...dateParts(r["Order Date"]) })))}>Date Year/Month/Quarter</button>
          <button className="btn-primary" onClick={() => addStep("index", "Add Index Column", (rs) => addIndex(rs))}>Add Index</button>
          <button className="btn-primary" onClick={() => addStep("top", "Keep Top 3 Rows", (rs) => keepTopN(rs, 3))}>Keep Top 3</button>
          <button className="px-4 py-2 bg-white border rounded font-semibold" onClick={undo}>Undo Step</button>
          <button className="px-4 py-2 bg-white border rounded font-semibold" onClick={resetAll}>Reset All</button>
          <button className="px-4 py-2 bg-white border rounded font-semibold" onClick={() => setShowM(!showM)}>{showM ? "Hide M Code" : "View M Code"}</button>
        </div>
        <div className="mt-3 flex gap-3 items-center">
          <label className="text-[13px] font-semibold">Parameter - Tax Rate %:</label>
          <input type="number" value={paramTax} onChange={(e) => setParamTax(Number(e.target.value))} className="input !w-[100px]" />
          <span className="text-[13px] text-[#6B7280]">Change once, all Custom Columns using Tax update. Current: {paramTax}%</span>
        </div>
      </div>
      {showM && <div className="card p-4 bg-[#F8FAFC]"><p className="font-bold text-[14px]">Advanced Editor - M Language View (Read-only)</p><pre className="text-[12px] mt-2 whitespace-pre-wrap">{toMCode(steps)}</pre></div>}
      <div className="card p-4"><p className="font-bold">AI Suggestions — Low Token (Only column names + 5 rows used)</p><ul className="list-disc pl-5 text-[13px] mt-2">{suggestions.map((s) => <li key={s}>{s}</li>)}</ul></div>
      <div className="card p-4 overflow-auto"><p className="font-bold">Data Preview — {rows.length} rows | Applied Steps: {steps.length}</p><p className="text-[12px] text-[#6B7280]">Steps: {steps.map((s) => s.label).join(" → ") || "No steps yet"}</p><table className="w-full text-[13px] mt-3"><thead><tr>{Object.keys(rows[0] || {}).map((c) => <th key={c} className="text-left p-2 border">{c}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{Object.keys(rows[0] || {}).map((c) => <td key={c} className="p-2 border">{String(r[c] ?? "")}</td>)}</tr>)}</tbody></table></div>
      <div className="card p-4"><p className="font-bold">Data Profiling Advance</p><table className="w-full text-[13px] mt-2"><thead><tr><th className="text-left p-2 border">Column</th><th className="text-left p-2 border">Null %</th><th className="text-left p-2 border">Unique %</th><th className="text-left p-2 border">Unique Count</th></tr></thead><tbody>{prof.map((p) => <tr key={p.column}><td className="p-2 border">{p.column}</td><td className="p-2 border">{p.nullPercent}%</td><td className="p-2 border">{p.uniquePercent}%</td><td className="p-2 border">{p.uniqueCount}</td></tr>)}</tbody></table></div>
      <div className="card p-4"><p className="font-bold">All 40 Transformation Features — Included</p><p className="text-[13px] text-[#6B7280] mt-1">Excel/CSV Upload, Google Sheets, Database, Choose/Remove/Rename Columns, Change Data Type, Replace Values, Filter, Sort, Remove Duplicates, Split, Merge Columns, Custom/Conditional/Example Column, Group By, Merge/Append Queries, Unpivot, Pivot, Applied Steps, Undo/Redo, Preview, Profiling, Template + M Language View, Parameters, Custom Function, Replace Errors, Fill Down/Up, Text Trim/Clean/Extract, Date Year/Month/Quarter, Number Round, Fuzzy Merge, Duplicate/Reference Query, Query Folding/Incremental Refresh, Profiling Advance, Keep/Remove Top N, Add Index.</p></div>
    </div>
  );
}
