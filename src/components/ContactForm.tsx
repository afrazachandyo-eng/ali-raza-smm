import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle2, User, Building2, Mail, Phone, DollarSign, Globe2, MessageSquare, Sparkles, Zap, ArrowRight } from 'lucide-react';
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
      <section id="contact" className="py-32 bg-bg-main">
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
    <section id="contact" className="py-32 bg-bg-main relative pt-24">
      <div className="absolute top-0 right-0 w-full h-[600px] bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.05),_transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-brand-blue font-display font-bold uppercase tracking-[0.4em] text-[10px] mb-4"
            >
              Partner Inquiry
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 tracking-tighter leading-tight">
              Scale Your <br />
              <span className="text-text-muted">Digital</span> <br />
              Legacy.
            </h2>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeField}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-8 rounded-[2rem] glass border border-white/[0.05] mb-12 min-h-[120px] flex items-center"
              >
                <div className="flex items-start space-x-5">
                  <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-brand-blue" />
                  </div>
                  <p className="text-text-secondary font-medium italic leading-relaxed text-lg">
                    "{guideMessages[activeField] || guideMessages.default}"
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 opacity-60">
              {[
                { icon: CheckCircle2, text: 'Custom Strategy Roadmap' },
                { icon: CheckCircle2, text: 'Direct Access Support' },
                { icon: CheckCircle2, text: 'Cinematic Production' },
                { icon: CheckCircle2, text: 'Scale Acceleration' }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-white text-sm font-bold">
                  <item.icon className="w-4 h-4 text-brand-blue" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 md:p-14 rounded-[3rem] glass border border-white/[0.05] shadow-2xl"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                   <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-3 px-1">Full Name</label>
                   <div className="relative">
                      <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                      <input 
                        {...register('fullName', { required: true })}
                        onFocus={() => handleFocus('fullName')}
                        onBlur={() => handleFocus('default')}
                        className={cn(
                          "w-full bg-white/[0.03] border border-white/[0.05] rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all duration-500",
                          errors.fullName && "border-red-500/30"
                        )}
                        placeholder="e.g. John Doe"
                      />
                   </div>
                </div>
                <div>
                   <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-3 px-1">Organization</label>
                   <div className="relative">
                      <Building2 className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                      <input 
                        {...register('companyName')}
                        onFocus={() => handleFocus('companyName')}
                        onBlur={() => handleFocus('default')}
                        className="w-full bg-white/[0.03] border border-white/[0.05] rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all duration-500"
                        placeholder="Brand or Agency"
                      />
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                   <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-3 px-1">Email</label>
                   <div className="relative">
                      <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                      <input 
                        {...register('email', { required: true })}
                        onFocus={() => handleFocus('email')}
                        onBlur={() => handleFocus('default')}
                        type="email"
                        className={cn(
                          "w-full bg-white/[0.03] border border-white/[0.05] rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all duration-500",
                          errors.email && "border-red-500/30"
                        )}
                        placeholder="john@studio.com"
                      />
                   </div>
                </div>
                <div>
                   <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-3 px-1">Contact Number</label>
                   <div className="relative">
                      <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                      <input 
                        {...register('phoneNumber')}
                        onFocus={() => handleFocus('phoneNumber')}
                        onBlur={() => handleFocus('default')}
                        className="w-full bg-white/[0.03] border border-white/[0.05] rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all duration-500"
                        placeholder="+1 (555) 000-0000"
                      />
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-3 px-1">Growth Path</label>
                  <div className="relative">
                      <Zap className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                      <select 
                        {...register('service')}
                        onFocus={() => handleFocus('service')}
                        onBlur={() => handleFocus('default')}
                        className="w-full bg-white/[0.03] border border-white/[0.05] rounded-2xl py-5 pl-14 pr-12 text-white text-sm focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all duration-500 appearance-none cursor-pointer"
                      >
                        <option className="bg-bg-main" value="">Select Service...</option>
                        <option className="bg-bg-main" value="social-management">Full Ecosystem Management</option>
                        <option className="bg-bg-main" value="short-form">Cinematic Short-Form Production</option>
                        <option className="bg-bg-main" value="strategy">Scale Architecture & Strategy</option>
                        <option className="bg-bg-main" value="branding">Visual Identity & Authority</option>
                      </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-3 px-1">Engagement Scale</label>
                  <div className="relative">
                      <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                      <select 
                        {...register('budgetRange')}
                        onFocus={() => handleFocus('budgetRange')}
                        onBlur={() => handleFocus('default')}
                        className="w-full bg-white/[0.03] border border-white/[0.05] rounded-2xl py-5 pl-14 pr-12 text-white text-sm focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all duration-500 appearance-none cursor-pointer"
                      >
                        <option className="bg-bg-main" value="">Select monthly scale...</option>
                        <option className="bg-bg-main" value="100-300">$100 - $300 (Starter)</option>
                        <option className="bg-bg-main" value="300-1k">$300 - $1,000 (Accelerator)</option>
                        <option className="bg-bg-main" value="1k-3k">$1,000 - $3,000 (Elite)</option>
                        <option className="bg-bg-main" value="3k+">$3,000+ (Enterprise)</option>
                      </select>
                  </div>
                </div>
              </div>

              <div>
                 <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-3 px-1">Project Ambitions</label>
                 <div className="relative">
                    <MessageSquare className="absolute left-6 top-6 w-4 h-4 text-text-muted" />
                    <textarea 
                      {...register('monthlyGoals')}
                      onFocus={() => handleFocus('monthlyGoals')}
                      onBlur={() => handleFocus('default')}
                      className="w-full bg-white/[0.03] border border-white/[0.05] rounded-2xl py-6 pl-14 pr-6 text-white text-sm focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all duration-500 min-h-[160px] resize-none"
                      placeholder="Describe your current state and target legacy..."
                    />
                 </div>
              </div>

              <motion.button
                whileHover={{ scale: isSubmitting ? 1 : 1.01, y: -2 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                disabled={isSubmitting}
                type="submit"
                className={cn(
                  "w-full py-6 rounded-2xl bg-white text-bg-main font-black text-lg flex items-center justify-center space-x-3 shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden relative",
                  isSubmitting && "opacity-70 cursor-not-allowed"
                )}
              >
                <span>{isSubmitting ? 'Architecting Your Order...' : 'Submit Application'}</span>
                {!isSubmitting && <Send className="w-5 h-5" />}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
