import { motion } from 'motion/react';
import { TrendingUp, Instagram, Youtube, Sparkles, ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12">
      {/* Background Cinematic Lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[140px] animate-pulse hidden lg:block" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[140px] animate-pulse delay-700 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-white/10 glass mb-6 md:mb-8">
            <Sparkles className="w-4 h-4 text-brand-blue" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">High-Ticket Growth Partner</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight leading-[1.1] md:leading-[1] text-white mb-6 md:mb-8">
            Scale Your Brand <br className="hidden sm:block" /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-blue to-white bg-[length:200%_auto] animate-gradient">With Cinematic Strategy</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-base md:text-xl text-text-secondary font-medium mb-8 md:mb-10 leading-relaxed">
            We don't just post content. We build ecosystems of attention that convert strangers into loyal clients through high-end production and data-driven strategy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.a
              href="#portfolio"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-10 py-5 rounded-xl bg-white text-bg-main font-bold flex items-center justify-center space-x-2 group transition-all cursor-pointer shadow-xl shadow-white/5"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-10 py-5 rounded-xl bg-bg-surface border border-white/10 text-white font-bold backdrop-blur-md hover:bg-bg-card transition-all cursor-pointer shadow-xl"
            >
              Partner With Us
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
