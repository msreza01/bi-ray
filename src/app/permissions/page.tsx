"use client";
export const dynamic = 'force-dynamic';
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

const ROLES = ["Head", "Channel Head", "BDM", "BDO", "DM", "Tag Officer", "Agent Point", "Field Officer"];
const HIERARCHY: any = {
  "Head": 1, "Channel Head": 2, "BDM": 3, "BDO": 4, "DM": 5, "Tag Officer": 6, "Agent Point": 7, "Field Officer": 8, "Company Admin": 0
};

export default function Permissions() {
  const { lang } = useLang()
  const [reports, setReports] = useState<any[]>([]);
  const [perms, setPerms] = useState<any>({});
  const [myRole, setMyRole] = useState("Company Admin");

  useEffect(() => {
    const saved = localStorage.getItem("biray_reports");
    if (saved) setReports(JSON.parse(saved));
    const p = localStorage.getItem("biray_permissions");
    if (p) setPerms(JSON.parse(p));
    const u = localStorage.getItem("biray_user");
    if (u) setMyRole(JSON.parse(u).role);
  }, []);

  const toggle = (reportName: string, role: string) => {
    const cur = perms[reportName] || [];
    const next = cur.includes(role) ? cur.filter((r: string) => r !== role) : [...cur, role];
    const updated = { ...perms, [reportName]: next };
    setPerms(updated);
    localStorage.setItem("biray_permissions", JSON.stringify(updated));
  };

  // Top-Down Check: Admin (0) sees all, Head (1) sees all below, Agent Point (7) only own
  const canSee = (reportName: string, viewerRole: string) => {
    if (viewerRole === "Company Admin") return true;
    const allowed = perms[reportName] || [];
    return allowed.includes(viewerRole);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-5">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">{lang === 'EN' ? 'Permissions - Who will see which Report?' : 'Permissions - কে কোন রিপোর্ট দেখবে?'}</h1>
          <Link href="/reports" className="text-sm bg-black text-white px-3 py-1.5 rounded-full">← Reports</Link>
        </div>
        <p className="text-sm text-gray-500 mt-1">{lang === 'EN' ? 'You are now logged in as' : 'তুমি এখন:'} <b>{myRole}</b> {lang === 'EN' ? 'Only Company Admin can change this. Strict Top-Down — Lower person will not see Upper\'s Report.' : 'হিসাবে Login আছো। শুধু Company Admin এটা বদলাতে পারবে। Strict Top-Down — নিচের জন উপরের রিপোর্ট দেখবে না।'}</p>

        {reports.length === 0 && (
          <p className="text-sm text-gray-400 mt-4">{lang === 'EN' ? 'No Report created yet. First create a Report from' : 'এখনো কোনো রিপোর্ট বানানো হয় নাই। আগে'} <Link href="/reports/designer" className="underline">Designer</Link> {lang === 'EN' ? '' : 'থেকে রিপোর্ট বানাও।'}</p>
        )}

        {reports.map((r: any) => (
          <div key={r.name} className="border rounded-xl p-4 mt-4">
            <p className="font-semibold">{r.name}</p>
            <p className="text-xs text-gray-500">Primary Key: {r.primaryKey} • {lang === 'EN' ? 'Tick who will see this Report:' : 'এই রিপোর্টটা কারা দেখবে টিক দাও:'}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {ROLES.map((role) => {
                const checked = (perms[r.name] || []).includes(role);
                return (
                  <label key={role} className={`text-xs border px-2 py-1 rounded-full cursor-pointer ${checked ? "bg-black text-white" : "bg-white"}`}>
                    <input type="checkbox" checked={checked} onChange={() => toggle(r.name, role)} className="hidden" />
                    {role} {checked ? "✓" : ""}
                  </label>
                );
              })}
            </div>
            <p className="text- text-gray-400 mt-2">
              {lang === 'EN' ? 'Preview — Field Officer' : 'Preview — Field Officer'} {canSee(r.name, "Field Officer") ? (lang === 'EN' ? "Can see ✅" : "দেখতে পারবে ✅") : (lang === 'EN' ? "Cannot see ❌" : "দেখতে পারবে না ❌")} | BDM {canSee(r.name, "BDM") ? (lang === 'EN' ? "Can see ✅" : "দেখতে পারবে ✅") : (lang === 'EN' ? "Cannot see ❌" : "দেখতে পারবে না ❌")}
            </p>
          </div>
        ))}

        <p className="text-xs text-gray-400 mt-4">{lang === 'EN' ? 'Rule: Company Admin sees all. Head → Channel Head → BDM → BDO → DM → Tag Officer → Agent Point — Only top to bottom, not bottom to top.' : 'নিয়ম: Company Admin সব দেখে। Head → Channel Head → BDM → BDO → DM → Tag Officer → Agent Point — শুধু উপর থেকে নিচে যাবে, নিচ থেকে উপরে না।'}</p>
      </div>
    </div>
  );
}