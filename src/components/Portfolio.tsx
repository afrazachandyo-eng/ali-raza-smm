import { motion } from 'motion/react';
import { ExternalLink, TrendingUp, Users, Heart, Share2 } from 'lucide-react';

const projects = [
  {
    title: 'E-commerce Brand Transformation',
    category: 'Full Management',
    growth: '+420%',
    reach: '2.4M',
    engagement: '18.5%',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800',
    color: 'bg-purple-500'
  },
  {
    title: 'SaaS Viral Reel Campaign',
    category: 'Content Strategy',
    growth: '+12M Views',
    reach: '8.1M',
    engagement: '12.2%',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800',
    color: 'bg-blue-500'
  },
  {
    title: 'Personal Brand Scaling',
    category: 'Paid Advertising',
    growth: '10k to 150k+',
    reach: '4.5M',
    engagement: '7.8%',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    color: 'bg-emerald-500'
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 space-y-6 md:space-y-0">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-brand-blue font-display font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4"
            >
              Case Studies
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight leading-tight">
              Selected Impact
            </h2>
          </div>
          <motion.div
             whileHover={{ scale: 1.05 }}
             className="text-text-muted font-medium flex items-center space-x-2 cursor-pointer group w-fit hover:text-white transition-colors"
          >
            <span className="text-sm md:text-base">View Archive</span>
            <ExternalLink className="w-4 h-4 transition-colors" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group glass-card rounded-[2rem] overflow-hidden hover:bg-bg-card transition-all duration-700 border border-white/[0.05] hover:border-white/[0.1]"
            >
              <div className="relative h-64 md:h-72 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-bg-surface/90 to-transparent z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute top-4 md:top-6 left-4 md:left-6 z-20">
                  <div className="px-3 md:px-4 py-1.5 rounded-lg text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md bg-white/10 border border-white/10">
                    {project.category}
                  </div>
                </div>
              </div>

              <div className="p-8 relative z-20 -mt-8">
                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-6 leading-tight group-hover:text-brand-blue transition-colors">
                  {project.title}
                </h3>

                <div className="grid grid-cols-3 gap-3 mb-8">
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-center">
                    <TrendingUp className="w-4 h-4 text-brand-blue mx-auto mb-2 opacity-50" />
                    <div className="text-[8px] text-text-muted font-bold uppercase mb-1">Growth</div>
                    <div className="text-[10px] md:text-xs font-bold text-white">{project.growth}</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-center">
                    <Users className="w-4 h-4 text-brand-purple mx-auto mb-2 opacity-50" />
                    <div className="text-[8px] text-text-muted font-bold uppercase mb-1">Reach</div>
                    <div className="text-[10px] md:text-xs font-bold text-white">{project.reach}</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-center">
                    <Heart className="w-4 h-4 text-brand-cyan mx-auto mb-2 opacity-50" />
                    <div className="text-[8px] text-text-muted font-bold uppercase mb-1">Eng.</div>
                    <div className="text-[10px] md:text-xs font-bold text-white">{project.engagement}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-white/[0.05]">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full border-2 border-bg-surface bg-slate-800" />
                    <div className="w-8 h-8 rounded-full border-2 border-bg-surface bg-slate-700" />
                    <div className="w-8 h-8 rounded-full border-2 border-bg-surface bg-slate-600 flex items-center justify-center text-[7px] font-bold">
                       +50
                    </div>
                  </div>
                  <button className="p-2 md:p-3 rounded-xl glass hover:bg-white/10 transition-colors cursor-pointer text-text-muted hover:text-white">
                    <Share2 className="w-3 md:w-4 h-3 md:h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
