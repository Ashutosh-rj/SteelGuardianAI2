"use client";

import { Activity, ShieldAlert, Cpu, BarChart3, Settings, LogOut, CheckSquare } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="w-64 border-r border-slate-200 flex flex-col bg-slate-50/50">
      <div className="h-16 border-b border-slate-200 flex items-center px-6 font-semibold text-lg tracking-tight">
        SteelGuardian <span className="text-blue-600 ml-1">AI</span>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 mt-2">Platform</div>
        <nav className="space-y-1">
          <Link href="/" className={`flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${isActive('/') ? 'bg-slate-200/50 text-slate-900' : 'hover:bg-slate-100 text-slate-600'}`}>
            <Activity className="h-4 w-4 text-slate-500" />
            Digital Twin
          </Link>
          <Link href="/console" className={`flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${isActive('/console') ? 'bg-slate-200/50 text-slate-900' : 'hover:bg-slate-100 text-slate-600'}`}>
            <Cpu className="h-4 w-4 text-slate-500" />
            Agent Console
          </Link>
          <Link href="/approvals" className={`flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${isActive('/approvals') ? 'bg-slate-200/50 text-slate-900' : 'hover:bg-slate-100 text-slate-600'}`}>
            <CheckSquare className="h-4 w-4 text-slate-500" />
            Approvals
            <span className="ml-auto bg-blue-100 text-blue-700 py-0.5 px-2 rounded-full text-xs font-bold">3</span>
          </Link>
        </nav>

        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 mt-8">Analytics</div>
        <nav className="space-y-1">
          <Link href="/executive" className={`flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${isActive('/executive') ? 'bg-slate-200/50 text-slate-900' : 'hover:bg-slate-100 text-slate-600'}`}>
            <BarChart3 className="h-4 w-4 text-slate-500" />
            Executive View
          </Link>
          <Link href="/risk" className={`flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${isActive('/risk') ? 'bg-slate-200/50 text-slate-900' : 'hover:bg-slate-100 text-slate-600'}`}>
            <ShieldAlert className="h-4 w-4 text-slate-500" />
            Risk Assessment
          </Link>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-100 text-slate-600 font-medium transition-colors">
          <Settings className="h-4 w-4 text-slate-500" />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-100 text-slate-600 font-medium transition-colors">
          <LogOut className="h-4 w-4 text-slate-500" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
