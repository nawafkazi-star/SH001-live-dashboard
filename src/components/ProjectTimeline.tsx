"use client";

import { motion } from "framer-motion";

const phases = [
  {
    id: 1,
    phase: "Project Initiation",
    description: "Site survey, permits, planning approvals",
    start: "Jan 2026",
    end: "Feb 2026",
    duration: "6 weeks",
    progress: 100,
    status: "completed",
    icon: "📋",
  },
  {
    id: 2,
    phase: "Design & Engineering",
    description: "Architectural drawings, structural design, MEP layouts",
    start: "Feb 2026",
    end: "Mar 2026",
    duration: "5 weeks",
    progress: 100,
    status: "completed",
    icon: "📐",
  },
  {
    id: 3,
    phase: "Foundation & Structure",
    description: "Excavation, concrete pouring, steel framework",
    start: "Mar 2026",
    end: "Apr 2026",
    duration: "7 weeks",
    progress: 100,
    status: "completed",
    icon: "🏗️",
  },
  {
    id: 4,
    phase: "Mechanical, Electrical & Plumbing",
    description: "MEP systems installation and testing",
    start: "Apr 2026",
    end: "May 2026",
    duration: "4 weeks",
    progress: 100,
    status: "completed",
    icon: "⚙️",
  },
  {
    id: 5,
    phase: "Finishing & Handover",
    description: "Interior finishing, landscaping, final inspection",
    start: "May 2026",
    end: "May 2026",
    duration: "2 weeks",
    progress: 100,
    status: "completed",
    icon: "🏠",
  },
];

const statusColors: Record<string, string> = {
  completed: "#22c55e",
  "in-progress": "#FF851B",
  upcoming: "#6b7280",
};

export default function ProjectTimeline() {
  return (
    <div className="glass-panel p-8">
      <h2 className="text-2xl font-bold font-montserrat text-white mb-2">Project Timeline</h2>
      <p className="text-gray-400 text-sm mb-8">Primavera P6 — WBS Activity Summary</p>

      <div className="relative">
        {/* Vertical connector line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FF851B] via-[#001F3F] to-transparent" />

        <div className="space-y-6">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex gap-6"
            >
              {/* Timeline dot */}
              <div className="relative z-10 flex-shrink-0">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                  style={{
                    background: `${statusColors[phase.status]}22`,
                    border: `2px solid ${statusColors[phase.status]}`,
                    boxShadow: `0 0 16px ${statusColors[phase.status]}44`,
                  }}
                >
                  {phase.icon}
                </motion.div>
              </div>

              {/* Content card */}
              <div className="flex-1 glass-panel p-4 hover:bg-white/[0.08] transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-bold text-white font-montserrat">{phase.phase}</h3>
                    <p className="text-gray-400 text-xs mt-0.5">{phase.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        background: `${statusColors[phase.status]}22`,
                        color: statusColors[phase.status],
                        border: `1px solid ${statusColors[phase.status]}44`,
                      }}
                    >
                      {phase.status === "completed" ? "✓ Complete" : phase.status}
                    </span>
                    <span className="text-xs text-gray-500">
                      {phase.start} → {phase.end}
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden mt-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${phase.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: index * 0.1 + 0.4 }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${statusColors[phase.status]}, ${statusColors[phase.status]}88)`,
                    }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-600">Duration: {phase.duration}</span>
                  <span className="text-xs" style={{ color: statusColors[phase.status] }}>
                    {phase.progress}%
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
