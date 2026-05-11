import { BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 px-4 py-4 md:px-6">
      <div className="glass-strong mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 md:px-6">
        <button onClick={() => navigate('/')} className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-policy-maroon2 to-policy-maroon shadow-redGlow">
            <BarChart3 size={18} className="text-white" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-policy-cyan" />
          </div>
          <span className="text-sm font-semibold tracking-wide text-white/90">
            NusaPolicy <span className="text-gradient-gold">AI</span>
          </span>
        </button>

        <div className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          <a href="#features" className="transition-colors hover:text-white">Fitur</a>
          <a href="#trust" className="transition-colors hover:text-white">Platform</a>
          <a href="#about" className="transition-colors hover:text-white">Tentang</a>
        </div>

        <button
          onClick={() => navigate('/chat')}
          className="rounded-xl bg-gradient-to-r from-policy-maroon to-policy-maroon2 px-4 py-2 text-sm font-medium text-white shadow-redGlow transition hover:scale-[1.02]"
        >
          Masuk ke Platform
        </button>
      </div>
    </nav>
  );
}
