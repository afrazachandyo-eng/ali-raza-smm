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
    <section className="py-24 relative overflow-hidden bg-bg-surface">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.03),_transparent_40%)]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-3xl glass hover:bg-white/[0.05] transition-all duration-500 group"
            >
              <stat.icon className="w-6 h-6 text-brand-blue mx-auto mb-4 opacity-40 group-hover:opacity-100 transition-opacity" />
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2 tracking-tight">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center pt-16 border-t border-white/[0.05]">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-text-muted mb-12">Empowering The World's Best Creators</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-20 grayscale hover:opacity-50 transition-all duration-700">
             <div className="text-2xl font-display font-black tracking-tighter">FORBES</div>
             <div className="text-2xl font-display font-black tracking-tighter">TECHCRUNCH</div>
             <div className="text-2xl font-display font-black tracking-tighter">VOGUE</div>
             <div className="text-2xl font-display font-black tracking-tighter">NIKE</div>
             <div className="text-2xl font-display font-black tracking-tighter">REDBULL</div>
          </div>
        </div>
      </div>
    </section>
  );
}
