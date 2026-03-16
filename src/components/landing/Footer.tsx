import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.04] bg-[#030303]">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="font-bold text-xl tracking-tighter text-foreground inline-flex items-center gap-2.5 mb-4">
              <img src="/logo.png" alt="Bharat-Insight" className="w-8 h-8 rounded-lg" />
              Bharat<span className="text-blue-500">Insight</span>
            </Link>
            <p className="text-sm text-muted-foreground/60 leading-relaxed max-w-sm">
              An AI-driven analytics platform designed to democratize access to Indian public data. Built with Next.js, Gemini AI, and modern web technologies.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5">Platform</h4>
            <ul className="space-y-3">
              <li><Link href="/dashboard" className="text-sm text-muted-foreground/70 hover:text-foreground transition-colors">Dashboard</Link></li>
              <li><a href="#features" className="text-sm text-muted-foreground/70 hover:text-foreground transition-colors">Features</a></li>
              <li><span className="text-sm text-muted-foreground/40">API Docs (Soon)</span></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5">Resources</h4>
            <ul className="space-y-3">
              <li><a href="https://data.gov.in" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground/70 hover:text-foreground transition-colors">data.gov.in</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground/70 hover:text-foreground transition-colors">GitHub</a></li>
              <li><span className="text-sm text-muted-foreground/40">Documentation</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/40">© 2026 Bharat-Insight. Frontend Engineering Assignment — Regrip India Pvt. Ltd.</p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground/30">
            <span>Built with</span>
            <span className="text-red-500">♥</span>
            <span>using Next.js & Gemini AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
