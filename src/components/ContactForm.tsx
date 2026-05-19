import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle2, User, Building2, Mail, Phone, DollarSign, Globe2, MessageSquare, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

type FormValues = {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  service: string;
  budgetRange: string;
  monthlyGoals: string;
  socialLinks: string;
};

const guideMessages: Record<string, string> = {
  fullName: "Great to meet you! Let's start with your name.",
  companyName: "Building a brand or a business? Tell us the name.",
  email: "We'll send your custom strategy roadmap here.",
  phoneNumber: "For a quick discovery call via WhatsApp.",
  service: "Which growth lever should we pull first?",
  budgetRange: "This helps us tailor the production scale to your needs.",
  socialLinks: "We'll perform a free audit of your current presence.",
  monthlyGoals: "The more detail you give, the better we can scale you.",
  default: "Let's build something exceptional together."
};

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeField, setActiveField] = useState<string>('default');
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/mqejadby', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert('Something went wrong. Please try again or contact us via WhatsApp.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Network error. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFocus = (name: string) => setActiveField(name);

  if (isSubmitted) {
    return (
      <section id="contact" className="py-32 bg-black">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-16 rounded-[4rem] glass border border-emerald-500/20"
          >
            <CheckCircle2 className="w-20 h-20 text-emerald-500 mx-auto mb-8 animate-bounce" />
            <h2 className="text-4xl font-display font-bold text-white mb-4">Application Received!</h2>
            <p className="text-zinc-400 text-lg mb-8">
              Thank you for choosing Ali Raza. Our strategy team will review your profile 
              and reach out within 24-48 hours.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="px-8 py-4 rounded-full bg-white text-black font-bold cursor-pointer"
            >
              Back to Home
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-32 bg-black relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-brand-purple font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
            >
              Apply Now
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 tracking-tighter leading-[0.9]">
              Let’s Build <br />
              <span className="text-zinc-600">Something</span> <br />
              Exceptional.
            </h2>
            
            {/* Dynamic Message Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeField}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-6 rounded-3xl bg-brand-purple/10 border border-brand-purple/20 mb-10 min-h-[100px] flex items-center"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-purple flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-white font-medium italic leading-relaxed">
                    "{guideMessages[activeField] || guideMessages.default}"
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="space-y-6">
              {[
                { icon: CheckCircle2, text: 'Custom Growth Roadmap' },
                { icon: CheckCircle2, text: 'Direct Access to Ali Raza' },
                { icon: CheckCircle2, text: 'Weekly Strategy Calls' }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-white font-bold">
                  <item.icon className="w-5 h-5 text-brand-purple" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[3rem] glass border border-white/10 shadow-2xl shadow-brand-purple/5"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 px-4 italic">Step 1 — Full Name</label>
                   <div className="relative">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input 
                        {...register('fullName', { required: true })}
                        onFocus={() => handleFocus('fullName')}
                        onBlur={() => handleFocus('default')}
                        className={cn(
                          "w-full bg-white/5 border border-white/5 rounded-2xl py-5 md:py-4 pl-14 pr-6 text-white text-sm focus:border-brand-purple focus:ring-1 focus:ring-brand-purple outline-none transition-all duration-300",
                          errors.fullName && "border-red-500/50"
                        )}
                        placeholder="e.g. John Doe"
                      />
                   </div>
                </div>
                <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 px-4 italic">Business Name</label>
                   <div className="relative">
                      <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input 
                        {...register('companyName')}
                        onFocus={() => handleFocus('companyName')}
                        onBlur={() => handleFocus('default')}
                        className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 md:py-4 pl-14 pr-6 text-white text-sm focus:border-brand-purple focus:ring-1 focus:ring-brand-purple outline-none transition-all"
                        placeholder="Optional"
                      />
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 px-4 italic">Email Address</label>
                   <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input 
                        {...register('email', { required: true })}
                        onFocus={() => handleFocus('email')}
                        onBlur={() => handleFocus('default')}
                        type="email"
                        className={cn(
                          "w-full bg-white/5 border border-white/5 rounded-2xl py-5 md:py-4 pl-14 pr-6 text-white text-sm focus:border-brand-purple focus:ring-1 focus:ring-brand-purple outline-none transition-all",
                          errors.email && "border-red-500/50"
                        )}
                        placeholder="hello@example.com"
                      />
                   </div>
                </div>
                <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 px-4 italic">WhatsApp Number</label>
                   <div className="relative">
                      <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input 
                        {...register('phoneNumber')}
                        onFocus={() => handleFocus('phoneNumber')}
                        onBlur={() => handleFocus('default')}
                        className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 md:py-4 pl-14 pr-6 text-white text-sm focus:border-brand-purple focus:ring-1 focus:ring-brand-purple outline-none transition-all"
                        placeholder="+92..."
                      />
                   </div>
                </div>
              </div>

              <div>
                 <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 px-4 italic">Target Service</label>
                 <div className="relative">
                    <Zap className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                    <select 
                      {...register('service')}
                      onFocus={() => handleFocus('service')}
                      onBlur={() => handleFocus('default')}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 md:py-4 pl-14 pr-6 text-white text-sm focus:border-brand-purple outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option className="bg-zinc-900" value="">Choose a path...</option>
                      <option className="bg-zinc-900" value="social-management">Full Social Management</option>
                      <option className="bg-zinc-900" value="short-form">Short Form Content (Viral Reels)</option>
                      <option className="bg-zinc-900" value="strategy">Content Strategy & Consulting</option>
                      <option className="bg-zinc-900" value="branding">Brand Identity & Positioning</option>
                    </select>
                 </div>
              </div>

              <div>
                 <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 px-4 italic">Monthly Investment Range</label>
                 <div className="relative">
                    <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                    <select 
                      {...register('budgetRange')}
                      onFocus={() => handleFocus('budgetRange')}
                      onBlur={() => handleFocus('default')}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 md:py-4 pl-14 pr-6 text-white text-sm focus:border-brand-purple outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option className="bg-zinc-900" value="">Select monthly scale</option>
                      <option className="bg-zinc-900" value="100-300">$100 - $300 (Starter)</option>
                      <option className="bg-zinc-900" value="300-1k">$300 - $1,000 (Accelerator)</option>
                      <option className="bg-zinc-900" value="1k-3k">$1,000 - $3,000 (Elite)</option>
                      <option className="bg-zinc-900" value="3k+">$3,000+ (Enterprise)</option>
                    </select>
                 </div>
              </div>

              <div>
                 <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 px-4">Social Media / Website Links</label>
                 <div className="relative">
                    <Globe2 className="absolute left-4 top-4 w-4 h-4 text-zinc-600" />
                    <textarea 
                      {...register('socialLinks')}
                      onFocus={() => handleFocus('socialLinks')}
                      onBlur={() => handleFocus('default')}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-6 text-white text-sm focus:border-brand-purple outline-none transition-all min-h-[80px]"
                      placeholder="Instagram, YouTube, etc."
                    />
                 </div>
              </div>

              <div>
                 <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 px-4">Primary Project Goals</label>
                 <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-zinc-600" />
                    <textarea 
                      {...register('monthlyGoals')}
                      onFocus={() => handleFocus('monthlyGoals')}
                      onBlur={() => handleFocus('default')}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-6 text-white text-sm focus:border-brand-purple outline-none transition-all min-h-[120px]"
                      placeholder="e.g. I want to reach 100k followers and generate $10k in sales..."
                    />
                 </div>
              </div>

              <motion.button
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                disabled={isSubmitting}
                type="submit"
                className={cn(
                  "w-full py-5 rounded-2xl bg-gradient-to-r from-brand-purple to-brand-blue text-white font-bold text-lg flex items-center justify-center space-x-3 shadow-xl shadow-brand-purple/20 hover:shadow-brand-purple/40 transition-all duration-500 cursor-pointer",
                  isSubmitting && "opacity-70 cursor-not-allowed"
                )}
              >
                <span>{isSubmitting ? 'Processing Application...' : 'Submit Application'}</span>
                {!isSubmitting && <Send className="w-5 h-5" />}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
