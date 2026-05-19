import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Target, Zap, MousePointer2, TrendingUp } from 'lucide-react';

const data = [
  { name: 'Week 1', value: 4000 },
  { name: 'Week 2', value: 3000 },
  { name: 'Week 3', value: 2000 },
  { name: 'Week 4', value: 2780 },
  { name: 'Week 5', value: 1890 },
  { name: 'Week 6', value: 2390 },
  { name: 'Week 7', value: 3490 },
  { name: 'Week 8', value: 5000 },
  { name: 'Week 9', value: 6500 },
  { name: 'Week 10', value: 8000 },
  { name: 'Week 11', value: 12000 },
  { name: 'Week 12', value: 15000 },
];

export default function Results() {
  return (
    <section id="results" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-brand-purple)_0%,_transparent_70%)] opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-purple font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Proof of Performance
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
            The Data Behind The Success
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Chart Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 p-8 rounded-[3rem] glass-dark border border-white/5"
          >
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Audience Growth Aggregation</h3>
                <p className="text-sm text-zinc-500">Averaged across 12-week intensive campaigns</p>
              </div>
              <div className="flex items-center space-x-2 text-emerald-400 font-bold bg-emerald-400/10 px-3 py-1.5 rounded-full text-xs">
                <TrendingUp className="w-3 h-3" />
                <span>+315% Avg</span>
              </div>
            </div>

            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-brand-purple)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-brand-purple)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="name" 
                    stroke="rgba(255,255,255,0.3)" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis hiedden hide />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0,0,0,0.8)', 
                      borderColor: 'rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      color: '#fff'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="var(--color-brand-purple)" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Stats Column */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-[2.5rem] glass-dark border border-white/5 flex items-center space-x-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-purple/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-brand-purple" />
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-white">94%</div>
                <div className="text-sm text-zinc-500 font-medium">Retention Rate</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-[2.5rem] glass-dark border border-white/5 flex items-center space-x-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-blue/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-brand-blue" />
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-white">2.1s</div>
                <div className="text-sm text-zinc-500 font-medium">Avg Watch Time Increase</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="p-8 rounded-[2.5rem] glass-dark border border-white/5 flex items-center space-x-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center">
                <MousePointer2 className="w-6 h-6 text-pink-500" />
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-white">12.5%</div>
                <div className="text-sm text-zinc-500 font-medium">Conversion Rate Bound</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
