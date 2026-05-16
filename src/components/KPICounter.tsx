"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface KPICounterProps {
  label: string;
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  icon: string;
  color: string;
  delay?: number;
  subLabel?: string;
}

export default function KPICounter({
  label,
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  icon,
  color,
  delay = 0,
  subLabel,
}: KPICounterProps) {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = Date.now() + delay * 1000;
    const timer = setInterval(() => {
      const now = Date.now();
      if (now < start) return;
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * target).toFixed(decimals)));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, delay, decimals]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="glass-panel glass-panel-hover glow-pulse p-6 flex flex-col relative overflow-hidden"
    >
      {/* Scan line */}
      <div className="scan-line opacity-50" />

      {/* Top row */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-400 uppercase tracking-widest font-semibold">{label}</span>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ background: `${color}22`, border: `1px solid ${color}44` }}
        >
          {icon}
        </div>
      </div>

      {/* Counter value */}
      <div className="mt-auto">
        <span
          className="text-4xl font-bold font-montserrat tabular-nums"
          style={{ color }}
        >
          {prefix}{count.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
        </span>
        {subLabel && (
          <p className="text-xs text-gray-500 mt-2">{subLabel}</p>
        )}
      </div>

      {/* Bottom accent bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: delay + 0.3 }}
        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
    </motion.div>
  );
}
