"use client";

import { motion } from "framer-motion";

export default function HumidityDisplay({ value, category, thresholds }) {
  const { ideal_min, ideal_max } = thresholds || { ideal_min: 12, ideal_max: 14 };

  const statusConfig = {
    KERING: {
      dot: "bg-amber-500",
      text: "text-amber-700 bg-amber-50 border-amber-100",
      label: "Kering (Kurang)",
    },
    IDEAL: {
      dot: "bg-emerald-500",
      text: "text-emerald-700 bg-emerald-50 border-emerald-100",
      label: "Ideal (Normal)",
    },
    BASAH: {
      dot: "bg-rose-500",
      text: "text-rose-700 bg-rose-50 border-rose-100",
      label: "Basah (Tinggi)",
    },
  }[category] || {
    dot: "bg-slate-400",
    text: "text-slate-700 bg-slate-50 border-slate-100",
    label: "Tidak Diketahui",
  };

  return (
    <div className="glass-panel p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Title */}
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
        Kelembapan Bahan Pelet
      </span>

      {/* Large Value Display */}
      <div className="my-2 flex items-center justify-center min-h-[90px]">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 0.2 }}
          className="text-6xl font-black text-slate-900 tracking-tight tabular-nums flex items-baseline"
        >
          {value.toFixed(1)}
          <span className="text-2xl font-semibold text-slate-400 ml-1">%</span>
        </motion.div>
      </div>

      {/* Modern Status Badge */}
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold ${statusConfig.text}`}>
        <span className={`w-2 h-2 rounded-full ${statusConfig.dot}`} />
        <span className="uppercase tracking-wide">{statusConfig.label}</span>
      </div>

      {/* Category Stepper Map */}
      <div className="relative flex justify-between items-center w-full max-w-[220px] mt-6 mb-2">
        {/* Connecting line */}
        <div className="absolute left-6 right-6 h-[1.5px] bg-slate-200/80 top-[11px] -z-10" />
        
        {/* Kering Node */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center transition-all duration-300 border ${
            category === "KERING"
              ? "bg-amber-500 border-amber-600 scale-110 shadow-[0_2px_8px_rgba(245,158,11,0.25)]"
              : "bg-white border-slate-200 opacity-60"
          }`}>
            {category === "KERING" && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
          </div>
          <span className={`text-[10px] font-semibold uppercase tracking-wider ${
            category === "KERING" ? "text-amber-700 font-bold" : "text-slate-400 font-normal"
          }`}>
            Kering
          </span>
        </div>

        {/* Ideal Node */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center transition-all duration-300 border ${
            category === "IDEAL"
              ? "bg-emerald-500 border-emerald-600 scale-110 shadow-[0_2px_8px_rgba(16,185,129,0.25)]"
              : "bg-white border-slate-200 opacity-60"
          }`}>
            {category === "IDEAL" && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
          </div>
          <span className={`text-[10px] font-semibold uppercase tracking-wider ${
            category === "IDEAL" ? "text-emerald-700 font-bold" : "text-slate-400 font-normal"
          }`}>
            Ideal
          </span>
        </div>

        {/* Basah Node */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center transition-all duration-300 border ${
            category === "BASAH"
              ? "bg-rose-500 border-rose-600 scale-110 shadow-[0_2px_8px_rgba(239,68,68,0.25)]"
              : "bg-white border-slate-200 opacity-60"
          }`}>
            {category === "BASAH" && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
          </div>
          <span className={`text-[10px] font-semibold uppercase tracking-wider ${
            category === "BASAH" ? "text-rose-700 font-bold" : "text-slate-400 font-normal"
          }`}>
            Basah
          </span>
        </div>
      </div>

      {/* Threshold Information */}
      <div className="mt-4 pt-3 border-t border-slate-100 w-full flex justify-between text-[11px] text-slate-500 font-medium">
        <span>Batas Kering: &lt; {ideal_min.toFixed(1)}%</span>
        <span>Rentang Ideal: {ideal_min.toFixed(1)}% - {ideal_max.toFixed(1)}%</span>
      </div>
    </div>
  );
}
