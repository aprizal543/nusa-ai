import { BarChart3 } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="about" className="border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-policy-maroon2 to-policy-maroon">
            <BarChart3 size={14} className="text-white" />
          </div>
          <span className="text-sm font-medium text-white/60">
            NusaPolicy <span className="text-gradient-gold">AI</span>
          </span>
        </div>
        <p className="text-center text-xs text-white/30">© 2026 NusaPolicy AI — Platform Analisis Kebijakan Publik Indonesia</p>
        <div className="flex items-center gap-1.5">
        </div>
      </div>
    </footer>
  );
}
