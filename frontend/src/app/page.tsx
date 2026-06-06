"use client";

import { useEffect, useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, Thermometer, Wind, Gauge } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function DigitalTwin() {
  const [sensorData, setSensorData] = useState<any[]>([]);
  const [currentStatus, setCurrentStatus] = useState("normal");
  
  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    const wsUrl = apiUrl.replace('http', 'ws') + '/ws/sensors';
    
    const ws = new WebSocket(wsUrl);
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setSensorData(prev => {
        const newData = [...prev, {
          time: new Date().toLocaleTimeString(),
          temperature: data.temperature,
          vibration: data.vibration,
          pressure: data.pressure
        }].slice(-20); // Keep last 20
        
        const latestTemp = newData[newData.length - 1].temperature;
        if (latestTemp > 95) setCurrentStatus("critical");
        else if (latestTemp > 85) setCurrentStatus("warning");
        else setCurrentStatus("normal");
        
        return newData;
      });
    };

    ws.onerror = (error) => {
      console.error("WebSocket connection failed. Ensure the backend is running and accessible at", wsUrl);
    };
    
    return () => ws.close();
  }, []);

  const latestData = sensorData[sensorData.length - 1] || { temperature: 0, vibration: 0, pressure: 0 };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Digital Twin: Blast Furnace Pump-12</h2>
          <p className="text-slate-500 mt-1">Real-time asset telemetry and health monitoring.</p>
        </div>
        <div className="flex gap-3">
          <div className={`px-4 py-2 rounded-md font-medium border flex items-center gap-2 ${
            currentStatus === "normal" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
            currentStatus === "warning" ? "bg-amber-50 text-amber-700 border-amber-200" :
            "bg-rose-50 text-rose-700 border-rose-200"
          }`}>
            {currentStatus === "normal" ? <CheckCircle2 className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
            Status: {currentStatus.toUpperCase()}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className="border border-slate-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-slate-500">Bearing Temperature</h3>
            <Thermometer className="h-5 w-5 text-slate-400" />
          </div>
          <div className="text-4xl font-bold text-slate-900">{latestData.temperature.toFixed(1)}°C</div>
          <div className="text-sm text-slate-500 mt-2">Nominal range: 50-80°C</div>
        </div>
        
        <div className="border border-slate-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-slate-500">Vibration Velocity</h3>
            <Activity className="h-5 w-5 text-slate-400" />
          </div>
          <div className="text-4xl font-bold text-slate-900">{latestData.vibration.toFixed(3)} mm/s</div>
          <div className="text-sm text-slate-500 mt-2">Nominal range: 0.1-0.5 mm/s</div>
        </div>

        <div className="border border-slate-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-slate-500">Discharge Pressure</h3>
            <Gauge className="h-5 w-5 text-slate-400" />
          </div>
          <div className="text-4xl font-bold text-slate-900">{latestData.pressure.toFixed(1)} PSI</div>
          <div className="text-sm text-slate-500 mt-2">Nominal range: 90-110 PSI</div>
        </div>
      </div>

      {/* Charts */}
      <div className="border border-slate-200 rounded-xl p-6 shadow-sm bg-white">
        <h3 className="font-medium text-slate-900 mb-6 flex items-center gap-2">
          <Wind className="h-5 w-5 text-slate-500" />
          Live Telemetry Trend
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <LineChart data={sensorData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[40, 120]} />
              <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 1]} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#ef4444" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line yAxisId="right" type="monotone" dataKey="vibration" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
