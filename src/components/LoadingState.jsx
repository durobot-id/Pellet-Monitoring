"use client";

import { Cpu, AlertTriangle } from "lucide-react";

export default function LoadingState({ onForceDemo }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-4 md:p-6 lg:p-8 select-none">
      {/* 1. Header Skeleton */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200 animate-pulse">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center">
            <Cpu className="h-5 w-5 text-slate-400" />
          </div>
          <div>
            <div className="h-5 w-48 bg-slate-200 rounded mb-2"></div>
            <div className="h-3 w-32 bg-slate-200 rounded"></div>
          </div>
        </div>
        <div className="h-10 w-44 bg-slate-200 rounded-xl"></div>
      </header>

      {/* 2. Main Dashboard Content Skeleton */}
      <div className="my-6 flex-1 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN: Realtime Central Metrics (1/3 Width) */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            {/* Humidity Display Skeleton */}
            <div className="glass-panel p-6 flex flex-col items-center justify-center text-center animate-pulse min-h-[220px]">
              <div className="h-3.5 w-32 bg-slate-200 rounded mb-4"></div>
              <div className="h-12 w-28 bg-slate-200 rounded-xl mb-4"></div>
              <div className="h-6 w-24 bg-slate-200 rounded-full mb-4"></div>
              
              {/* Category Stepper Skeleton */}
              <div className="flex justify-between items-center w-full max-w-[220px] my-2">
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <div className="w-5.5 h-5.5 rounded-full bg-slate-100 border border-slate-200/60" />
                  <div className="h-2.5 w-8 bg-slate-200/50 rounded" />
                </div>
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <div className="w-5.5 h-5.5 rounded-full bg-slate-100 border border-slate-200/60" />
                  <div className="h-2.5 w-8 bg-slate-200/50 rounded" />
                </div>
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <div className="w-5.5 h-5.5 rounded-full bg-slate-100 border border-slate-200/60" />
                  <div className="h-2.5 w-8 bg-slate-200/50 rounded" />
                </div>
              </div>

              <div className="w-full pt-3 border-t border-slate-100 flex justify-between">
                <div className="h-3 w-20 bg-slate-100 rounded"></div>
                <div className="h-3 w-28 bg-slate-100 rounded"></div>
              </div>
            </div>

            {/* Sensor Info Skeleton */}
            <div className="glass-panel p-6 flex flex-col gap-4 animate-pulse">
              <div className="h-3.5 w-36 bg-slate-200 rounded mb-2"></div>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                <div className="h-4 w-24 bg-slate-100 rounded"></div>
                <div className="h-4 w-12 bg-slate-100 rounded"></div>
              </div>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                <div className="h-4 w-28 bg-slate-100 rounded"></div>
                <div className="h-4 w-16 bg-slate-100 rounded"></div>
              </div>
              <div className="flex justify-between items-center">
                <div className="h-4 w-32 bg-slate-100 rounded"></div>
                <div className="h-4 w-16 bg-slate-100 rounded"></div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Realtime Chart (2/3 Width) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="glass-panel p-6 flex flex-col h-[320px] animate-pulse">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-5">
                <div>
                  <div className="h-4 w-48 bg-slate-200 rounded mb-2"></div>
                  <div className="h-3 w-32 bg-slate-200 rounded"></div>
                </div>
                <div className="flex gap-3">
                  <div className="h-3.5 w-12 bg-slate-100 rounded"></div>
                  <div className="h-3.5 w-20 bg-slate-100 rounded"></div>
                  <div className="h-3.5 w-20 bg-slate-100 rounded"></div>
                </div>
              </div>
              <div className="flex-1 bg-slate-50/50 rounded-xl border border-dashed border-slate-200/60 flex items-center justify-center">
                <div className="h-3 w-40 bg-slate-200/50 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Fallback Connection Prompt */}
      <div className="w-full max-w-4xl mx-auto bg-amber-50/50 border border-amber-200/80 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-5 my-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="p-2.5 bg-amber-100/55 rounded-xl flex-shrink-0">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-amber-950">Koneksi Database Tertunda</h4>
            <p className="text-xs text-amber-800/80 mt-1 leading-relaxed max-w-xl">
              Sedang menghubungkan ke server database realtime. Jika Anda ingin memvisualisasikan data offline menggunakan mode simulator secara langsung, Anda dapat mengaktifkan simulator di sebelah kanan.
            </p>
          </div>
        </div>
        <button
          onClick={onForceDemo}
          className="w-full sm:w-auto px-4.5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer shadow-sm hover:shadow hover:translate-y-[-0.5px] active:translate-y-[0px] flex-shrink-0"
        >
          Aktifkan Simulator
        </button>
      </div>

      {/* 4. Footer */}
      <footer className="text-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>IoT moisture monitoring system • Pellet Factory v1.0.0</span>
        <span className="flex items-center gap-1 text-slate-400 text-[9px]">
          <span>Powered by React, Next.js & Firebase Realtime Database</span>
        </span>
      </footer>
    </div>
  );
}
