import { ShieldAlert, AlertTriangle, ShieldCheck } from "lucide-react";

export default function RiskAssessment() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Risk Assessment</h2>
          <p className="text-slate-500 mt-1">Enterprise-wide operational risk and compliance dashboard.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-slate-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-rose-100 text-rose-700 rounded-lg">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-slate-800">Critical Risks</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">2</p>
          <p className="text-sm text-slate-500 mt-2">Requires immediate attention</p>
        </div>
        
        <div className="border border-slate-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-100 text-amber-700 rounded-lg">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-slate-800">Warnings</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">8</p>
          <p className="text-sm text-slate-500 mt-2">Monitor closely</p>
        </div>

        <div className="border border-slate-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-slate-800">Mitigated</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">14</p>
          <p className="text-sm text-slate-500 mt-2">Resolved in last 7 days</p>
        </div>
      </div>
      
      <div className="border border-slate-200 rounded-xl p-6 shadow-sm bg-white">
        <h3 className="font-semibold text-slate-800 mb-4">Active Risk Factors</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-y border-slate-200 text-slate-600 font-medium">
              <tr>
                <th className="px-4 py-3">Asset</th>
                <th className="px-4 py-3">Risk Factor</th>
                <th className="px-4 py-3">Probability</th>
                <th className="px-4 py-3">Impact</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900">Pump-12 (Blast Furnace)</td>
                <td className="px-4 py-3 text-slate-600">Catastrophic bearing failure due to overheating.</td>
                <td className="px-4 py-3 text-rose-600 font-medium">85%</td>
                <td className="px-4 py-3 text-slate-600">High ($45k/hr downtime)</td>
                <td className="px-4 py-3">
                  <span className="bg-rose-100 text-rose-700 px-2 py-1 rounded text-xs font-bold">CRITICAL</span>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900">Conveyor-B</td>
                <td className="px-4 py-3 text-slate-600">Belt tear progression detected.</td>
                <td className="px-4 py-3 text-amber-600 font-medium">45%</td>
                <td className="px-4 py-3 text-slate-600">Medium ($12k/hr downtime)</td>
                <td className="px-4 py-3">
                  <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-bold">WARNING</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
