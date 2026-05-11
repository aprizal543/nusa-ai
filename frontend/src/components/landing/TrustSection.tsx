import { Database, FileText, Globe, Shield, TrendingUp, Zap } from 'lucide-react';

const badges = [
  { label: 'RAG Powered', icon: Zap },
  { label: 'Evidence-Based AI', icon: Shield },
  { label: 'Indonesian Policy Intelligence', icon: Globe }
];

const stats = [
  { label: 'Dokumen Regulasi', value: '10.000+', icon: FileText },
  { label: 'Kebijakan Terindeks', value: '500+', icon: Database },
  { label: 'Target Respons', value: '< 3 detik', icon: TrendingUp }
];

export default function TrustSection() {
  return (
    <section id="trust" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.24em] text-policy-gold">Kepercayaan & Standar</span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Platform yang <span className="text-gradient-gold">Terukur dan Terpercaya</span>
          </h2>
        </div>

        <div className="mb-14 flex flex-wrap justify-center gap-4">
          {badges.map((badge) => (
            <div key={badge.label} className="glass flex items-center gap-2.5 rounded-full px-5 py-2.5">
              <badge.icon size={14} className="text-policy-cyan" />
              <span className="text-sm font-medium text-white/80">{badge.label}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-8 text-center transition hover:bg-white/[0.065]">
              <stat.icon size={24} className="mx-auto mb-4 text-policy-gold" />
              <div className="mb-2 text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
