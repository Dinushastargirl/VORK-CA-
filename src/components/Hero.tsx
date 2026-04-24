import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';

const logos = [
  { name: 'Vercel', width: 100 },
  { name: 'Linear', width: 100 },
  { name: 'Supabase', width: 110 },
  { name: 'Stripe', width: 90 },
  { name: 'GitHub', width: 90 },
];

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 atmosphere-indigo opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full glass mb-8"
        >
          <span className="flex w-2 h-2 rounded-full bg-brand-indigo animate-pulse" />
          <span className="text-gray-400">Nova 2.0 is now live</span>
          <ChevronRight className="w-3 h-3 text-gray-400" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-8xl font-display font-bold tracking-tighter text-gradient mb-8 leading-[1.1]"
        >
          Build for the future <br className="hidden md:block" /> with Nova.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-12"
        >
          The all-in-one platform for modern application performance monitoring, 
          real-time analytics, and incident response management.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24"
        >
          <button id="get-started-hero" className="flex items-center gap-2 px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all group">
            Get Started free
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button id="book-demo-hero" className="px-8 py-3 glass text-white font-semibold rounded-full hover:bg-brand-card transition-all">
            Book a demo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="pt-20 border-t border-brand-border/50"
        >
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-10 font-semibold">
            Trusted by industry leading engineering teams
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 grayscale opacity-50">
            {logos.map((logo) => (
              <div key={logo.name} className="flex items-center justify-center font-bold text-2xl text-white tracking-tighter">
                {logo.name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
