import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'CEO at Lumina Beauty',
    text: "Working with Ali was the best decision for our brand. Our revenue increased by 300% in just 4 months thanks to his content strategy.",
    image: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Marcus Thorne',
    role: 'Founder of FitTrack',
    text: "The quality of the short-form content Ali produces is unmatched. We saw our first viral reel hit 5M views within two weeks.",
    image: 'https://i.pravatar.cc/150?u=marcus'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Real Estate Mogul',
    text: "Ali doesn't just manage socials; he understands the psychology of attention. My DM leads have skyrocketed since we started.",
    image: 'https://i.pravatar.cc/150?u=elena'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-purple font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Client Love
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
            Trusted By The Visionaries
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 rounded-[3rem] glass border border-white/5 relative group hover:border-white/20 transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 group-hover:text-brand-purple/20 transition-colors" />
              
              <div className="flex items-center space-x-4 mb-8">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full border-2 border-brand-purple/50 p-0.5 object-cover"
                />
                <div>
                  <div className="font-display font-bold text-white">{testimonial.name}</div>
                  <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">{testimonial.role}</div>
                </div>
              </div>

              <p className="text-zinc-300 italic text-lg leading-relaxed font-medium">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
