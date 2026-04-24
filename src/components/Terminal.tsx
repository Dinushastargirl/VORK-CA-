import { motion } from 'motion/react';

export default function Terminal() {
  const codeSnippet = `{
  "status": "success",
  "data": {
    "latency": "14ms",
    "throughput": "1.2GB/s",
    "uptime": "99.999%",
    "security": "verified",
    "nodes": [
      { "id": "nova-sf-01", "region": "us-west-1" },
      { "id": "nova-ld-02", "region": "eu-west-2" }
    ]
  }
}`;

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-[#050505] border border-brand-border overflow-hidden terminal-glow"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-brand-border bg-brand-card">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase font-semibold">
                nova cli — v2.0.4
              </div>
              <div className="w-12" /> {/* spacer */}
            </div>
            
            {/* Body */}
            <div className="p-8 font-mono text-sm leading-relaxed">
              <div className="flex gap-4 mb-4">
                <span className="text-brand-indigo select-none">$</span>
                <span className="text-white">nova status --region=all</span>
              </div>
              <div className="text-brand-violet font-medium animate-pulse mb-4">
                Fetching global system metrics...
              </div>
              <pre className="text-gray-400">
                <code>{codeSnippet}</code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
