"use client";
import { useEffect, useState } from "react";

export default function LanguageToggle() {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const saved = localStorage.getItem("biray_lang");
    if (saved) setLang(saved);
  }, []);

  const setLanguage = (next: string) => {
    setLang(next);
    localStorage.setItem("biray_lang", next);
    window.dispatchEvent(new CustomEvent("biray_lang_change", { detail: next }));
  };

  return (
    <div className="flex items-center border rounded-full overflow-hidden text-sm bg-white shadow-sm">
      <button
        onClick={() => setLanguage("en")}
        className={lang === "en" ? "bg-black text-white px-3 py-1.5 font-semibold" : "px-3 py-1.5"}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("bn")}
        className={lang === "bn" ? "bg-black text-white px-3 py-1.5 font-semibold" : "px-3 py-1.5"}
      >
        BN
      </button>
    </div>
  );
}