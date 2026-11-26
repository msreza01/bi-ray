import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import LanguageToggle from "../components/LanguageToggle";
import LogoUpload from "../components/LogoUpload";
import UserMenu from "../components/UserMenu";
import Link from "next/link";
import { LanguageProvider } from "../context/LanguageContext";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "BI Ray",
  description: "BI Ray - Field Reporting",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LanguageProvider>
          <header className="sticky top-0 z-50 bg-white border-b flex items-center justify-between gap-2 px-3 md:px-5 h- whitespace-nowrap overflow-x-auto">
            <LogoUpload />
            <nav className="flex items-center gap-1 md:gap-3 text-sm shrink-0">
              <Link href="/" className="px-2 py-1 hover:bg-gray-100 rounded-full">Dashboard</Link>
              <Link href="/reports" className="px-2 py-1 hover:bg-gray-100 rounded-full">Reports</Link>
              <Link href="/reports/designer" className="px-2 py-1 hover:bg-gray-100 rounded-full">Designer</Link>
              <Link href="/permissions" className="px-2 py-1 hover:bg-gray-100 rounded-full">Permissions</Link>
              <Link href="/field-feedback" className="px-2 py-1 hover:bg-gray-100 rounded-full">Field Feedback</Link>
              <Link href="/field" className="px-2 py-1 hover:bg-gray-100 rounded-full">Field</Link>
              <Link href="/map" className="px-2 py-1 hover:bg-gray-100 rounded-full">Map</Link>
              <Link href="/tasks" className="px-2 py-1 hover:bg-gray-100 rounded-full">Tasks</Link>
              <Link href="/chat" className="px-2 py-1 hover:bg-gray-100 rounded-full">Chat</Link>
              <Link href="/billing" className="px-2 py-1 hover:bg-gray-100 rounded-full">Billing</Link>
            </nav>
            <div className="flex items-center gap-2 shrink-0 ml-auto">
              <Link href="/hierarchy-setup" className="text-sm border px-3 py-1.5 rounded-full hidden sm:block">Admin Panel</Link>
              <button className="w-9 h-9 border rounded-full flex items-center justify-center">🔔</button>
              <LanguageToggle />
              <UserMenu />
            </div>
          </header>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}