'use client';

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { generateGovData } from '@/lib/mockData';
import { useAppStore } from '@/store/useAppStore';
import { Database, CheckCircle2, TrendingUp, MapPin } from 'lucide-react';

function useCountUp(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (target === 0) return;
    let startTime: number | null = null;
    const step = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return val;
}

const deptColors: Record<string, { text: string; bg: string; border: string; glow: string }> = {
  'Ministry of Health':      { text: 'text-indigo-400',   bg: 'bg-indigo-500/10',   border: 'border-indigo-500/20',   glow: '0 0 40px rgba(99,102,241,0.06)' },
  'Ministry of Agriculture': { text: 'text-emerald-400',  bg: 'bg-emerald-500/10',  border: 'border-emerald-500/20',  glow: '0 0 40px rgba(52,211,153,0.06)' },
  'Ministry of Finance':     { text: 'text-amber-400',  bg: 'bg-amber-500/10',  border: 'border-amber-500/20',  glow: '0 0 40px rgba(251,191,36,0.06)' },
  'Ministry of Education':   { text: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', glow: '0 0 40px rgba(139,92,246,0.06)' },
};

function StatCard({
  icon: Icon,
  label,
  value,
  suffix = '',
  trend,
  trendDir = 'up',
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  suffix?: string;
  trend: string;
  trendDir?: 'up' | 'down';
  color: { text: string; bg: string; border: string; glow: string };
}) {
  const animVal = useCountUp(value, 1000);
  return (
    <div
      className={`flex-1 min-w-0 rounded-2xl border ${color.border} bg-[#0d0d14] p-4 flex items-center gap-4 transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]`}
      style={{ boxShadow: color.glow }}
    >
      <div className={`shrink-0 w-11 h-11 rounded-xl ${color.bg} ${color.border} border flex items-center justify-center`}>
        <Icon size={18} className={color.text} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] text-white/40 uppercase tracking-[0.08em] font-semibold truncate mb-1">{label}</p>
        <div className="flex items-baseline gap-1.5">
          <span className={`text-2xl font-bold tabular-nums tracking-tight ${color.text}`}>
            {animVal.toLocaleString()}{suffix}
          </span>
          <span className={`text-[11px] font-medium ${trendDir === 'up' ? 'text-green-400' : 'text-red-400'}`}>
            {trendDir === 'up' ? '↑' : '↓'} {trend}
          </span>
        </div>
      </div>
    </div>
  );
}

export function StatsBar() {
  const { department } = useAppStore();
  const color = deptColors[department] || deptColors['Ministry of Health'];

  const { data = [] } = useQuery({
    queryKey: ['govData'],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return generateGovData(100000);
    },
    staleTime: Infinity,
  });

  const filtered = data.filter((r) =>
    department === 'Ministry of Health' ? r.category === 'Healthcare' :
    department === 'Ministry of Agriculture' ? r.category === 'Agriculture' :
    department === 'Ministry of Education' ? r.category === 'Education' : true
  );

  const totalRecords = filtered.length;
  const activeCount = filtered.filter((r) => r.status === 'Active').length;
  const avgBudget = filtered.length > 0 ? Math.floor(filtered.reduce((s, r) => s + r.metricValue, 0) / filtered.length) : 0;
  const stateCounts = filtered.reduce<Record<string, number>>((acc, r) => { acc[r.state] = (acc[r.state] || 0) + 1; return acc; }, {});
  const topState = Object.entries(stateCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';

  return (
    <div className="px-4 lg:px-6 py-4 border-b border-white/[0.04] bg-[#0b0b0f] shrink-0 relative z-10">
      <div className="flex items-center gap-3 flex-wrap">
        <StatCard
          icon={Database}
          label="Total Records"
          value={totalRecords}
          trend="vs all data"
          trendDir="up"
          color={color}
        />
        <StatCard
          icon={CheckCircle2}
          label="Active Projects"
          value={activeCount}
          trend="live"
          trendDir="up"
          color={color}
        />
        <StatCard
          icon={TrendingUp}
          label="Avg. Budget (₹)"
          value={avgBudget}
          trend="per record"
          trendDir="up"
          color={color}
        />
        <div
          className={`flex-1 min-w-0 rounded-2xl border ${color.border} bg-[#0d0d14] p-4 flex items-center gap-4 transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]`}
          style={{ boxShadow: color.glow }}
        >
          <div className={`shrink-0 w-11 h-11 rounded-xl ${color.bg} ${color.border} border flex items-center justify-center`}>
            <MapPin size={18} className={color.text} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-white/40 uppercase tracking-[0.08em] font-semibold mb-1">Top State</p>
            <p className={`text-[22px] font-bold tracking-tight truncate ${color.text} leading-none`}>{topState}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
