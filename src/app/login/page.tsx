"use client";
export const dynamic = 'force-dynamic';
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/context/LanguageContext";

export default function Login() {
  const { lang } = useLang()
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Company Admin");
  const [show, setShow] = useState(false);

  const handleLogin = () => {
    if (!email.trim()) return alert(lang === 'EN' ? "Enter Email" : "Email দাও");
    if (!password.trim()) return alert(lang === 'EN' ? "Enter Password" : "Password দাও");
    // Demo Login - এখন localStorage এ Save হচ্ছে, Day 3 শেষে Supabase Auth লাগবে
    localStorage.setItem("biray_user", JSON.stringify({ email, role }));
    localStorage.setItem("biray_role", role);
    alert(lang === 'EN' ? `Logged in as ${role}!` : `${role} হিসাবে Login হয়ে গেছে!`);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-black text-center">BI RAY</h1>
        <p className="text-sm text-gray-500 text-center mt-1">Field Reporting - Login</p>

        <label className="block mt-5 text-sm font-semibold">{lang === 'EN' ? 'Role - Who are you?' : 'Role - তুমি কে?'}</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full border rounded-xl px-3 py-2.5 mt-1">
          <option>Company Admin</option>
          <option>Field Officer</option>
          <option>Head</option>
          <option>Channel Head</option>
          <option>BDM</option>
          <option>BDO</option>
          <option>DM</option>
          <option>Tag Officer</option>
          <option>Agent Point</option>
        </select>

        <label className="block mt-4 text-sm font-semibold">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="w-full border rounded-xl px-3 py-2.5 mt-1" />

        <label className="block mt-4 text-sm font-semibold">Password</label>
        <div className="relative">
          <input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full border rounded-xl px-3 py-2.5 mt-1" />
          <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 text-xs border px-2 py-1 rounded-full mt-0.5">{show ? "Hide" : "Show"}</button>
        </div>

        <button onClick={handleLogin} className="w-full mt-5 bg-black text-white py-3 rounded-xl font-semibold">Login</button>

        <p className="text- text-gray-400 text-center mt-3">{lang === 'EN' ? 'Demo: Any Email / Password will Login. Real Auth will be with Supabase.' : 'Demo: যেকোনো Email / Password দিলেই Login হবে। আসল Auth Supabase দিয়ে হবে।'}</p>
      </div>
    </div>
  );
}