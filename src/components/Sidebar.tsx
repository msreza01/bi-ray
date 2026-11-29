"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const items = [
  { label: "Dashboard", href: "/" },
  { label: "Reports", href: "/reports" },
  { label: "Report Designer", href: "/designer" },
  { label: "Report Permissions", href: "/permissions" },
  { label: "Hierarchy Setup", href: "/hierarchy-setup" },
  { label: "Tasks", href: "/tasks" },
  { label: "Chat", href: "/chat" },
  { label: "Live Map", href: "/map" },
  { label: "Companies & Billing", href: "/billing" },
  { label: "Feedbacks", href: "/field-feedback" },
];
export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="hidden md:block w-[240px] shrink-0 bg-white border-r border-[#E5E7EB] min-h-screen p-4">
      <p className="text-[11px] font-semibold tracking-wider text-[#6B7280] px-2 mb-2">MENU</p>
      <div className="space-y-1">
        {items.map((x) => (
          <Link key={x.href} href={x.href} className={`sidebar-link ${path === x.href ? "active" : ""}`}>{x.label}</Link>
        ))}
      </div>
      <div className="mt-6 bg-[#F3F4F6] rounded-lg p-3">
        <p className="text-[13px] font-semibold">Theme</p>
        <p className="text-[12px] text-[#6B7280]">6 light themes. Change in 1 click from Super Admin. Reset to Microsoft Blue anytime.</p>
      </div>
    </aside>
  );
}
