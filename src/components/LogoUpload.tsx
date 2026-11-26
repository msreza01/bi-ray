"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

export default function LogoUpload() {
  const { lang } = useLang()
  const [logo, setLogo] = useState<string>("");

  useEffect(() => {
    const saved = localStorage.getItem("biray_logo");
    if (saved) setLogo(saved);
    // অন্য পেজে Logo বদলালে সাথে সাথে বদলাবে
    const onChange = () => {
      const l = localStorage.getItem("biray_logo");
      if (l) setLogo(l);
    };
    window.addEventListener("biray_logo_change", onChange);
    return () => window.removeEventListener("biray_logo_change", onChange);
  }, []);

  const handleFile = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      setLogo(url);
      localStorage.setItem("biray_logo", url);
      window.dispatchEvent(new Event("biray_logo_change"));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center gap-2 shrink-0">
      <Link href="/" className="flex items-center gap-2">
        {logo ? (
          <img src={logo} alt="Logo" className="h-8 w-auto max-w- object-contain" />
        ) : (
          <span className="font-black text-lg tracking-tight">BI RAY</span>
        )}
      </Link>
      <label className="text- border px-2 py-1 rounded-full cursor-pointer hover:bg-gray-100">
        {lang === 'EN' ? 'Logo Upload' : 'লোগো আপলোড'}
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </label>
    </div>
  );
}