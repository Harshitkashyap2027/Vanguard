import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Vanguard SOC Platform",
  description: "Enterprise Security Operations Center — Deep-Ops Glassmorphism",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#0B0E14] text-gray-100 grid-bg min-h-screen">
        <Sidebar />
        <main className="ml-64 min-h-screen relative">
          {children}
        </main>
      </body>
    </html>
  );
}
