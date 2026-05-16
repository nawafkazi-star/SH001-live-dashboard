"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const phases = [
  {
    id: 1,
    name: "Engineering & Site Survey",
    description: "Plot layout & precise IFC technical drawings.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
    progress: 15,
  },
  {
    id: 2,
    name: "Foundation & Structure",
    description: "Excavation, concrete pouring, and active curing.",
    image: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop",
    progress: 45,
  },
  {
    id: 3,
    name: "Fit-Out & Core Construction",
    description: "Block work, MEP integration, and exterior painting.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop",
    progress: 75,
  },
  {
    id: 4,
    name: "Finished Commissioning",
    description: "100% completed, handover-ready modern architecture.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
    progress: 100,
  },
];

export default function HeroScene3D() {
  const [currentPhase, setCurrentPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPhase((prev) => (prev + 1) % phases.length);
    }, 5000); // 5 seconds per phase
    return () => clearInterval(timer);
  }, []);

  const phase = phases[currentPhase];

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#0a0f1e] rounded-2xl group">
      {/* Images with crossfade and slow pan (Ken Burns) */}
      <AnimatePresence initial={false}>
        <motion.img
          key={phase.id}
          src={phase.image}
          alt={phase.name}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </AnimatePresence>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/90 via-[#001F3F]/30 to-transparent" />

      {/* Sleek Overlay UI */}
      <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div>
            <motion.div
              key={`title-${phase.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-[#FF851B] font-bold tracking-wider text-xs uppercase mb-1">
                Stage 0{phase.id}
              </h3>
              <h2 className="text-white text-2xl font-montserrat font-bold mb-1">
                {phase.name}
              </h2>
              <p className="text-gray-300 text-sm max-w-sm">
                {phase.description}
              </p>
            </motion.div>
          </div>
          
          <div className="text-right">
            <span className="text-white font-mono text-3xl font-bold">
              {phase.progress}%
            </span>
            <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">Complete</p>
          </div>
        </div>

        {/* Progression Bar */}
        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden mt-2 relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FF851B] to-[#ffd000] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${phase.progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        
        {/* Progress indicators (Dots) */}
        <div className="flex gap-2 justify-center mt-2">
          {phases.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setCurrentPhase(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentPhase ? "bg-[#FF851B] w-6" : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to phase ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
