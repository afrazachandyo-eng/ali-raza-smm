import { motion } from 'motion/react';
import { TrendingUp, Instagram, Youtube, Sparkles, ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12">
      {/* Background Cinematic Lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] animate-pulse hidden lg:block" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px] animate-pulse delay-700 hidden lg:block" />
      
      {/* Floating Elements - Only visible on medium screens and up */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 left-[10%] hidden xl:block"
      >
        <div className="glass p-4 rounded-2xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center">
            <Instagram className="w-5 h-5 text-pink-500" />
          </div>
          <div>
            <div className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">Engagement</div>
            <div className="text-sm font-bold text-white">+142% </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-40 right-[10%] hidden xl:block"
      >
        <div className="glass p-4 rounded-2xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
            <Youtube className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <div className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">Monthly Views</div>
            <div className="text-sm font-bold text-white">5.2M+</div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-white/10 glass-dark mb-6 md:mb-8">
            <Sparkles className="w-4 h-4 text-brand-purple" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Award Winning Strategy</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight leading-[1.1] md:leading-[0.9] text-white mb-6 md:mb-8">
            I Help Brands <br className="hidden sm:block" /> Turn <span className="sm:hidden">Attention</span>
            <span className="hidden sm:inline text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-blue to-brand-purple bg-[length:200%_auto] animate-gradient">Attention Into Revenue</span>
            <div className="sm:hidden text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-blue to-brand-purple bg-[length:200%_auto] animate-gradient">Into Revenue</div>
          </h1>
          
          <p className="max-w-2xl mx-auto text-base md:text-xl text-zinc-400 font-medium mb-8 md:mb-10 leading-relaxed">
            Stop posting, start growing. We craft cinematic social media strategies that dominate 
            the algorithm and convert followers into high-ticket clients.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.a
              href="#portfolio"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-black font-bold flex items-center justify-center space-x-2 group transition-all cursor-pointer"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl glass border-white/10 text-white font-bold hover:bg-white/10 transition-all cursor-pointer"
            >
              Start Your Project
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Scroll</span>
        <ChevronDown className="w-5 h-5 text-white" />
      </motion.div>

      {/* Hero Visual - Dashboard Mockup Component - Hidden on very small screens */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6 opacity-20 md:opacity-40 hover:opacity-100 transition-opacity duration-700 pointer-events-none"
      >
        <div className="glass-dark border-b-0 rounded-t-[2rem] md:rounded-t-[3rem] border-x border-t border-white/10 h-40 md:h-64 overflow-hidden p-4 md:p-8 pb-0">
          <div className="flex items-center justify-between mb-4 md:mb-8">
            <div className="flex space-x-2">
              <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-red-500/50" />
              <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-yellow-500/50" />
              <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="h-4 md:h-6 w-20 md:w-32 rounded-full border border-white/10 glass" />
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-6">
            <div className="h-24 md:h-40 rounded-xl md:rounded-2xl glass-dark" />
            <div className="h-24 md:h-40 rounded-xl md:rounded-2xl glass-dark" />
            <div className="h-24 md:h-40 rounded-xl md:rounded-2xl glass-dark" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
