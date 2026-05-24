"use client";

import { useState } from "react";
import { useFirebaseData } from "../hooks/useFirebaseData";
import SensorInfo from "../components/SensorInfo";
import HumidityDisplay from "../components/HumidityDisplay";
import RealtimeCharts from "../components/RealtimeCharts";
import SettingsPanel from "../components/SettingsPanel";
import LoadingState from "../components/LoadingState";

import { Settings, Cpu } from "lucide-react";

export default function Home() {
  const {
    loading,
    sensor,
    history,
    thresholds,
    firebaseConnected,
    sensorOnline,
    isDemoMode,
    updateThresholds,
    getCategory,
    setDemoMode,
    resetStatusAlat,
  } = useFirebaseData();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleForceDemo = () => {
    setDemoMode(true);
  };

  if (loading) {
    return <LoadingState onForceDemo={handleForceDemo} />;
  }

  const currentCategory = getCategory(sensor.humidity);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-4 md:p-6 lg:p-8">
      {/* 1. Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-500/10 border border-sky-500/20 rounded-xl flex items-center justify-center shadow-sm">
            <Cpu className="h-5 w-5 text-sky-600" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-slate-800 tracking-wide uppercase">
              Pellet Moisture Monitoring
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <span>Industrial IoT System</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-350" />
              <span>Realtime Telemetry</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsSettingsOpen(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-800 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow cursor-pointer"
        >
          <Settings className="h-4 w-4 text-sky-600 animate-spin-slow" />
          <span>PENGATURAN THRESHOLD</span>
        </button>
      </header>

      {/* 2. Main Dashboard Content */}
      <div className="my-6 flex-1 flex flex-col gap-6">
        {/* Layout Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN: Realtime Central Metrics (1/3 Width) */}
          <section className="lg:col-span-1 flex flex-col gap-6">
            {/* Main big humidity number display */}
            <HumidityDisplay value={sensor.humidity} category={currentCategory} thresholds={thresholds} />

            {/* Core connection & device telemetry info */}
            <SensorInfo
              sensor={sensor}
              firebaseConnected={firebaseConnected}
              sensorOnline={sensorOnline}
              isDemoMode={isDemoMode}
              setDemoMode={setDemoMode}
              onResetStatus={resetStatusAlat}
            />
          </section>

          {/* RIGHT/CENTER COLUMN: Realtime Chart (2/3 Width) */}
          <section className="lg:col-span-2 flex flex-col gap-6">
            {/* Realtime Charts */}
            <RealtimeCharts history={history} thresholds={thresholds} />
          </section>
        </main>
      </div>

      {/* 3. Settings Side drawer panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        thresholds={thresholds}
        onSave={updateThresholds}
      />

      {/* 4. Footer */}
      <footer className="text-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>IoT moisture monitoring system • Pellet</span>
        <span className="flex items-center gap-1 text-slate-400 text-[9px]">
          <span>Powered @2026</span>
        </span>
      </footer>
    </div>
  );
}
