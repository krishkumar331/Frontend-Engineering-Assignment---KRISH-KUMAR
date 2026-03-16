import { ScrollReveal } from '../ui/ScrollReveal';

const techStack = [
  { name: 'Next.js 16', desc: 'App Router + Turbopack', icon: '▲' },
  { name: 'TypeScript', desc: 'End-to-end type safety', icon: 'TS' },
  { name: 'Tailwind CSS', desc: 'Utility-first styling', icon: '🎨' },
  { name: 'Zustand', desc: 'Lightweight state mgmt', icon: '🐻' },
  { name: 'TanStack', desc: 'Query + Virtual scroll', icon: '⚡' },
  { name: 'Gemini AI', desc: 'Streaming reasoning', icon: '✦' },
  { name: 'Supabase', desc: 'Auth & BaaS platform', icon: '⚙' },
  { name: 'Framer Motion', desc: 'Production animations', icon: '🎬' },
];

export function TechStackSection() {
  return (
    <section id="stack" className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/[0.02] to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-medium text-white/70 mb-6 uppercase tracking-widest">
            Stack
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4">Built With Modern Tools</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Every technology choice is deliberate — optimized for performance, developer experience, and scalability.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {techStack.map((tech, i) => (
            <ScrollReveal key={tech.name} delay={i * 0.08}>
              <div className="group relative bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6 hover:border-white/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,255,255,0.03)]">
                <div className="text-2xl mb-4 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors font-mono text-sm">
                  {tech.icon}
                </div>
                <h3 className="font-semibold text-foreground mb-1 tracking-tight">{tech.name}</h3>
                <p className="text-xs text-muted-foreground/70 leading-relaxed">{tech.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
