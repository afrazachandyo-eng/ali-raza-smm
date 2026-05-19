import { motion } from 'motion/react';
import { Users, Play, Globe, Zap } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const stats = [
  { label: 'Views Generated', value: 50, suffix: 'M+', icon: Play },
  { label: 'Projects Completed', value: 100, suffix: '+', icon: Zap },
  { label: 'Organic Reach', value: 10, suffix: 'M+', icon: Globe },
  { label: 'Videos Edited', value: 500, suffix: '+', icon: Users },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Trust() {
  return (
    <section className="py-24 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-[2rem] glass-dark border border-white/5 hover:border-white/10 transition-colors"
            >
              <stat.icon className="w-8 h-8 text-brand-purple mx-auto mb-4 opacity-50" />
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500 mb-10">Trusted By Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 invert">
             {/* Mock client logos */}
             <div className="text-2xl font-black italic tracking-tighter">FORBES</div>
             <div className="text-2xl font-black italic tracking-tighter">TECHCRUNCH</div>
             <div className="text-2xl font-black italic tracking-tighter">VOGUE</div>
             <div className="text-2xl font-black italic tracking-tighter">NIKE</div>
             <div className="text-2xl font-black italic tracking-tighter">REDBULL</div>
          </div>
        </div>
      </div>
    </section>
  );
}
