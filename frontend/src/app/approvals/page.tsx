"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, AlertTriangle, FileText, Clock } from "lucide-react";

export default function Approvals() {
  const [pendingApprovals, setPendingApprovals] = useState([
    { id: "WO-2026-0891", equip: "Pump-12", risk: "Critical", reason: "Lubrication failure detected. RUL < 6 days.", cost: "$4,500", savings: "$120,000" },
    { id: "WO-2026-0892", equip: "Conveyor-B", risk: "Medium", reason: "Abnormal vibration signature. Expected wear.", cost: "$1,200", savings: "$15,000" },
    { id: "WO-2026-0893", equip: "Cooling Fan-4", risk: "Low", reason: "Routine filter replacement based on runtime hours.", cost: "$300", savings: "$0" },
  ]);

  const handleAction = (id: string) => {
    setPendingApprovals(prev => prev.filter(app => app.id !== id));
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Pending Approvals</h2>
        <p className="text-slate-500 mt-1">Review and authorize maintenance actions recommended by SteelGuardian AI.</p>
      </div>

      {pendingApprovals.length === 0 ? (
        <div className="border border-slate-200 rounded-xl bg-slate-50 p-12 flex flex-col items-center justify-center text-center text-slate-500">
          <CheckCircle2 className="h-12 w-12 text-emerald-400 mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-1">All caught up!</h3>
          <p>There are no pending maintenance approvals at this time.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingApprovals.map((approval, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl bg-white shadow-sm p-6 flex items-start gap-6">
              <div className={`p-3 rounded-lg flex items-center justify-center shrink-0 ${
                approval.risk === "Critical" ? "bg-rose-100 text-rose-700" :
                approval.risk === "Medium" ? "bg-amber-100 text-amber-700" :
                "bg-emerald-100 text-emerald-700"
              }`}>
                <AlertTriangle className="h-6 w-6" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-slate-900">{approval.equip}</h3>
                  <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200">{approval.id}</span>
                  <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${
                    approval.risk === "Critical" ? "bg-rose-100 text-rose-700" :
                    approval.risk === "Medium" ? "bg-amber-100 text-amber-700" :
                    "bg-emerald-100 text-emerald-700"
                  }`}>{approval.risk} RISK</span>
                </div>
                <p className="text-slate-600 mb-4">{approval.reason}</p>
                
                <div className="flex gap-8 text-sm text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Estimated Cost: <span className="font-semibold text-slate-900">{approval.cost}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Expected Savings: <span className="font-semibold text-emerald-700">{approval.savings}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Estimated Downtime: <span className="font-semibold text-slate-900">4 Hours</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0 border-l border-slate-200 pl-6">
                <button onClick={() => handleAction(approval.id)} className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Approve
                </button>
                <button onClick={() => handleAction(approval.id)} className="px-6 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors font-medium flex items-center justify-center gap-2">
                  <XCircle className="h-4 w-4" /> Reject
                </button>
              <button className="px-6 py-2 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors mt-2">
                View AI Trace
              </button>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
