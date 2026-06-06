import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "SteelGuardian AI | Tata Steel",
  description: "Autonomous Maintenance Decision Intelligence Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased h-screen flex overflow-hidden bg-white text-slate-900">
        
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="h-16 border-b border-slate-200 flex items-center px-8 bg-white shrink-0">
            <div className="flex-1">
              <h1 className="text-xl font-semibold text-slate-800">Command Center</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm font-medium text-slate-500">Plant: Jamshedpur</div>
              <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-sm font-bold text-slate-600">
                TS
              </div>
            </div>
          </header>
          
          <div className="flex-1 overflow-y-auto p-8 bg-white">
            {children}
          </div>
        </main>

      </body>
    </html>
  );
}
