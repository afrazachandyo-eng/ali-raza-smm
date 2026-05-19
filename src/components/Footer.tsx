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
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-4">
            <a href="#" className="text-2xl font-display font-bold tracking-tighter text-white mb-6 block">
              Ali <span className="text-brand-purple">Raza</span>
            </a>
            <div className="space-y-2 mb-8">
              <p className="text-zinc-400 text-sm font-medium">alirazachandyo@icloud.com</p>
              <p className="text-zinc-500 text-sm">Karachi, Sindh, Pakistan</p>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -5, color: '#a855f7' }}
                  className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-zinc-400 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 lg:col-offset-2">
            <h4 className="text-white font-bold mb-6">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Portfolio', 'Results'].map((item) => (
                <li key={item}>
                   <a href={`#${item.toLowerCase()}`} className="text-zinc-500 hover:text-white transition-colors text-sm font-medium flex items-center group">
                      {item}
                      <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                   </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <li key={item}>
                   <a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm font-medium">
                      {item}
                   </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-zinc-500 text-sm mb-6">Get weekly viral strategy tips delivered to your inbox.</p>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm flex-1 outline-none focus:border-brand-purple transition-all"
              />
              <button className="bg-white text-black p-3 rounded-xl hover:bg-brand-purple hover:text-white transition-all">
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-zinc-500 text-xs font-medium">
            © {new Date().getFullYear()} Ali Raza. All rights reserved.
          </div>
          <div className="text-zinc-500 text-xs font-medium flex space-x-6">
             <a href="#" className="hover:text-white transition-colors">Instagram</a>
             <a href="#" className="hover:text-white transition-colors">TikTok</a>
             <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
