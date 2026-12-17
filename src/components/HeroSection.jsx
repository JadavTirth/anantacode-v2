import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WORDS = [
  'MVP Development',
  'SaaS Engineering',
  'AI Automation',
  'Conversion-Focused Design',
  'Startup Scaling',
  'Secure Infrastructure'
];

/* ── Floating particles ──────────────── */
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
  opacity: Math.random() * 0.4 + 0.1,
}));

/* ── Tech floating pills ─────────────── */
const PILLS = [
  { label: 'React', x: 8, y: 20, delay: 0 },
  { label: 'Next.js', x: 82, y: 15, delay: 0.5 },
  { label: 'Node.js', x: 5, y: 60, delay: 1 },
  { label: 'AWS', x: 85, y: 65, delay: 1.5 },
  { label: 'Docker', x: 75, y: 40, delay: 0.8 },
  { label: 'TypeScript', x: 12, y: 80, delay: 1.2 },
];

export default function HeroSection({ onCtaClick }) {
  const [wordIdx, setWordIdx] = useState(0);
  const canvasRef = useRef(null);

  /* ── Word Rotator Cycle ── */
  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % WORDS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  /* ── Animated canvas mesh with mouse interaction ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let mouse = { x: null, y: null };

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const DOTS = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.5 + 0.5,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      DOTS.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,59,59,0.35)';
        ctx.fill();
      });

      // Draw lines to mouse cursor
      if (mouse.x !== null && mouse.y !== null) {
        DOTS.forEach(d => {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 155) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255,59,59,${0.25 * (1 - dist / 155)})`;
            ctx.lineWidth = 0.75;
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        });
      }

      // Connect nearby dots
      for (let i = 0; i < DOTS.length; i++) {
        for (let j = i + 1; j < DOTS.length; j++) {
          const dx = DOTS[i].x - DOTS[j].x;
          const dy = DOTS[i].y - DOTS[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255,59,59,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(DOTS[i].x, DOTS[i].y);
            ctx.lineTo(DOTS[j].x, DOTS[j].y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen md:h-screen flex flex-col justify-center overflow-hidden pt-24 pb-12 md:py-20"
      style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #110505 50%, #0f0a00 100%)' }}
    >
      {/* ── Canvas mesh background ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.7 }}
      />

      {/* ── Gradient blobs ── */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,59,59,0.12) 0%, transparent 70%)',
          animation: 'blobFloat 8s ease-in-out infinite'
        }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,107,0.08) 0%, transparent 70%)',
          animation: 'blobFloat 10s ease-in-out infinite reverse'
        }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,59,59,0.04) 0%, transparent 70%)' }} />

      {/* ── Floating particles ── */}
      {PARTICLES.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
            background: '#FF3B3B',
            opacity: p.opacity,
            animation: `particleFloat ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* ── Floating tech pills ── */}
      {PILLS.map((pill, i) => (
        <motion.div
          key={pill.label}
          className="absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full
                     text-xs font-bold pointer-events-none"
          style={{
            left: `${pill.x}%`, top: `${pill.y}%`,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,59,59,0.25)',
            color: 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(8px)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { delay: pill.delay + 1, duration: 0.6 },
            y: { delay: pill.delay + 1, duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <span style={{ color: '#FF3B3B' }}>◆</span>
          {pill.label}
        </motion.div>
      ))}

      {/* ── Main content ── */}
      <div className="relative container-main z-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 sm:mb-8 text-xs font-bold uppercase tracking-widest"
            style={{
              background: 'rgba(255,59,59,0.1)',
              border: '1px solid rgba(255,59,59,0.3)',
              color: '#FF6B6B',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            Available for New Projects
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-extrabold leading-tight mb-4 sm:mb-6 text-center flex flex-col items-center justify-center w-full"
            style={{ fontSize: 'clamp(1.7rem, 5.5vw, 4.2rem)', color: '#ffffff' }}
          >
            <span className="block mb-1">We Build</span>
            <div className="relative min-h-[1.35em] w-full overflow-hidden flex items-center justify-center px-2">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIdx}
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -32, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block text-center"
                  style={{
                    background: 'linear-gradient(135deg,#FF3B3B 0%,#FF8C69 50%,#FF3B3B 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {WORDS[wordIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-base sm:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.65)' }}
          >
            We help startups build scalable SaaS products & MVPs 3x faster with expert design, high-performance engineering, and enterprise-grade security.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-10 w-full max-w-md mx-auto"
          >
            <button
              onClick={onCtaClick}
              className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl font-heading font-bold text-white text-sm sm:text-base
                         transition-all duration-300 hover:-translate-y-1 whitespace-nowrap text-center"
              style={{
                background: 'linear-gradient(135deg,#FF3B3B 0%,#FF6B6B 100%)',
                boxShadow: '0 8px 32px rgba(255,59,59,0.4)',
              }}
            >
              Book Free Consultation →
            </button>
            <a
              href="#projects"
              className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl font-heading font-semibold text-sm sm:text-base text-center
                         transition-all duration-300 hover:-translate-y-1 whitespace-nowrap"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(8px)',
              }}
            >
              View Our Work
            </a>
          </motion.div>

          {/* Trust features — hidden on mobile to reduce landing clutter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hidden sm:grid grid-cols-3 gap-4 pt-6 w-full"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
          >
            {[
              { title: 'Military-Grade Security', desc: 'Enterprise-level protection built into every layer' },
              { title: 'Scalable Architecture', desc: 'Cloud-native infrastructure designed for high traffic' },
              { title: 'Lightning Fast UX', desc: 'Optimized performance for maximum conversion rates' }
            ].map((feature, i) => (
              <div 
                key={i} 
                className="group relative p-4 rounded-2xl transition-transform duration-300 hover:-translate-y-2 text-left"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {/* Red hover glow */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow: '0 0 20px rgba(255,59,59,0.15)',
                    border: '1px solid rgba(255,59,59,0.3)',
                  }}
                />
                <h3 className="text-white font-bold mb-1.5 text-xs md:text-sm">{feature.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Keyframes injected ── */}
      <style>{`
        @keyframes blobFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%       { transform: translate(30px, -20px) scale(1.05); }
          66%       { transform: translate(-20px, 15px) scale(0.97); }
        }
        @keyframes particleFloat {
          0%, 100% { transform: translateY(0px); opacity: var(--op, 0.2); }
          50%       { transform: translateY(-15px); }
        }
      `}</style>
    </section>
  );
}
