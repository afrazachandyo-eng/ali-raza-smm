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
    <section id="portfolio" className="py-24 md:py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 space-y-6 md:space-y-0">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-brand-purple font-display font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4"
            >
              Case Studies
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight leading-tight">
              Selected Impact & Results
            </h2>
          </div>
          <motion.div
             whileHover={{ scale: 1.05 }}
             className="text-zinc-500 font-medium flex items-center space-x-2 cursor-pointer group w-fit"
          >
            <span className="text-sm md:text-base">View All Projects</span>
            <ExternalLink className="w-4 h-4 group-hover:text-white transition-colors" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group glass-dark rounded-[2.5rem] md:rounded-[3rem] border border-white/5 overflow-hidden hover:border-white/20 transition-all duration-700"
            >
              <div className="relative h-64 md:h-80 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover md:group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute top-4 md:top-6 left-4 md:left-6 z-20">
                  <div className={`px-3 md:px-4 py-1 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-white ${project.color}`}>
                    {project.category}
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-10 relative">
                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-6 md:mb-8 leading-tight group-hover:text-brand-purple transition-colors">
                  {project.title}
                </h3>

                <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
                  <div className="p-2 md:p-3 rounded-xl md:rounded-2xl glass-dark border border-white/5 text-center">
                    <TrendingUp className="w-3 md:w-4 h-3 md:h-4 text-brand-purple mx-auto mb-1 md:mb-2" />
                    <div className="text-[8px] md:text-[10px] text-zinc-500 font-bold uppercase mb-1">Growth</div>
                    <div className="text-[10px] md:text-xs font-black text-white">{project.growth}</div>
                  </div>
                  <div className="p-2 md:p-3 rounded-xl md:rounded-2xl glass-dark border border-white/5 text-center">
                    <Users className="w-3 md:w-4 h-3 md:h-4 text-brand-blue mx-auto mb-1 md:mb-2" />
                    <div className="text-[8px] md:text-[10px] text-zinc-500 font-bold uppercase mb-1">Reach</div>
                    <div className="text-[10px] md:text-xs font-black text-white">{project.reach}</div>
                  </div>
                  <div className="p-2 md:p-3 rounded-xl md:rounded-2xl glass-dark border border-white/5 text-center">
                    <Heart className="w-3 md:w-4 h-3 md:h-4 text-red-500 mx-auto mb-1 md:mb-2" />
                    <div className="text-[8px] md:text-[10px] text-zinc-500 font-bold uppercase mb-1">Eng.</div>
                    <div className="text-[10px] md:text-xs font-black text-white">{project.engagement}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-5 md:pt-6 border-t border-white/5">
                  <div className="flex -space-x-1.5 md:-space-x-2">
                    <div className="w-6 md:w-8 h-6 md:h-8 rounded-full border-2 border-zinc-900 bg-zinc-800" />
                    <div className="w-6 md:w-8 h-6 md:h-8 rounded-full border-2 border-zinc-900 bg-zinc-700" />
                    <div className="w-6 md:w-8 h-6 md:h-8 rounded-full border-2 border-zinc-900 bg-zinc-600 flex items-center justify-center text-[7px] md:text-[8px] font-bold">
                       +50
                    </div>
                  </div>
                  <button className="p-2 md:p-3 rounded-full glass hover:bg-white/10 transition-colors cursor-pointer">
                    <Share2 className="w-3 md:w-4 h-3 md:h-4 text-white" />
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
