import { motion } from 'framer-motion';
import { BarChart3, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }
  })
};

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="flex min-h-screen items-center justify-center px-6 pb-16 pt-28 text-center">
      <motion.div initial="hidden" animate="visible" className="mx-auto max-w-4xl">
        <motion.h1 variants={fadeUp} custom={0.2} className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          AI Assistant untuk <span className="text-gradient">Analisis Kebijakan</span>
          <br />
          <span className="text-white">Publik Indonesia</span>
        </motion.h1>

        <motion.p variants={fadeUp} custom={0.3} className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/50 sm:text-lg">
          Membantu masyarakat memahami regulasi, APBN, undang-undang, dan kebijakan pemerintah secara cepat, akurat, dan berbasis sumber terpercaya.
        </motion.p>

        <motion.div variants={fadeUp} custom={0.4} className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={() => navigate('/chat')}
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-policy-maroon to-policy-maroon2 px-8 py-3.5 text-sm font-semibold text-white shadow-redGlow transition hover:scale-[1.02]"
          >
            Get Started
            <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
          <a href="#features" className="glass rounded-xl px-8 py-3.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white">
            Pelajari Platform
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
