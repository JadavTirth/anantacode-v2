import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HoverNav from '../components/HoverNav';
import Footer from '../components/Footer';
import { ShieldCheck, Layers, Zap } from '../components/Icons';

const pillars = [
  {
    Icon: Layers,
    title: 'Full-Stack Product Engineering',
    desc: 'From MVP architecture to production SaaS platforms, we build fast, maintainable web and mobile software with React, Next.js, Node.js, and React Native.',
  },
  {
    Icon: ShieldCheck,
    title: 'Security Built In',
    desc: 'Security is never an afterthought. Through VAPT, OWASP-aligned reviews, and our Brahmastra AI firewall, we protect applications from day one.',
  },
  {
    Icon: Zap,
    title: 'Small Team, Direct Ownership',
    desc: 'Based in Gandhinagar, India, we work closely with founders and product teams worldwide with weekly demos, clear communication, and zero lock-in.',
  },
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HoverNav />

      <main>
        <section className="relative bg-gray-950 text-white pt-32 pb-20 px-4 overflow-hidden">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, rgba(255,59,59,0.14) 0%, transparent 70%)' }}
          />
          <div className="container-main relative z-10 max-w-3xl text-center">
            <p className="eyebrow mb-4">About AnantaCode</p>
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-white leading-tight mb-6">
              Engineering modern software with speed and rigor.
            </h1>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8">
              AnantaCode is a Gandhinagar-based software engineering studio building SaaS platforms,
              cross-platform mobile apps, and AI-powered security tooling for startups and growing businesses.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/#contact" className="btn-primary min-h-[44px]">
                Start a Conversation
              </Link>
              <Link to="/#projects" className="btn-secondary !text-white !border-white/25 hover:!bg-white/10 min-h-[44px]">
                View Featured Work
              </Link>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-main">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map(({ Icon, title, desc }) => (
                <div key={title} className="glass-card flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-primary/10 border border-red-primary/20 flex items-center justify-center text-red-primary">
                    <Icon size={20} />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{title}</h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
