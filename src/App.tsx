import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { MessageCircle, ChevronUp } from 'lucide-react';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 800);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName) || target.closest('.cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-black min-h-screen selection:bg-brand-purple selection:text-white overflow-hidden">
      {/* Premium Animated Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-purple pointer-events-none z-[9999] hidden lg:block mix-blend-difference"
        animate={{
          x: mousePos.x - 16,
          y: mousePos.y - 16,
          scale: isHovering ? 2 : 1,
          backgroundColor: isHovering ? 'rgba(168, 85, 247, 0.4)' : 'transparent',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <Trust />
        <Services />
        <Portfolio />
        <Results />
        <Testimonials />
        <Process />
        <ContactForm />
      </main>

      <Footer />

      {/* Action Buttons Container */}
      <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[40] flex flex-col items-center space-y-4">
        {/* Scroll Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              onClick={scrollToTop}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full glass-dark border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp */}
        <motion.a
          href="https://wa.me/923334503264"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.1, rotate: 12 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-emerald-500 shadow-2xl shadow-emerald-500/20 flex items-center justify-center group cursor-pointer"
        >
          <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white group-hover:scale-110 transition-transform" />
          <div className="absolute right-20 bg-white text-black px-4 py-2 rounded-xl text-sm font-bold opacity-0 lg:group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap hidden lg:block">
            Let's talk on WhatsApp!
          </div>
        </motion.a>
      </div>

      {/* Ambient Background Audio Visual Effect (Visual Only) */}
      <div className="fixed bottom-0 left-0 p-10 z-40 hidden md:block">
        <div className="flex items-end space-x-1 h-6">
          {[0.4, 0.8, 0.5, 0.9, 0.3, 0.7, 0.4].map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [`${h * 20}%`, `${h * 100}%`, `${h * 20}%`] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1 }}
              className="w-1 bg-brand-purple/40 rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
