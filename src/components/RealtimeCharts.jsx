"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";

// Clean minimal Tooltip component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const timeStr = new Date(label).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    return (
      <div className="bg-white border border-slate-100 p-3 rounded-lg shadow-md">
        <p className="text-[10px] text-slate-450 font-semibold mb-0.5">{timeStr}</p>
        <p className="text-sm font-bold text-slate-800 tabular-nums">
          {payload[0].value.toFixed(1)}
          <span className="text-xs font-normal text-slate-500 ml-0.5">% RH</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function RealtimeCharts({ history, thresholds }) {
  const { ideal_min, ideal_max } = thresholds || { ideal_min: 12, ideal_max: 14 };

  const formatXAxis = (tick) => {
    return new Date(tick).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="w-full">
      <div className="glass-panel p-6 flex flex-col h-[320px]">
        {/* Chart Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-5">
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Grafik Realtime Kelembapan Pelet
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Aliran data kelembapan secara langsung</p>
          </div>

          {/* Minimalist Legend */}
          <div className="flex flex-wrap gap-3.5 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              <span>Live</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-[1.5px] bg-amber-500/70 border-b border-dashed border-amber-500" />
              <span>Ideal Min (Kering)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-[1.5px] bg-rose-500/70 border-b border-dashed border-rose-500" />
              <span>Batas Basah</span>
            </span>
          </div>
        </div>

        {/* Chart Container */}
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={history}
              margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
            >
              <defs>
                <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#f1f5f9" strokeDasharray="3 3" vertical={false} />
              
              <XAxis
                dataKey="timestamp"
                tickFormatter={formatXAxis}
                stroke="#94a3b8"
                fontSize={11}
                dy={8}
                tickLine={false}
                axisLine={false}
              />
              
              <YAxis
                domain={["dataMin - 1.0", "dataMax + 1.0"]}
                stroke="#94a3b8"
                fontSize={11}
                dx={-4}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `${val}%`}
              />

              <Tooltip content={<CustomTooltip />} />
              
              {/* Threshold Lines */}
              <ReferenceLine
                y={ideal_min}
                stroke="#d97706"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                label={{
                  value: `Ideal Min / Kering (<${ideal_min.toFixed(1)}%)`,
                  fill: "#d97706",
                  fontSize: 11,
                  fontWeight: "bold",
                  position: "insideBottomLeft",
                  dy: -4,
                }}
              />
              
              <ReferenceLine
                y={ideal_max}
                stroke="#dc2626"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                label={{
                  value: `Ideal Max / Basah (>${ideal_max.toFixed(1)}%)`,
                  fill: "#dc2626",
                  fontSize: 11,
                  fontWeight: "bold",
                  position: "insideTopLeft",
                  dy: 4,
                }}
              />

              <Area
                type="monotone"
                dataKey="humidity"
                stroke="#0284c7"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#moistureGradient)"
                isAnimationActive={true}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
