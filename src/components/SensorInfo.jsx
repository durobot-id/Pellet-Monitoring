"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

export default function SensorInfo({ sensor, firebaseConnected, sensorOnline, isDemoMode, setDemoMode, onResetStatus }) {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    if (sensor.time) {
      // Prioritize the time value directly from the database (e.g., "15.25.20" -> "15:25:20")
      setTimeStr(sensor.time.replace(/\./g, ":"));
    } else if (sensor.timestamp) {
      const date = new Date(sensor.timestamp);
      setTimeStr(date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }
  }, [sensor.time, sensor.timestamp]);

  return (
    <div className="glass-panel p-6 flex flex-col gap-4">
      {/* Title & Refresh Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Status & Koneksi Alat
        </h3>
        <button
          onClick={onResetStatus}
          title="Perbarui Status Alat (Kirim False)"
          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100/80 rounded-lg transition-all border border-slate-200 bg-white shadow-sm flex items-center justify-center cursor-pointer hover:shadow"
        >
          <RefreshCw className="h-3.5 w-3.5 text-sky-600" />
        </button>
      </div>

      {/* Metadata List */}
      <div className="flex flex-col gap-3.5 text-sm font-medium">
        {/* Status Alat */}
        <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
          <span className="text-slate-500">Status Sensor</span>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${sensorOnline ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
            <span className={`font-bold ${sensorOnline ? "text-emerald-700" : "text-rose-700"}`}>
              {sensorOnline ? "Online" : "Offline"}
            </span>
          </div>
        </div>

        {/* Firebase DB Connection */}
        <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
          <span className="text-slate-500">Koneksi Database</span>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${firebaseConnected ? "bg-sky-500" : "bg-slate-300"}`} />
            <span className={`font-bold ${firebaseConnected ? "text-sky-700" : "text-slate-500"}`}>
              {firebaseConnected ? "Terhubung" : "Terputus"}
            </span>
          </div>
        </div>

        {/* Last Updated */}
        <div className="flex justify-between items-center">
          <span className="text-slate-500">Pembaruan Terakhir</span>
          <span className="font-bold text-slate-800 tabular-nums">
            {timeStr || "--:--:--"}
          </span>
        </div>
      </div>

      {/* Demo Mode Notice */}
      {isDemoMode && (
        <div className="mt-2 flex items-center justify-center gap-2 bg-amber-50 border border-amber-100 text-amber-700 text-xs py-2 px-3 rounded-lg font-bold">
          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
          <span>Simulator Aktif (Mode Offline)</span>
        </div>
      )}
    </div>
  );
}
