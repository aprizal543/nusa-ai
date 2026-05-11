import { Brain, FileText, GitBranch, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Brain,
    title: 'Analisis Kebijakan',
    desc: 'Membantu membaca arah kebijakan, tujuan, aktor terkait, dan dampaknya terhadap masyarakat.'
  },
  {
    icon: FileText,
    title: 'Ringkasan Regulasi',
    desc: 'Mengubah dokumen regulasi panjang menjadi ringkasan yang jelas, netral, dan mudah diverifikasi.'
  },
  {
    icon: Quote,
    title: 'Citation & Evidence',
    desc: 'Dirancang untuk menampilkan rujukan dokumen agar jawaban tidak hanya bersifat opini.'
  },
  {
    icon: GitBranch,
    title: 'Multi-Perspective Analysis',
    desc: 'Membantu melihat kebijakan dari sisi fiskal, sosial, tata kelola, dan pemangku kepentingan.'
  }
];

export default function FeatureSection() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.24em] text-policy-cyan">Kemampuan Platform</span>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Dirancang untuk <span className="text-gradient">Analisis Mendalam</span>
          </h2>
          <p className="mx-auto max-w-xl text-white/50">
            Fokus pada pemahaman kebijakan publik Indonesia, bukan percakapan politik partisan.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:bg-white/[0.065]"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 transition group-hover:bg-white/10">
                <feature.icon size={21} className="text-policy-cyan" />
              </div>
              <h3 className="mb-2 text-sm font-semibold text-white">{feature.title}</h3>
              <p className="text-xs leading-relaxed text-white/50">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
