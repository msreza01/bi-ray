"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang } from "@/context/LanguageContext";

export default function UserMenu() {
  const { lang } = useLang()
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  const load = () => {
    const saved = localStorage.getItem("biray_user");
    if (saved) setUser(JSON.parse(saved));
    else setUser(null);
  };

  useEffect(() => {
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  const logout = () => {
    localStorage.removeItem("biray_user");
    localStorage.removeItem("biray_role");
    setUser(null);
    router.push("/login");
  };

  if (!user) {
    return (
      <Link href="/login" className="text-sm bg-black text-white px-3 py-1.5 rounded-full">
        {lang === 'EN' ? 'Login' : 'লগইন'}
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs bg-gray-100 px-2 py-1 rounded-full max-w- truncate">
        {user.role} • {user.email}
      </span>
      <button onClick={logout} className="text-sm border px-3 py-1.5 rounded-full">
        {lang === 'EN' ? 'Logout' : 'লগআউট'}
      </button>
    </div>
  );
}