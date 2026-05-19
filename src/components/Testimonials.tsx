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
    <section id="testimonials" className="py-32 bg-bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.02),_transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-blue font-display font-bold uppercase tracking-[0.4em] text-[10px] mb-4"
          >
            Partner Feedback
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
            Voices of Impact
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
              className="p-10 rounded-[2.5rem] glass hover:bg-white/[0.04] transition-all duration-500 border border-white/[0.05] group"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-white/[0.03] group-hover:text-brand-blue/10 transition-colors" />
              
              <div className="flex items-center space-x-4 mb-8">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full border-2 border-white/10 p-0.5 object-cover"
                />
                <div>
                  <div className="font-display font-bold text-white transition-colors group-hover:text-brand-blue">{testimonial.name}</div>
                  <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest">{testimonial.role}</div>
                </div>
              </div>

              <p className="text-text-secondary text-lg font-medium leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
