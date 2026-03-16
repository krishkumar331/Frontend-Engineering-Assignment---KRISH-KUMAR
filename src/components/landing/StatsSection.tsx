'use client';

import { ScrollReveal } from '../ui/ScrollReveal';

const stats = [
  { value: '100K+', label: 'Data Points Analyzed' },
  { value: '28', label: 'States Covered' },
  { value: '<50ms', label: 'Grid Render Time' },
  { value: '4', label: 'Ministry Tenants' },
];

export function StatsSection() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Subtle divider gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-2">
                  {stat.value}
                </div>
                <p className="text-sm text-muted-foreground/70 font-medium">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
