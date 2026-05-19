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
    <section id="process" className="py-32 bg-bg-main relative">
      <div className="absolute bottom-0 right-0 w-full h-1/2 bg-[radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.02),_transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-blue font-display font-bold uppercase tracking-[0.4em] text-[10px] mb-4"
          >
            The Workflow
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
            Cinematic Precision
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-[2rem] glass hover:bg-white/[0.04] border border-white/[0.05] hover:border-white/[0.1] transition-all group"
            >
              <div className="text-5xl font-display font-black text-white/[0.02] absolute top-6 right-6 group-hover:text-brand-blue/5 transition-colors">
                {step.step}
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] mb-8 flex items-center justify-center group-hover:bg-brand-blue/10 group-hover:border-brand-blue/20 transition-all duration-500">
                <step.icon className="w-5 h-5 text-brand-blue" />
              </div>
              <h3 className="text-lg font-display font-bold text-white mb-4 group-hover:text-brand-blue transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-text-muted font-medium leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
