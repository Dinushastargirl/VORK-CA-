import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  delay?: number;
}

export function FeatureCard({ icon: Icon, title, description, className = "", delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`p-8 bg-brand-card border border-brand-border rounded-3xl group hover:border-brand-indigo/50 transition-colors ${className}`}
    >
      <div className="w-10 h-10 rounded-xl bg-brand-indigo/10 flex items-center justify-center mb-6 group-hover:bg-brand-indigo/20 transition-colors">
        <Icon className="w-5 h-5 text-brand-indigo" />
      </div>
      <h3 className="text-xl font-display font-semibold text-white mb-3 tracking-tight">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}

import { Code2, Zap, Shield, BarChart3, Cloud, Cpu } from 'lucide-react';

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] atmosphere-violet opacity-30 -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6">
            Engineered for <br className="md:hidden" /> modern performance.
          </h2>
          <p className="max-w-xl mx-auto text-gray-400">
            Nova provides the tools you need to build, scale, and monitor 
            applications with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <FeatureCard 
            icon={Code2}
            title="Advanced API Access"
            description="Fully typed TypeScript SDKs and RESTful APIs for seamless integration into your existing workflows."
            className="md:col-span-8"
            delay={0.1}
          />
          <FeatureCard 
            icon={Zap}
            title="Blazing Fast"
            description="Sub-millisecond latency for real-time monitoring and global data synchronization."
            className="md:col-span-4"
            delay={0.2}
          />
          <FeatureCard 
            icon={BarChart3}
            title="Real-time Analytics"
            description="Interactive dashboards with customizable metrics and automated reporting tools."
            className="md:col-span-4"
            delay={0.3}
          />
          <FeatureCard 
            icon={Shield}
            title="Enterprise Security"
            description="Bank-grade encryption, SOC2 Type II compliance, and detailed audit logs for full transparency."
            className="md:col-span-8"
            delay={0.4}
          />
          <FeatureCard 
            icon={Cloud}
            title="Global Infrastructure"
            description="Distributed edge network ensuring low-latency access for users anywhere in the world."
            className="md:col-span-6"
            delay={0.5}
          />
          <FeatureCard 
            icon={Cpu}
            title="Compute at Ease"
            description="Scale resources dynamically based on demand with our serverless architecture."
            className="md:col-span-6"
            delay={0.6}
          />
        </div>
      </div>
    </section>
  );
}
