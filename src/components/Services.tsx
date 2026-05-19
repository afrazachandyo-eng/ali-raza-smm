import { motion } from 'motion/react';
import { 
  Users, 
  Video, 
  Megaphone, 
  Layout, 
  Smartphone, 
  Search, 
  PenTool, 
  BarChart3, 
  TrendingUp 
} from 'lucide-react';

const services = [
  {
    title: 'Social Media Management',
    desc: 'Full-service strategy, scheduling, and community management across all platforms.',
    icon: Users,
    color: 'from-purple-500/20 to-blue-500/20'
  },
  {
    title: 'Content Strategy',
    desc: 'Bespoke roadmaps tailored to your brand identity and revenue goals.',
    icon: Layout,
    color: 'from-orange-500/20 to-red-500/20'
  },
  {
    title: 'Short Form Content',
    desc: 'Viral Reels, TikToks, and Shorts designed to stop the scroll and build authority.',
    icon: Smartphone,
    color: 'from-pink-500/20 to-rose-500/20'
  },
  {
    title: 'YouTube Growth',
    desc: 'Thumbnails, titles, and SEO that turn searchers into long-term subscribers.',
    icon: TrendingUp,
    color: 'from-red-600/20 to-orange-600/20'
  },
  {
    title: 'Instagram Growth',
    desc: 'Organic strategies focused on high engagement and high-ticket lead gen.',
    icon: Search,
    color: 'from-indigo-500/20 to-purple-500/20'
  },
  {
    title: 'Branding',
    desc: 'Visual identity and voice positioning that makes you unforgettable.',
    icon: PenTool,
    color: 'from-emerald-500/20 to-teal-500/20'
  },
  {
    title: 'Paid Advertising',
    desc: 'Highly targeted ad campaigns that deliver measurable ROI.',
    icon: Megaphone,
    color: 'from-blue-600/20 to-cyan-600/20'
  },
  {
    title: 'Viral Content Strategy',
    desc: 'Data-driven ideation for content that consistently hits the Explore page.',
    icon: BarChart3,
    color: 'from-violet-500/20 to-fuchsia-500/20'
  },
  {
    title: 'Video Editing',
    desc: 'Professional-grade editing with cinematic sound design and dynamics.',
    icon: Video,
    color: 'from-yellow-500/20 to-amber-500/20'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-brand-purple font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Our Expertise
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight">
            Comprehensive Growth Solutions
          </h2>
          <p className="text-zinc-500 max-w-2xl text-lg font-medium">
            We don't just manage accounts; we build digital ecosystems that generate 
            consistent growth and scalable revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-[2.5rem] glass-dark border border-white/5 hover:border-white/20 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-br ${service.color} rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl glass mb-6 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-4 group-hover:text-brand-purple transition-colors">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
