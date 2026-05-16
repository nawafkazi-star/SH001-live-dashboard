"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import KPICounter from "@/components/KPICounter";
import ProjectTimeline from "@/components/ProjectTimeline";
import SCurveChart from "@/components/SCurveChart";
import WBSTable from "@/components/WBSTable";
// import HouseScroll from "@/components/HouseScroll"; // Now using dynamic import

// 3D scene lazy-loaded (client only – avoids SSR issues with Three.js)
const HeroScene3D = dynamic(() => import("@/components/HeroScene3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#FF851B] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400 text-sm">Loading 3D Scene…</p>
      </div>
    </div>
  ),
});

const HouseInteractive = dynamic(() => import("@/components/HouseInteractive"), {
  ssr: false,
});

const kpis = [
  {
    label: "Total Budget",
    target: 26623.5,
    prefix: "KWD ",
    decimals: 2,
    icon: "💰",
    color: "#60a5fa",
    delay: 0,
    subLabel: "Original Contract Value",
  },
  {
    label: "Actual Cost",
    target: 25623.5,
    prefix: "KWD ",
    decimals: 2,
    icon: "📊",
    color: "#FF851B",
    delay: 0.15,
    subLabel: "Total Expenditure",
  },
  {
    label: "Cost Saving",
    target: 1000,
    prefix: "KWD ",
    decimals: 2,
    icon: "💹",
    color: "#22c55e",
    delay: 0.3,
    subLabel: "Under Budget — CPI 1.039",
  },
  {
    label: "Completion",
    target: 100,
    suffix: "%",
    decimals: 0,
    icon: "🏆",
    color: "#a78bfa",
    delay: 0.45,
    subLabel: "Project Successfully Delivered",
  },
  {
    label: "Duration",
    target: 18,
    suffix: " weeks",
    decimals: 0,
    icon: "📅",
    color: "#34d399",
    delay: 0.6,
    subLabel: "Jan – May 2026",
  },
  {
    label: "WBS Activities",
    target: 6,
    suffix: " phases",
    decimals: 0,
    icon: "🏗️",
    color: "#f472b6",
    delay: 0.75,
    subLabel: "All phases closed",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] relative">
      {/* ─── INTERACTIVE ARCHITECTURE ─────────────────────────────── */}
      <HouseInteractive />

      <div className="relative z-10 grid-bg">
      {/* Background orbs */}
      <div className="fixed top-[-15%] left-[-10%] w-[500px] h-[500px] bg-[#FF851B] rounded-full filter blur-[140px] opacity-10 pointer-events-none" />
      <div className="fixed bottom-[-15%] right-[-10%] w-[500px] h-[500px] bg-[#001F3F] rounded-full filter blur-[140px] opacity-20 pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#001F3F] rounded-full filter blur-[200px] opacity-30 pointer-events-none" />

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col">
        {/* Navbar */}
        <nav className="relative z-20 flex items-center justify-between px-8 py-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FF851B] flex items-center justify-center font-bold text-white text-lg font-montserrat">
              N
            </div>
            <div>
              <p className="text-white font-bold text-sm font-montserrat leading-tight">Nawaf Trading</p>
              <p className="text-gray-500 text-xs">Construction Division</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-xs font-semibold">LIVE DASHBOARD</span>
          </motion.div>
        </nav>

        {/* Hero content + 3D scene */}
        <div className="flex-1 flex flex-col lg:flex-row items-center gap-8 px-8 pb-16 relative z-10">
          {/* Left: Text */}
          <div className="flex-1 max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-semibold"
                style={{ background: "rgba(255,133,27,0.15)", border: "1px solid rgba(255,133,27,0.3)", color: "#FF851B" }}>
                🏗️ &nbsp;PROJECT CODE: SH-001 &nbsp;·&nbsp; KUWAIT
              </div>

              <h1 className="font-montserrat font-extrabold text-5xl md:text-6xl leading-tight text-white mb-4">
                Sample House<br />
                <span className="text-gradient">Delivered.</span>
              </h1>

              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                A fully completed residential project by{" "}
                <span className="text-white font-semibold">Nawaf Trading Company</span>.
                On time, under budget, and ready for handover.
              </p>

              {/* Status pills */}
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "100% Complete", color: "#22c55e" },
                  { label: "Under Budget", color: "#60a5fa" },
                  { label: "On Schedule", color: "#a78bfa" },
                  { label: "P6 Tracked", color: "#FF851B" },
                ].map((pill) => (
                  <span
                    key={pill.label}
                    className="px-4 py-1.5 rounded-full text-xs font-semibold"
                    style={{
                      background: `${pill.color}18`,
                      border: `1px solid ${pill.color}44`,
                      color: pill.color,
                    }}
                  >
                    ✓ {pill.label}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex-1 w-full h-[480px] lg:h-[560px] relative rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(255,133,27,0.2)", background: "rgba(0,0,0,0.3)" }}
          >
            <HeroScene3D />
            {/* Overlay label */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="text-xs text-gray-500 glass-panel px-3 py-1.5 rounded-full">
                🔄 Interactive 3D — drag to rotate
              </span>
              <span className="text-xs text-[#FF851B] glass-panel px-3 py-1.5 rounded-full">
                SH-001 Construction Simulation
              </span>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-gray-600 text-xs uppercase tracking-widest">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-0.5 h-8 bg-gradient-to-b from-[#FF851B] to-transparent rounded-full"
          />
        </motion.div>
      </section>

      {/* ─── KPI COUNTERS ─────────────────────────────────────────────── */}
      <section className="px-8 py-16 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-montserrat font-bold text-3xl text-white mb-2">
            Project <span className="text-gradient">KPIs</span>
          </h2>
          <p className="text-gray-500 text-sm">Live performance metrics — Primavera P6 data</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {kpis.map((kpi) => (
            <KPICounter key={kpi.label} {...kpi} />
          ))}
        </div>
      </section>

      {/* ─── S-CURVE + TIMELINE ───────────────────────────────────────── */}
      <section className="px-8 py-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SCurveChart />
          </div>
          <div className="lg:col-span-1">
            <ProjectTimeline />
          </div>
        </div>
      </section>

      {/* ─── WBS TABLE ────────────────────────────────────────────────── */}
      <section className="px-8 py-8 max-w-7xl mx-auto w-full">
        <WBSTable />
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────────────── */}
      <footer className="mt-16 border-t border-white/10 px-8 py-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF851B] flex items-center justify-center font-bold text-white text-lg font-montserrat">
              N
            </div>
            <div>
              <p className="text-white font-bold font-montserrat">Nawaf Trading Company</p>
              <p className="text-gray-500 text-xs">Construction & Project Management · Kuwait</p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-gray-600 text-xs">
              Project SH-001 · Sample House · Completed May 2026
            </p>
            <p className="text-gray-700 text-xs mt-1">
              Dashboard generated by Nawaf Trading · Powered by Next.js 15
            </p>
          </div>
          <div className="flex gap-4">
            {["📋 P6 Report", "📊 EVM Analysis", "🏠 Handover"].map((btn) => (
              <button
                key={btn}
                className="text-xs px-4 py-2 rounded-lg transition-all duration-200 hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.1)", color: "#9ca3af" }}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>
      </footer>
      </div>
    </main>
  );
}
