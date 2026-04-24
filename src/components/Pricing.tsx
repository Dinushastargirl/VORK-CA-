import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Perfect for side projects and learning.',
    features: ['Up to 5 projects', 'Basic analytics', 'Community support', '1GB storage'],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$49',
    description: 'Everything you need to scale your business.',
    features: ['Unlimited projects', 'Advanced analytics', 'Priority support', '100GB storage', 'Custom domains'],
    cta: 'Start Pro Free Trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Bespoke solutions for large organizations.',
    features: ['Dedicated infrastructure', 'SLA guarantees', '24/7 dedicated support', 'Unlimited storage', 'SSO/SAML'],
    cta: 'Contact Sales',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6">
            Simple, transparent pricing.
          </h2>
          <p className="max-w-xl mx-auto text-gray-400">
            Choose the plan that's right for you. Change or cancel at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                tier.featured 
                  ? 'bg-brand-indigo/5 border-brand-indigo lg:scale-105 z-10' 
                  : 'bg-brand-card border-brand-border'
              }`}
            >
              {tier.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-indigo text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-display font-semibold text-white mb-2">{tier.name}</h3>
                <div className="text-4xl font-bold text-white mb-4 tracking-tight">{tier.price}</div>
                <p className="text-gray-400 text-sm">{tier.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-brand-indigo flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  tier.featured 
                    ? 'bg-brand-indigo text-white hover:bg-brand-indigo/90 shadow-[0_0_20px_rgba(99,102,241,0.3)]' 
                    : 'bg-white text-black hover:bg-gray-200'
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
