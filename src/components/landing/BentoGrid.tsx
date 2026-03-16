import { ReactNode } from 'react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Layers, Lightbulb, UserCog, Command } from 'lucide-react';

const cards = [
  {
    span: 'md:col-span-2',
    gradientClass: 'from-[#0d0d14] to-[#0b0b0f]',
    hoverBorder: 'hover:border-blue-500/40',
    hoverShadow: 'hover:shadow-[0_0_50px_rgba(59,130,246,0.12)]',
    glowColor: 'from-blue-500/[0.06]',
    iconBg: 'bg-blue-500/10 border-blue-500/20',
    iconColor: 'text-blue-400',
    bgIconColor: 'text-blue-500/15',
    chipBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    chipLabel: 'Performance',
    Icon: Layers,
    delay: 0.1,
    title: 'Lightning-Fast Data Grid',
    titleSize: 'text-3xl',
    desc: 'Scroll through 100,000+ records as smoothly as a spreadsheet — no lag, no freezing, just the data you need.',
    descSize: 'text-lg',
    maxW: 'max-w-md',
  },
  {
    span: '',
    gradientClass: 'from-[#0d0d14] to-[#0b0b0f]',
    hoverBorder: 'hover:border-purple-500/40',
    hoverShadow: 'hover:shadow-[0_0_50px_rgba(168,85,247,0.12)]',
    glowColor: 'from-purple-500/[0.06]',
    iconBg: 'bg-purple-500/10 border-purple-500/20',
    iconColor: 'text-purple-400',
    bgIconColor: 'text-purple-500/15',
    chipBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    chipLabel: 'AI-Powered',
    Icon: Lightbulb,
    delay: 0.2,
    title: 'AI That Explains',
    titleSize: 'text-2xl',
    desc: 'Ask any question about your data and watch Gemini think through the answer in real-time.',
    descSize: 'text-base',
    maxW: '',
  },
  {
    span: '',
    gradientClass: 'from-[#0d0d14] to-[#0b0b0f]',
    hoverBorder: 'hover:border-green-500/40',
    hoverShadow: 'hover:shadow-[0_0_50px_rgba(34,197,94,0.10)]',
    glowColor: 'from-green-500/[0.05]',
    iconBg: 'bg-green-500/10 border-green-500/20',
    iconColor: 'text-green-400',
    bgIconColor: 'text-green-500/15',
    chipBg: 'bg-green-500/10 text-green-400 border-green-500/20',
    chipLabel: 'Multi-tenant',
    Icon: UserCog,
    delay: 0.3,
    title: 'One Platform, Many Teams',
    titleSize: 'text-2xl',
    desc: 'Switch between Health, Agriculture, Finance, and Education departments instantly.',
    descSize: 'text-base',
    maxW: '',
  },
  {
    span: 'md:col-span-2',
    gradientClass: 'from-[#0d0d14] to-[#0b0b0f]',
    hoverBorder: 'hover:border-indigo-500/40',
    hoverShadow: 'hover:shadow-[0_0_50px_rgba(99,102,241,0.12)]',
    glowColor: 'from-indigo-500/[0.06]',
    iconBg: 'bg-indigo-500/10 border-indigo-500/20',
    iconColor: 'text-indigo-400',
    bgIconColor: 'text-indigo-500/15',
    chipBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    chipLabel: 'Keyboard-First',
    Icon: Command,
    delay: 0.4,
    title: 'Find Anything Fast',
    titleSize: 'text-3xl',
    desc: (
      <>
        Hit <kbd className="font-mono bg-white/10 px-1.5 py-0.5 rounded text-sm text-foreground">Ctrl+K</kbd> to search, filter, or switch departments — all without leaving your keyboard.
      </>
    ),
    descSize: 'text-lg',
    maxW: 'max-w-md',
  },
];

export function BentoGrid() {
  return (
    <section id="features" className="py-28 px-4 bg-background relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-blue-600/[0.04] blur-[120px] top-0 -left-40" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-orange-500/[0.04] blur-[120px] bottom-0 -right-40" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/[0.06] backdrop-blur-sm text-xs font-medium text-indigo-300 mb-6 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            Architecture
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground tracking-tight">
            Built for Real-World Analytics
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            Every feature exists to help you work smarter with India&apos;s public data — no steep learning curve required.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[300px]">
          {cards.map((card) => (
            <ScrollReveal key={card.title as string} delay={card.delay}>
              <div
                className={`h-full w-full rounded-3xl overflow-hidden relative group transition-all duration-500 ${card.hoverShadow} ${card.hoverBorder} hover:-translate-y-1.5 bg-gradient-to-br ${card.gradientClass} border border-white/[0.07] ${card.span}`}
              >
                {/* Hover glow overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.glowColor} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                {/* Background icon */}
                <div className={`absolute top-6 right-6 ${card.bgIconColor} transition-all duration-500 group-hover:scale-110 group-hover:opacity-70`}>
                  <card.Icon size={88} strokeWidth={0.8} />
                </div>

                {/* Content */}
                <div className="h-full flex flex-col justify-end p-8 relative z-10">
                  {/* Chip */}
                  <div className="mb-5">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${card.chipBg}`}>
                      <card.Icon size={10} />
                      {card.chipLabel}
                    </span>
                  </div>
                  {/* Icon badge */}
                  <div className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center mb-5 border`}>
                    <card.Icon className={card.iconColor} size={22} />
                  </div>
                  <h3 className={`${card.titleSize} font-bold mb-3 text-foreground tracking-tight leading-tight`}>
                    {card.title}
                  </h3>
                  <p className={`text-white/45 ${card.descSize} leading-relaxed ${card.maxW}`}>
                    {card.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
