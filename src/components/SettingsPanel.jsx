"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save, RotateCcw, AlertCircle, Settings } from "lucide-react";

export default function SettingsPanel({ isOpen, onClose, thresholds, onSave }) {
  const [idealMin, setIdealMin] = useState(thresholds.ideal_min);
  const [idealMax, setIdealMax] = useState(thresholds.ideal_max);
  const [errors, setErrors] = useState({});

  // Synchronize inputs when thresholds change externally
  useEffect(() => {
    setIdealMin(thresholds.ideal_min);
    setIdealMax(thresholds.ideal_max);
  }, [thresholds]);

  const validate = () => {
    const err = {};
    const iMin = parseFloat(idealMin);
    const iMax = parseFloat(idealMax);

    if (isNaN(iMin) || iMin <= 0 || iMin > 100) {
      err.idealMin = "Kadar air harus berupa angka antara 0 - 100";
    }
    if (isNaN(iMax) || iMax <= 0 || iMax > 100) {
      err.idealMax = "Kadar air harus berupa angka antara 0 - 100";
    }
    if (iMin >= iMax) {
      err.idealMin = "Batas minimum ideal harus lebih kecil dari batas maksimum ideal";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      ideal_min: parseFloat(idealMin),
      ideal_max: parseFloat(idealMax),
    });
    onClose();
  };

  const handleReset = () => {
    setIdealMin(12.0);
    setIdealMax(14.0);
    setErrors({});
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-sky-950/15 backdrop-blur-[2px] z-40"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white border-l border-slate-200 shadow-2xl z-50 p-5 md:p-6 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-sky-600" />
                  <h3 className="text-base md:text-lg font-black text-slate-800 uppercase tracking-wider">
                    Pengaturan Threshold
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="text-slate-400 hover:text-slate-650 transition-colors p-1.5 rounded-xl border border-slate-200 hover:border-slate-350 bg-slate-50 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 mb-5 text-xs text-slate-500 font-semibold leading-relaxed">
                <p className="mb-2">
                  Ubah rentang status kelembapan bahan pelet langsung untuk mencocokkan standar operasional pabrik.
                </p>
                <div className="flex flex-col gap-1 text-[10px] uppercase text-sky-600 font-black mt-2">
                  <span>• KERING: &lt; Batas Min Ideal</span>
                  <span>• PAS / IDEAL: Batas Min Ideal s/d Batas Max Ideal</span>
                  <span>• BASAH: &gt; Batas Max Ideal</span>
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                {/* Ideal Min Input */}
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">
                    Batas Minimum Ideal (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={idealMin}
                    onChange={(e) => setIdealMin(e.target.value)}
                    className={`w-full bg-slate-50 border text-slate-800 rounded-xl px-3 py-2 text-sm font-bold focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 focus:bg-white transition-all tabular-nums ${
                      errors.idealMin ? "border-rose-400" : "border-slate-200"
                    }`}
                  />
                  {errors.idealMin && (
                    <div className="flex items-center gap-1 text-[10px] text-rose-600 mt-1 font-bold">
                      <AlertCircle className="h-3 w-3 flex-shrink-0" />
                      <span>{errors.idealMin}</span>
                    </div>
                  )}
                </div>

                {/* Ideal Max Input */}
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">
                    Batas Maksimum Ideal (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={idealMax}
                    onChange={(e) => setIdealMax(e.target.value)}
                    className={`w-full bg-slate-50 border text-slate-800 rounded-xl px-3 py-2 text-sm font-bold focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 focus:bg-white transition-all tabular-nums ${
                      errors.idealMax ? "border-rose-400" : "border-slate-200"
                    }`}
                  />
                  {errors.idealMax && (
                    <div className="flex items-center gap-1 text-[10px] text-rose-600 mt-1 font-bold">
                      <AlertCircle className="h-3 w-3 flex-shrink-0" />
                      <span>{errors.idealMax}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex gap-3 pt-5 border-t border-slate-100">
              <button
                onClick={handleReset}
                className="flex-1 flex items-center justify-center gap-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-650 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>DEFAULT</span>
              </button>
              <button
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer shadow-[0_4px_12px_rgba(2,132,199,0.2)]"
              >
                <Save className="h-4 w-4" />
                <span>SIMPAN</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
