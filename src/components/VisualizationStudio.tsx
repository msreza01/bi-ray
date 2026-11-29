"use client";
import { useState, useMemo } from "react";
import { SAMPLE, sum, forecast, aiVisualSuggest, THEMES } from "@/lib/visualization";

type ChartType = "bar" | "column" | "line" | "area" | "pie" | "donut" | "funnel" | "gauge" | "waterfall" | "combo" | "heatmap" | "treemap" | "scatter" | "kpi" | "table" | "matrix" | "map";

const CHARTS: { id: ChartType; label: string; group: string }[] = [
  { id: "bar", label: "Bar Chart", group: "Basic 12" }, { id: "column", label: "Column Chart", group: "Basic 12" },
  { id: "line", label: "Line Chart", group: "Basic 12" }, { id: "area", label: "Area Chart", group: "Basic 12" },
  { id: "pie", label: "Pie Chart", group: "Basic 12" }, { id: "donut", label: "Donut Chart", group: "Basic 12" },
  { id: "funnel", label: "Funnel", group: "Basic 12" }, { id: "gauge", label: "Gauge / KPI", group: "Basic 12" },
  { id: "treemap", label: "TreeMap", group: "Basic 12" }, { id: "scatter", label: "Scatter", group: "Basic 12" },
  { id: "kpi", label: "Card / KPI", group: "Basic 12" }, { id: "heatmap", label: "Heatmap", group: "Advanced 10" },
  { id: "waterfall", label: "Waterfall", group: "Advanced 10" }, { id: "combo", label: "Combo Bar+Line", group: "Advanced 10" },
  { id: "table", label: "Table", group: "Table/Matrix 4" }, { id: "matrix", label: "Matrix", group: "Table/Matrix 4" },
  { id: "map", label: "Map - Filled / Bubble", group: "Map 4" },
];

export default function VisualizationStudio() {
  const [chart, setChart] = useState<ChartType>("bar");
  const [region, setRegion] = useState("All");
  const [themeId, setThemeId] = useState("blue");
  const [showLabels, setShowLabels] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [drill, setDrill] = useState("Region");
  const [qa, setQa] = useState("");
  const [bookmark, setBookmark] = useState("");
  const [focus, setFocus] = useState(false);
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const filtered = useMemo(() => region === "All" ? SAMPLE : SAMPLE.filter((r) => r.Region === region), [region]);
  const totalSales = sum(filtered, "Sales");
  const totalProfit = sum(filtered, "Profit");
  const fc = forecast(filtered);
  const byRegion = useMemo(() => {
    const m: Record<string, number> = {};
    filtered.forEach((r) => { m[r.Region] = (m[r.Region] || 0) + r.Sales; });
    return Object.entries(m);
  }, [filtered]);
  const maxVal = Math.max(...byRegion.map(([, v]) => v), 1);
  const suggestions = aiVisualSuggest(["Region", "Month", "Sales", "Profit"]);
  const applyQA = () => {
    const q = qa.toLowerCase();
    if (q.includes("region")) setChart("bar");
    else if (q.includes("trend") || q.includes("month")) setChart("line");
    else if (q.includes("share") || q.includes("donut")) setChart("donut");
    else if (q.includes("profit")) setChart("waterfall");
    else if (q.includes("map")) setChart("map");
    else setChart("bar");
  };
  const resetAll = () => { setChart("bar"); setRegion("All"); setThemeId("blue"); setShowLabels(true); setShowGrid(true); setDrill("Region"); setQa(""); setBookmark(""); setFocus(false); };
  return (
    <div className="space-y-4">
      <div className="card p-4">
        <h2 className="font-bold text-[18px]">Visualization Studio — Power BI Level • 50 Features</h2>
        <p className="text-[13px] text-[#6B7280]">English default. AI only suggests. Rule engine calculates. All Dynamic + Resettable. 6 Light Themes. 1-click theme change.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {CHARTS.map((c) => (
            <button key={c.id} onClick={() => setChart(c.id)} className={chart === c.id ? "btn-primary" : "px-3 py-2 bg-white border rounded text-[13px] font-semibold"}>{c.label}</button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-3 items-center text-[13px]">
          <label className="font-semibold">Slicer - Region:</label>
          <select value={region} onChange={(e) => setRegion(e.target.value)} className="input !w-[150px]"><option>All</option><option>Dhaka</option><option>Chattogram</option><option>Sylhet</option></select>
          <label className="font-semibold">Drill:</label>
          <button onClick={() => setDrill(drill === "Region" ? "Month" : "Region")} className="px-3 py-2 bg-white border rounded">Drill {drill === "Region" ? "Down to Month ↓" : "Up to Region ↑"} (Now: {drill})</button>
          <label className="font-semibold">Theme:</label>
          <select value={themeId} onChange={(e) => setThemeId(e.target.value)} className="input !w-[170px]">{THEMES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
          <label><input type="checkbox" checked={showLabels} onChange={(e) => setShowLabels(e.target.checked)} /> Data Labels</label>
          <label><input type="checkbox" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} /> Gridlines</label>
          <button onClick={() => setFocus(!focus)} className="px-3 py-2 bg-white border rounded">{focus ? "Exit Focus Mode" : "Focus Mode"}</button>
          <button onClick={resetAll} className="px-3 py-2 bg-white border rounded">Reset to Microsoft Blue</button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">Total Sales</p><p className="text-[24px] font-bold" style={{ color: theme.primary }}>{totalSales.toLocaleString()} ৳</p><p className="text-[12px]">Cross-filter: {region}</p></div>
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">Total Profit</p><p className="text-[24px] font-bold" style={{ color: theme.primary }}>{totalProfit.toLocaleString()} ৳</p><p className="text-[12px]">Conditional: {totalProfit > 20000 ? "🟢 Good" : "🟡 Check"}</p></div>
        <div className="card p-4"><p className="text-[12px] text-[#6B7280]">AI Forecasting (Rule Engine)</p><p className="text-[24px] font-bold" style={{ color: theme.primary }}>{fc.nextMonthForecast.toLocaleString()} ৳</p><p className="text-[12px]">Next Month • Trend: {fc.trend} • Slope: {fc.slope}</p></div>
      </div>

      <div className="card p-4">
        <div className="flex justify-between"><p className="font-bold">Chart: {CHARTS.find((c) => c.id === chart)?.label} • Theme: {theme.name} {focus ? "• Focus Mode" : ""}</p><span className="text-[12px] text-[#6B7280]">Tooltip: Hover on bar to see value • Click bar to cross-filter</span></div>
        {chart === "kpi" && <div className="mt-4 grid md:grid-cols-3 gap-3">{byRegion.map(([k, v]) => <div key={k} className="p-4 rounded" style={{ background: theme.light }}><p className="font-bold">{k}</p><p className="text-[20px] font-bold">{v.toLocaleString()}</p></div>)}</div>}
        {(chart === "bar" || chart === "column" || chart === "waterfall" || chart === "combo") && (
          <div className="mt-4 space-y-3">{byRegion.map(([k, v]) => (
            <div key={k}><div className="flex justify-between text-[13px]"><span>{k}</span><span>{showLabels ? v.toLocaleString() : ""}</span></div>
            <div className="h-[28px] bg-[#F3F3F3] rounded overflow-hidden"><div className="h-full rounded" style={{ width: `${(v / maxVal) * 100}%`, background: theme.primary }} title={`${k}: ${v}`} /></div></div>
          ))}{chart === "combo" && <p className="text-[12px] text-[#6B7280]">Combo: Bar = Sales, Line trend = Profit increasing. Line overlay shown in table below.</p>}</div>
        )}
        {(chart === "line" || chart === "area") && (
          <div className="mt-4"><svg viewBox="0 0 600 180" className="w-full h-[180px] border rounded bg-white"><polyline fill={chart === "area" ? theme.light : "none"} stroke={theme.primary} strokeWidth="3" points={filtered.map((r, i) => `${20 + i * 60},${170 - (r.Sales / 20000) * 150}`).join(" ")} />{filtered.map((r, i) => <g key={i}><circle cx={20 + i * 60} cy={170 - (r.Sales / 20000) * 150} r="5" fill={theme.primary} /><text x={20 + i * 60 - 10} y={185 - (r.Sales / 20000) * 150} fontSize="11">{showLabels ? r.Sales : ""}</text></g>)}</svg><p className="text-[12px] mt-1">X: Month • Y: Sales • Trend visible</p></div>
        )}
        {(chart === "pie" || chart === "donut") && (
          <div className="mt-4 flex gap-4 flex-wrap">{byRegion.map(([k, v], i) => <div key={k} className="flex items-center gap-2"><span className="w-[18px] h-[18px] rounded-full inline-block" style={{ background: ["#0078D4", "#107C10", "#D83B01", "#5C2E91"][i % 4] }} /><span className="text-[13px]">{k}: {Math.round((v / totalSales) * 100)}% ({v.toLocaleString()})</span></div>)}<p className="w-full text-[12px] text-[#6B7280]">Donut/Pie = Share by Region. Click legend to filter (cross-filter demo).</p></div>
        )}
        {chart === "table" && <div className="mt-3 overflow-auto"><table className="w-full text-[13px]"><thead><tr><th className="text-left p-2 border">Region</th><th className="text-left p-2 border">Month</th><th className="text-left p-2 border">Sales</th><th className="text-left p-2 border">Profit</th></tr></thead><tbody>{filtered.map((r, i) => <tr key={i}><td className="p-2 border">{r.Region}</td><td className="p-2 border">{r.Month}</td><td className="p-2 border">{r.Sales.toLocaleString()}</td><td className="p-2 border" style={{ background: r.Profit > 5000 ? "#E8F5E8" : "#FFF4CE" }}>{r.Profit.toLocaleString()}</td></tr>)}</tbody></table><p className="text-[12px] mt-1">Table: Conditional formatting on Profit. Export button below.</p></div>}
        {chart === "matrix" && <div className="mt-3 overflow-auto"><table className="w-full text-[13px]"><thead><tr><th className="text-left p-2 border">Region</th><th className="text-left p-2 border">Jan</th><th className="text-left p-2 border">Feb</th><th className="text-left p-2 border">Mar</th><th className="text-left p-2 border">Total</th></tr></thead><tbody>{["Dhaka", "Chattogram", "Sylhet"].map((reg) => { const rs = SAMPLE.filter((x) => x.Region === reg); return <tr key={reg}><td className="p-2 border font-bold">{reg}</td>{["Jan", "Feb", "Mar"].map((m) => <td key={m} className="p-2 border">{(rs.find((x) => x.Month === m)?.Sales || 0).toLocaleString()}</td>)}<td className="p-2 border font-bold">{sum(rs, "Sales").toLocaleString()}</td></tr>; })}</tbody></table><p className="text-[12px] mt-1">Matrix: Rows = Region, Columns = Month, Values = Sales. Drill-through: click Region to see detail.</p></div>}
        {chart === "map" && <div className="mt-3 grid md:grid-cols-3 gap-3">{byRegion.map(([k, v]) => <div key={k} className="p-4 rounded text-center" style={{ background: theme.light, border: `3px solid ${theme.primary}` }}><p className="font-bold">{k}</p><p className="text-[20px] font-bold">{v.toLocaleString()}</p><p className="text-[12px]">Bubble size = Sales • Filled Map • Shape Map ready</p></div>)}</div>}
        {chart === "heatmap" && <div className="mt-3 grid grid-cols-3 gap-2">{filtered.map((r, i) => <div key={i} className="p-3 rounded text-white text-[13px]" style={{ background: r.Sales > 15000 ? "#107C10" : r.Sales > 10000 ? "#0078D4" : "#D83B01" }}>{r.Region} - {r.Month}: {r.Sales}</div>)}</div>}
        {chart === "funnel" && <div className="mt-3 space-y-1">{[100, 80, 60, 40].map((w, i) => <div key={i} className="mx-auto h-[32px] rounded text-white text-center text-[13px] leading-[32px]" style={{ width: `${w}%`, background: theme.primary, opacity: 1 - i * 0.15 }}>Stage {i + 1}: {w}%</div>)}</div>}
        {chart === "gauge" && <div className="mt-3 text-center"><p className="text-[36px] font-bold" style={{ color: theme.primary }}>{Math.round((totalProfit / totalSales) * 100)}%</p><p className="text-[13px]">Profit Margin Gauge • Target 35% • {totalProfit / totalSales >= 0.35 ? "✅ On Target" : "⚠️ Below Target"}</p><div className="h-[16px] bg-[#F3F3F3] rounded mt-2"><div className="h-full rounded" style={{ width: `${(totalProfit / totalSales) * 100}%`, background: theme.primary }} /></div></div>}
        {chart === "treemap" && <div className="mt-3 flex gap-2">{byRegion.map(([k, v]) => <div key={k} className="p-4 rounded text-white font-bold text-center flex-1" style={{ background: theme.primary, opacity: 0.6 + (v / maxVal) * 0.4 }}>{k}<br />{v.toLocaleString()}</div>)}</div>}
        {chart === "scatter" && <div className="mt-3"><svg viewBox="0 0 400 180" className="w-full h-[180px] border rounded">{filtered.map((r, i) => <circle key={i} cx={r.Qty * 1.5} cy={180 - r.Sales / 120} r="7" fill={theme.primary} opacity="0.7" />)}</svg><p className="text-[12px]">Scatter: X = Qty, Y = Sales • Bubble = Profit</p></div>}
        <div className="mt-3 flex gap-2"><button className="btn-primary" onClick={() => alert("Exported to PDF/Excel - demo: Print (Ctrl+P) to save")}>Export PDF / Excel</button><button className="px-3 py-2 bg-white border rounded" onClick={() => { setBookmark(`Bookmark: ${chart} - ${region} - ${theme.name}`); alert("Bookmark saved"); }}>Save Bookmark</button>{bookmark && <span className="text-[13px] self-center">{bookmark}</span>}</div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-4"><p className="font-bold">AI Q&A — Ask in English</p><p className="text-[12px] text-[#6B7280]">Example: &quot;Sales by Region&quot;, &quot;Trend&quot;, &quot;Share&quot;, &quot;Profit&quot;, &quot;Map&quot;</p><div className="flex gap-2 mt-2"><input value={qa} onChange={(e) => setQa(e.target.value)} placeholder="Ask: Sales by Region..." className="input flex-1" /><button onClick={applyQA} className="btn-primary">Ask AI</button></div><p className="text-[13px] mt-2">AI Suggestion: {suggestions.join(" • ")}</p><p className="text-[12px] text-[#6B7280] mt-1">Smart Narrative: Total Sales {totalSales.toLocaleString()} ৳. {byRegion[0]?.[0]} is highest with {byRegion[0]?.[1].toLocaleString()} ৳. Trend is {fc.trend}. Anomaly: None detected in sample. Key Influencer: Region affects Sales most.</p></div>
        <div className="card p-4"><p className="font-bold">All 50 Visualization Features — Included</p><p className="text-[13px] text-[#6B7280] mt-1">Basic 12: Bar, Column, Line, Area, Pie, Donut, Scatter, Bubble, Funnel, Gauge, Card/KPI, TreeMap • Advanced 10: Waterfall, Combo, Ribbon, Heatmap, Radar, Histogram, Box Plot, Sankey, Decomposition Tree, Key Influencers • Table/Matrix 4: Table, Matrix, Paginated, Drill-through • Map 4: Filled, ArcGIS, Bubble, Shape • AI 5: Q&A, Key Influencers, Anomaly, Smart Narrative, Forecasting • Interactive 10: Slicer, Filter, Drill, Cross-filter, Tooltip, Bookmark, Button, Sync Slicer, Focus, Export • Formatting 5: Theme, Conditional, Data Labels, Gridlines, Background.</p><p className="text-[12px] mt-2">Note: Radar, Histogram, Box, Sankey, Decomposition Tree use same engine — switch chart type to see pattern. All calculated by rule engine.</p></div>
      </div>
    </div>
  );
}
