import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink } from './Icons';

const projects = [
  {
    title: 'Brahmastra — AI-Powered Firewall',
    desc: 'Real-time intelligent firewall defending web apps from DDoS, SQL Injection, XSS and bot attacks with sub-2ms response. Features live threat feeds, court-admissible attack logs, and automated regional language reporting.',
    tech: ['FastAPI', 'Python (ML)', 'React', 'Redis'],
    metrics: ['Sub-2ms Latency', 'AI Threat Analysis', 'Real-Time WAF'],
    img: '/brahmastra-dashboard.jpg',
    color: '#FF3B3B',
    bgColor: '#0f1117',
    primaryLabel: 'Product Overview',
    primaryHref: '/brahmastra.html',
    secondaryLabel: 'Live Demo',
    secondaryHref: '/brahmastra-demo.html',
  },
  {
    title: 'Krushi Mart — Farmer\'s Digital Marketplace',
    desc: 'A React Native (Expo) mobile app for farmers to buy farming essentials (medicines, fertilizers, pesticides) and connect via a Farmer Community — with posts, likes & comments. Supports English, Hindi & Gujarati via i18next.',
    tech: ['React Native', 'Expo', 'Supabase', 'i18next'],
    metrics: ['3 Languages Native', 'Real-time Feeds', 'Offline Sync Ready'],
    img: '/krushimart-app.jpg',
    color: '#10b981',
    bgColor: '#e8f5e9',
    primaryLabel: 'Mobile Solutions',
    primaryHref: '/services/mobile-apps',
    primaryRoute: true,
    secondaryLabel: 'Request Demo',
    secondaryHref: '#contact',
    portrait: true,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="section bg-white">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="eyebrow">Our Work</p>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-gray-900 leading-tight">
            Featured Projects
          </h2>
        </motion.div>

        <div className="flex flex-col gap-10">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`glass-card overflow-hidden p-0 grid grid-cols-1 ${proj.portrait ? 'md:grid-cols-[1fr_2fr]' : 'md:grid-cols-2'}`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden h-[220px] md:h-[280px] ${i % 2 !== 0 ? 'md:order-2' : ''}`}
                style={{ background: proj.bgColor || '#f5f5f5' }}
              >
                <img
                  src={proj.img} alt={proj.title}
                  loading="lazy"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.parentElement.style.background = `linear-gradient(135deg, ${proj.color}22, ${proj.color}44)`;
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              {/* Content */}
              <div className={`p-5 md:p-7 flex flex-col justify-center ${i % 2 !== 0 ? 'md:order-1' : ''}`}>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{proj.title}</h3>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-4">{proj.desc}</p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {proj.metrics.map((m) => (
                    <span
                      key={m}
                      className="text-xs font-extrabold px-2.5 py-1 rounded-md border tracking-wide uppercase"
                      style={{
                        background: `${proj.color}08`,
                        color: proj.color,
                        borderColor: `${proj.color}25`
                      }}
                    >
                      ✦ {m}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {proj.tech.map((t) => (
                    <span key={t} className="text-xs font-semibold px-3 py-1 rounded-full bg-black/5 text-gray-700 border border-black/8">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {proj.primaryRoute ? (
                    <Link
                      to={proj.primaryHref}
                      className="btn-primary text-sm py-2.5 px-5 min-h-[44px] flex items-center gap-2"
                    >
                      {proj.primaryLabel} <ExternalLink size={15} />
                    </Link>
                  ) : (
                    <a
                      href={proj.primaryHref}
                      className="btn-primary text-sm py-2.5 px-5 min-h-[44px] flex items-center gap-2"
                    >
                      {proj.primaryLabel} <ExternalLink size={15} />
                    </a>
                  )}
                  <a
                    href={proj.secondaryHref}
                    className="btn-secondary text-sm py-2.5 px-5 min-h-[44px] flex items-center gap-2"
                  >
                    {proj.secondaryLabel}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
