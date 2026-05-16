"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";
import { motion } from "framer-motion";

const data = [
  { month: "Jan '26", planned: 0, actual: 0, earned: 0 },
  { month: "Feb '26", planned: 4200, actual: 3950, earned: 4100 },
  { month: "Mar '26", planned: 9800, actual: 9200, earned: 9600 },
  { month: "Apr '26", planned: 18500, actual: 17800, earned: 18200 },
  { month: "May '26", planned: 26623.5, actual: 25623.5, earned: 26623.5 },
];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="glass-panel p-3 text-sm"
        style={{ border: "1px solid rgba(255,133,27,0.3)" }}
      >
        <p className="font-bold text-white mb-2">{label}</p>
        {payload.map((p) => (
          <p key={p.name} className="flex justify-between gap-4" style={{ color: p.color }}>
            <span>{p.name}</span>
            <span className="font-mono">
              KWD {Number(p.value).toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function SCurveChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="glass-panel p-8"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold font-montserrat text-white mb-1">Financial S-Curve</h2>
          <p className="text-gray-400 text-sm">Planned Value vs. Actual Cost vs. Earned Value (KWD)</p>
        </div>
        <div className="flex gap-2">
          <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
            ✓ Under Budget
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-[#FF851B]/20 text-[#FF851B] border border-[#FF851B]/30">
            100% Complete
          </span>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="gradPlanned" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF851B" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#FF851B" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradEarned" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="month"
              stroke="#6b7280"
              tick={{ fontSize: 12, fill: "#9ca3af" }}
            />
            <YAxis
              stroke="#6b7280"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: "16px", fontSize: "12px", color: "#9ca3af" }}
            />
            <ReferenceLine
              y={26623.5}
              stroke="rgba(255,133,27,0.3)"
              strokeDasharray="6 4"
              label={{ value: "Budget Limit", position: "insideTopRight", fill: "#FF851B", fontSize: 11 }}
            />
            <Area
              type="monotone"
              dataKey="planned"
              name="Planned Value"
              stroke="#60a5fa"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#gradPlanned)"
              dot={false}
              activeDot={{ r: 5, fill: "#60a5fa" }}
            />
            <Area
              type="monotone"
              dataKey="earned"
              name="Earned Value"
              stroke="#22c55e"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#gradEarned)"
              dot={false}
              activeDot={{ r: 5, fill: "#22c55e" }}
            />
            <Area
              type="monotone"
              dataKey="actual"
              name="Actual Cost"
              stroke="#FF851B"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#gradActual)"
              dot={false}
              activeDot={{ r: 5, fill: "#FF851B" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary metrics below chart */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
        {[
          { label: "Cost Performance Index", value: "1.039", sub: "CPI > 1 = Under Budget ✓", color: "#22c55e" },
          { label: "Schedule Variance", value: "+0 days", sub: "On Schedule ✓", color: "#60a5fa" },
          { label: "Cost Variance", value: "+1,000 KWD", sub: "Saved vs. Budget", color: "#FF851B" },
        ].map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="text-center"
          >
            <p className="text-xs text-gray-500 mb-1">{m.label}</p>
            <p className="text-xl font-bold font-montserrat" style={{ color: m.color }}>{m.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{m.sub}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
