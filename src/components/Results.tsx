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
    <section id="results" className="py-32 bg-bg-main relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.02)_0%,_transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-blue font-display font-bold uppercase tracking-[0.4em] text-[10px] mb-4"
          >
            Performance Metrics
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
            The Data Behind The Impact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Chart Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 p-8 md:p-12 rounded-[2.5rem] glass hover:bg-white/[0.02] transition-colors border border-white/[0.05]"
          >
            <div className="flex items-center justify-between mb-12">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Growth Aggregation</h3>
                <p className="text-sm text-text-muted">Metrics averaged across partner portfolios</p>
              </div>
              <div className="flex items-center space-x-2 text-brand-blue font-bold bg-brand-blue/10 px-4 py-2 rounded-xl text-xs border border-brand-blue/20">
                <TrendingUp className="w-3 h-3" />
                <span>+315% CAGR</span>
              </div>
            </div>

            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                  <XAxis 
                    dataKey="name" 
                    stroke="rgba(255,255,255,0.2)" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#111827', 
                      borderColor: 'rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Stats Column */}
          <div className="lg:col-span-4 space-y-6">
            {[
              { label: 'Retention Rate', value: '94%', icon: Target, color: 'text-brand-blue', bg: 'bg-brand-blue/10' },
              { label: 'Watch Time Gain', value: '2.1s', icon: Zap, color: 'text-brand-purple', bg: 'bg-brand-purple/10' },
              { label: 'Conversion Bound', value: '12.5%', icon: MousePointer2, color: 'text-brand-cyan', bg: 'bg-brand-cyan/10' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-[2rem] glass hover:bg-white/[0.04] border border-white/[0.05] transition-all flex items-center space-x-6"
              >
                <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-white tracking-tight">{stat.value}</div>
                  <div className="text-sm text-text-muted font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
