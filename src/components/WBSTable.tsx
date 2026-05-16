"use client";

import { motion } from "framer-motion";

const wbsData = [
  { code: "1.0", name: "Site Preparation & Earthworks", budget: 3200, actual: 3050, progress: 100 },
  { code: "2.0", name: "Foundation & Substructure", budget: 5500, actual: 5320, progress: 100 },
  { code: "3.0", name: "Structural Frame", budget: 6800, actual: 6450, progress: 100 },
  { code: "4.0", name: "MEP Systems", budget: 4800, actual: 4700, progress: 100 },
  { code: "5.0", name: "Finishing Works", budget: 3923.5, actual: 3603.5, progress: 100 },
  { code: "6.0", name: "External Works & Landscaping", budget: 2400, actual: 2500, progress: 100 },
];

export default function WBSTable() {
  const totalBudget = wbsData.reduce((s, r) => s + r.budget, 0);
  const totalActual = wbsData.reduce((s, r) => s + r.actual, 0);
  const variance = totalBudget - totalActual;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold font-montserrat text-white mb-1">WBS Cost Breakdown</h2>
          <p className="text-gray-400 text-sm">Work Breakdown Structure — Budget vs. Actual (KWD)</p>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
          Variance: +{variance.toLocaleString("en-US")} KWD Saved
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              {["WBS Code", "Activity", "Budget (KWD)", "Actual (KWD)", "Variance", "Progress"].map((h) => (
                <th key={h} className="text-left text-xs uppercase tracking-wider text-gray-500 pb-3 pr-6 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {wbsData.map((row, i) => {
              const v = row.budget - row.actual;
              return (
                <motion.tr
                  key={row.code}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="py-3 pr-6 text-[#FF851B] font-mono text-xs">{row.code}</td>
                  <td className="py-3 pr-6 text-gray-300 font-medium">{row.name}</td>
                  <td className="py-3 pr-6 text-gray-400 font-mono">
                    {row.budget.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 pr-6 text-white font-mono font-semibold">
                    {row.actual.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 pr-6">
                    <span
                      className="font-mono text-xs font-semibold"
                      style={{ color: v >= 0 ? "#22c55e" : "#ef4444" }}
                    >
                      {v >= 0 ? "+" : ""}{v.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden min-w-[60px]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${row.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.07 + 0.3 }}
                          className="h-full rounded-full bg-gradient-to-r from-[#FF851B] to-[#ffd000]"
                        />
                      </div>
                      <span className="text-xs text-green-400 font-semibold w-10 text-right">
                        {row.progress}%
                      </span>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-white/20">
              <td className="pt-4 text-gray-400 font-bold text-xs uppercase" colSpan={2}>Total</td>
              <td className="pt-4 text-gray-300 font-mono font-bold">
                {totalBudget.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </td>
              <td className="pt-4 text-white font-mono font-bold">
                {totalActual.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </td>
              <td className="pt-4">
                <span className="font-mono font-bold text-green-400 text-sm">
                  +{variance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </td>
              <td className="pt-4">
                <span className="text-green-400 font-bold text-sm">100%</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </motion.div>
  );
}
