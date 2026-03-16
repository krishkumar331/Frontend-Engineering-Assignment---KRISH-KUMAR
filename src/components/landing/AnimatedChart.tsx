'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const chartData = [
  { label: 'Health', value: 82, color: '#3b82f6' },
  { label: 'Agri', value: 65, color: '#22c55e' },
  { label: 'Edu', value: 91, color: '#a855f7' },
  { label: 'Infra', value: 48, color: '#f59e0b' },
  { label: 'Sanit.', value: 73, color: '#ef4444' },
  { label: 'Finance', value: 56, color: '#06b6d4' },
];

export function AnimatedChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Chart Title */}
      <div className="flex items-center justify-between mb-4 px-1">
        <span className="text-[11px] uppercase tracking-widest text-white/40 font-semibold">Spending by Sector</span>
        <span className="text-[11px] text-white/30 font-mono">FY 2025-26</span>
      </div>
      
      {/* Bars */}
      <div className="flex items-end justify-between gap-2 h-40">
        {chartData.map((item, i) => (
          <div key={item.label} className="flex flex-col items-center gap-2 flex-1">
            <motion.div 
              className="w-full rounded-t-lg relative overflow-hidden"
              style={{ backgroundColor: `${item.color}20`, minWidth: '28px' }}
              initial={{ height: 0 }}
              animate={{ height: mounted ? `${(item.value / 100) * 130}px` : 0 }}
              transition={{ duration: 1.2, delay: 0.8 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Inner glow bar */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 rounded-t-lg"
                style={{ backgroundColor: item.color }}
                initial={{ height: 0 }}
                animate={{ height: mounted ? '100%' : 0 }}
                transition={{ duration: 1.5, delay: 1.0 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Shimmer */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: mounted ? [0, 0.5, 0] : 0 }}
                transition={{ duration: 2, delay: 2 + i * 0.1, repeat: Infinity, repeatDelay: 4 }}
              />
            </motion.div>
            <span className="text-[10px] text-white/50 font-medium tracking-wide">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Bottom axis line */}
      <div className="h-px bg-white/10 mt-1" />
      
      {/* Legend / Metric */}
      <div className="flex items-center justify-between mt-3 px-1">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_6px_rgba(34,197,94,0.6)]" />
          <span className="text-[10px] text-white/40">Updated live</span>
        </div>
        <span className="text-[10px] text-white/30">across 28 states</span>
      </div>
    </div>
  );
}
