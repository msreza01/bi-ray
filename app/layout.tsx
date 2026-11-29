import "./globals.css";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { LanguageProvider } from "@/components/LanguageContext";

export const metadata = { title: "BI Ray - Field Reporting", description: "BI Ray - International Field Reporting SaaS" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F3F4F6]">
        <LanguageProvider>
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 p-4 md:p-6 max-w-[1400px] mx-auto w-full">{children}</main>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
