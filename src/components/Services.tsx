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
    <section id="services" className="py-32 bg-bg-main relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.03),_transparent_40%)]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-blue font-display font-bold uppercase tracking-[0.4em] text-[10px] mb-4"
          >
            Digital Ecosystems
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight mb-6">
            Engineered For Impact
          </h2>
          <p className="text-text-secondary max-w-2xl text-lg font-medium">
            We don't just manage accounts. We architect digital presences that command respect and drive high-ticket conversions.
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
              className="group relative p-8 rounded-[2rem] glass hover:bg-white/[0.04] transition-all duration-500 cursor-pointer border border-white/[0.05] hover:border-white/[0.1]"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] mb-8 flex items-center justify-center group-hover:bg-brand-blue/10 group-hover:border-brand-blue/20 transition-all duration-500">
                  <service.icon className="w-5 h-5 text-brand-blue" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-4 group-hover:text-brand-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed font-medium">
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
