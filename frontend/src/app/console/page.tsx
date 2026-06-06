"use client";

import { useState } from "react";
import { Send, Bot, User, ShieldAlert, Wrench, Search, Zap } from "lucide-react";

export default function AgentConsole() {
  const [messages, setMessages] = useState([
    { role: "agent", content: "I am your Autonomous Maintenance Commander. How can I assist you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [traces, setTraces] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<any>(null);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsProcessing(true);
    setTraces([]);
    setMetrics(null);

    try {
      // Calling our backend API (using the mock graph implementation)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${apiUrl}/api/agent/invoke`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          equipment_id: "Pump-12",
          message: userMsg,
          sensor_data: { temperature: 88.5, vibration: 0.65, pressure: 98.0 } // Simulating an anomaly
        })
      });
      
      if (res.ok) {
        const data = await res.json();
        setTraces(data.traces || []);
        setMetrics({
          diagnosis: data.diagnosis,
          rootCause: data.root_cause,
          rul: data.predicted_rul_days,
          risk: data.risk_assessment?.level
        });
        setMessages(prev => [...prev, { role: "agent", content: data.final_message || "Analysis complete. Please review the trace logs for details." }]);
      } else {
        throw new Error("API failed");
      }
    } catch (err) {
      // Mock fallback if backend is not running
      setTimeout(() => {
        setTraces([
          { agent: "Supervisor", action: "Analyzing request" },
          { agent: "Diagnostic", action: "Checking Pump-12 sensors", result: "Overheating detected" },
          { agent: "RootCause", action: "Traversing Knowledge Graph", result: "Lubrication failure" },
          { agent: "PredictiveMaintenance", action: "Simulating LightGBM model", RUL: 5.2 },
        ]);
        setMetrics({
          diagnosis: "Overheating detected in primary bearing",
          rootCause: "Lubrication failure due to blocked line",
          rul: 5.2,
          risk: "Critical"
        });
        setMessages(prev => [...prev, { role: "agent", content: "I have analyzed Pump-12. A critical overheating condition is present due to lubrication failure. RUL is estimated at 5.2 days. I recommend generating an immediate work order." }]);
        setIsProcessing(false);
      }, 2000);
      return;
    }
    
    setIsProcessing(false);
  };

  return (
    <div className="flex h-[calc(100vh-120px)] gap-6">
      {/* Chat Area */}
      <div className="flex-1 flex flex-col border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden">
        <div className="h-14 border-b border-slate-200 flex items-center px-6 bg-slate-50">
          <Bot className="h-5 w-5 text-blue-600 mr-2" />
          <h2 className="font-semibold text-slate-800">Agent Console</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === "user" ? "justify-end" : ""}`}>
              {msg.role === "agent" && (
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <Bot className="h-5 w-5 text-blue-600" />
                </div>
              )}
              <div className={`p-4 rounded-xl max-w-[80%] ${
                msg.role === "user" ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-800 shadow-sm"
              }`}>
                {msg.content}
              </div>
              {msg.role === "user" && (
                <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                  <User className="h-5 w-5 text-slate-600" />
                </div>
              )}
            </div>
          ))}
          {isProcessing && (
            <div className="flex gap-4">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 animate-pulse">
                <Bot className="h-5 w-5 text-blue-600" />
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-slate-500 shadow-sm flex items-center gap-2">
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" />
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce delay-75" />
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce delay-150" />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200 bg-white">
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., Why is Pump-12 overheating? What is the risk?"
              className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isProcessing}
            />
            <button 
              type="submit" 
              className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center gap-2 font-medium"
              disabled={isProcessing || !input.trim()}
            >
              <Send className="h-4 w-4" />
              Send
            </button>
          </form>
        </div>
      </div>

      {/* Intelligence Panel */}
      <div className="w-96 flex flex-col gap-6">
        {/* Reasoning Trace */}
        <div className="flex-1 border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden flex flex-col">
          <div className="h-14 border-b border-slate-200 flex items-center px-6 bg-slate-50">
            <Zap className="h-5 w-5 text-amber-500 mr-2" />
            <h2 className="font-semibold text-slate-800">Reasoning Trace</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            {traces.length === 0 ? (
              <div className="text-sm text-slate-500 text-center mt-10">No active reasoning trace.</div>
            ) : (
              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                {traces.map((trace, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 text-slate-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                      <Search className="h-4 w-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-slate-200 bg-white shadow-sm">
                      <div className="font-semibold text-sm text-slate-900 mb-1">{trace.agent}</div>
                      <div className="text-xs text-slate-600">{trace.action}</div>
                      {trace.result && <div className="text-xs font-medium text-blue-700 mt-2 bg-blue-50 p-1.5 rounded">Result: {trace.result}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Intelligence Context */}
        {metrics && (
          <div className="h-64 border border-slate-200 rounded-xl bg-white shadow-sm p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-slate-500" />
              Active Context
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">Diagnosis</span>
                <span className="font-medium text-slate-900 text-right w-48 truncate" title={metrics.diagnosis}>{metrics.diagnosis}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">Root Cause</span>
                <span className="font-medium text-slate-900 text-right w-48 truncate" title={metrics.rootCause}>{metrics.rootCause}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">RUL (Days)</span>
                <span className="font-bold text-rose-600">{metrics.rul}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Risk Level</span>
                <span className={`font-bold px-2 py-0.5 rounded ${metrics.risk === 'Critical' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>{metrics.risk}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
