import { motion } from 'motion/react';
import { Search, Map, Film, Zap, Maximize2 } from 'lucide-react';

const steps = [
  {
    title: 'Discovery Call',
    desc: 'We dive deep into your brand, goals, and current social presence to identify gaps.',
    icon: Search,
    step: '01'
  },
  {
    title: 'Strategy Planning',
    desc: 'Creation of a bespoke roadmap including content pillars, aesthetics, and viral hooks.',
    icon: Map,
    step: '02'
  },
  {
    title: 'Content Production',
    desc: 'Our high-end creative team handles filming guidance and cinematic editing.',
    icon: Film,
    step: '03'
  },
  {
    title: 'Optimization',
    desc: 'Fine-tuning based on initial metrics to ensure maximum platform visibility.',
    icon: Zap,
    step: '04'
  },
  {
    title: 'Scaling & Growth',
    desc: 'Reviewing performance data to double down on what works and expand reach.',
    icon: Maximize2,
    step: '05'
  }
];

export default function Process() {
  return (
    <section className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-purple font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            The Workflow
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
            Our Elite Roadmap
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-[2.5rem] glass-dark border border-white/5 hover:bg-white/5 transition-all group"
            >
              <div className="text-5xl font-display font-black text-white/5 absolute top-6 right-6 group-hover:text-brand-purple/10 transition-colors">
                {step.step}
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:bg-brand-purple group-hover:text-white transition-all">
                <step.icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-500 font-medium leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
