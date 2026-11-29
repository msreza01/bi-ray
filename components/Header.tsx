"use client";
import LanguageToggle from "./LanguageToggle";
export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-white border-b border-[#E5E7EB] px-4 md:px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded bg-[#2563EB] text-white flex items-center justify-center font-bold text-lg">B</div>
        <div>
          <p className="font-bold text-[16px] leading-none">BI Ray</p>
          <p className="text-[12px] text-[#6B7280]">Field Reporting • International</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden md:inline text-[13px] text-[#6B7280]">Default: English</span>
        <LanguageToggle />
      </div>
    </header>
  );
}
