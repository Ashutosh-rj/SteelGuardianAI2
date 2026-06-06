"use client";

import { TrendingUp, TrendingDown, DollarSign, Activity, AlertOctagon } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

export default function ExecutiveDashboard() {
  const savingsData = [
    { month: "Jan", amount: 45000 },
    { month: "Feb", amount: 52000 },
    { month: "Mar", amount: 48000 },
    { month: "Apr", amount: 61000 },
    { month: "May", amount: 59000 },
    { month: "Jun", amount: 75000 },
  ];

  const downtimeData = [
    { month: "Jan", hours: 45 },
    { month: "Feb", hours: 38 },
    { month: "Mar", hours: 30 },
    { month: "Apr", hours: 25 },
    { month: "May", hours: 22 },
    { month: "Jun", hours: 15 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Executive Intelligence</h2>
          <p className="text-slate-500 mt-1">High-level business impact and plant health overview.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-slate-500">Plant Health Index</h3>
            <Activity className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-bold text-slate-900">94.2%</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600 font-medium">
            <TrendingUp className="h-4 w-4" /> +2.4% vs last month
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-slate-500">Downtime Avoided</h3>
            <AlertOctagon className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-slate-900">142 hrs</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600 font-medium">
            <TrendingUp className="h-4 w-4" /> +15 hrs vs last month
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-slate-500">Maintenance ROI</h3>
            <TrendingUp className="h-5 w-5 text-indigo-500" />
          </div>
          <div className="text-3xl font-bold text-slate-900">315%</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600 font-medium">
            <TrendingUp className="h-4 w-4" /> +12% vs last month
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-slate-500">Cost Savings (YTD)</h3>
            <DollarSign className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-bold text-slate-900">$340K</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600 font-medium">
            <TrendingUp className="h-4 w-4" /> Projected $750K EOY
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="border border-slate-200 rounded-xl bg-white shadow-sm p-6">
          <h3 className="font-medium text-slate-900 mb-6">Unplanned Downtime Reduction</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={downtimeData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                <Area type="monotone" dataKey="hours" stroke="#3b82f6" fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl bg-white shadow-sm p-6">
          <h3 className="font-medium text-slate-900 mb-6">AI-Driven Cost Savings</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={savingsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} cursor={{ fill: '#f1f5f9' }} />
                <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
