import { motion } from 'motion/react';
import { Instagram, Youtube, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com', name: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com', name: 'YouTube' },
  { icon: Linkedin, href: 'https://linkedin.com', name: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', name: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="bg-bg-main pt-32 pb-12 border-t border-white/[0.05] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-blue/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-4">
            <div className="flex items-center space-x-3 mb-8 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                 <span className="text-bg-main font-display font-black text-xl">A</span>
              </div>
              <span className="text-white font-display font-bold text-xl tracking-tight">Ali Raza</span>
            </div>
            <div className="space-y-4 mb-10">
              <p className="text-text-muted text-sm leading-relaxed font-medium max-w-xs">
                Architecting cinematic growth for elite personal brands and high-ticket creative systems.
              </p>
              <div className="text-text-secondary text-sm font-bold flex items-center">
                 alirazachandyo@icloud.com
              </div>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -5, backgroundColor: 'rgba(59,130,246,0.1)', borderColor: 'rgba(59,130,246,0.2)', color: '#3b82f6' }}
                  className="w-10 h-10 rounded-xl glass border border-white/[0.05] flex items-center justify-center text-text-muted transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 lg:col-start-6">
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.3em] mb-8">Ecosystem</h4>
            <ul className="space-y-4">
              {['Services', 'Portfolio', 'Process', 'Results'].map((item) => (
                <li key={item}>
                   <a href={`#${item.toLowerCase()}`} className="text-text-muted hover:text-brand-blue transition-colors text-sm font-medium flex items-center group">
                      {item}
                      <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
                   </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.3em] mb-8">Legal</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                   <a href="#" className="text-text-muted hover:text-brand-blue transition-colors text-sm font-medium">
                      {item}
                   </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-start-10">
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.3em] mb-8">Newsletter</h4>
            <p className="text-text-muted text-sm mb-8 font-medium">Weekly insights into attention psychology and viral production.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Secure your access" 
                className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-4 text-sm text-white outline-none focus:border-brand-blue focus:bg-white/[0.05] transition-all duration-500 placeholder:text-white/10"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-bg-main p-2.5 rounded-lg hover:scale-105 active:scale-95 transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/[0.03] flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <div className="text-text-muted text-[10px] font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Ali Raza Strategy. Created with Excellence.
          </div>
          <div className="text-text-muted text-[10px] font-bold uppercase tracking-[0.2em] flex space-x-8">
             <a href="#" className="hover:text-brand-blue transition-colors">Instagram</a>
             <a href="#" className="hover:text-brand-blue transition-colors">TikTok</a>
             <a href="#" className="hover:text-brand-blue transition-colors">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
