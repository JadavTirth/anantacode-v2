import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Layers } from './Icons';

const guarantees = [
  {
    title: 'Dedicated Engineering Ownership',
    subtitle: 'Direct Founder & Builder Access',
    Icon: Layers,
    accent: '#f43f5e',
    detail:
      'You work directly with the engineers shipping your product — transparent weekly demos, clean Git history, and zero hand-off friction.',
  },
  {
    title: 'Production-Grade Delivery',
    subtitle: 'Security & Speed From Day One',
    Icon: ShieldCheck,
    accent: '#6366f1',
    detail:
      'Every build ships with OWASP-aligned security practices, mobile-first responsiveness, and thorough QA before your launch.',
  },
  {
    title: 'Built to Scale Without Lock-In',
    subtitle: '100% Source Code Ownership',
    Icon: Zap,
    accent: '#10b981',
    detail:
      'Clean documentation, modular architecture, and zero proprietary lock-in so your product grows smoothly from MVP to enterprise scale.',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section bg-gray-50 border-t border-black/[0.04] relative overflow-hidden">
      {/* Background Glows (Left Blue, Right Red - subtle for light theme) */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ 
          background: `
            radial-gradient(circle at 10% 80%, rgba(99, 102, 241, 0.04) 0%, transparent 40%),
            radial-gradient(circle at 90% 20%, rgba(225, 29, 72, 0.04) 0%, transparent 40%)
          `
        }} />

      <div className="container-main relative z-10 max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="eyebrow">Our Commitment</span>
          <h2 className="section-title mb-4">
            Built for founders who demand results.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guarantees.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-2xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden p-[1px] shadow-card hover:shadow-card-hover border border-black/[0.04]"
            >
              {/* Static Border Layer */}
              <div className="absolute inset-0 bg-black/[0.03]" />

              {/* Animated Glowing Beam Layer */}
              <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'conic-gradient(from 90deg at 50% 50%, transparent 0%, transparent 70%, #FF3B3B 100%)',
                }}
              />

              {/* Inner Card Layer */}
              <div className="relative h-full flex flex-col justify-between p-8 rounded-[15px] z-10 bg-white">
                <div className="relative">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-6"
                    style={{
                      background: `${item.accent}15`,
                      border: `1px solid ${item.accent}30`,
                      color: item.accent,
                    }}
                  >
                    <item.Icon size={20} />
                  </div>
                  <p className="text-[15px] mb-8 leading-relaxed text-gray-600 font-medium">
                    {item.detail}
                  </p>
                </div>

                <div className="relative pt-4 border-t border-black/[0.05] mt-auto">
                  <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">{item.subtitle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
