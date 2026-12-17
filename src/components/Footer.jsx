import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GitBranch, Mail, MapPin } from './Icons';

const footerLinks = {
  Services: [
    { label: 'Cyber Security',          to: '/services/cyber-security' },
    { label: 'Mobile Apps Development', to: '/services/mobile-apps' },
    { label: 'Web Development',         to: '/#services' },
    { label: 'Cloud & DevOps',          to: '/#services' },
    { label: 'UI/UX Design',            to: '/#services' },
    { label: 'API Development',         to: '/#services' },
  ],
  Company: [
    { label: 'About Us',    to: '/about' },
    { label: 'Our Process', to: '/#process' },
    { label: 'Projects',    to: '/#projects' },
    { label: 'Contact',     to: '/#contact' },
    { label: 'Careers',     to: '/careers' },
  ],
};

const socialIcons = [
  { Icon: GitBranch, label: 'View featured projects', to: '/#projects' },
  { Icon: Mail, label: 'Email hr@anantacode.in', href: 'mailto:hr@anantacode.in' },
  { Icon: MapPin, label: 'Office location and contact', to: '/#contact' },
];

export default function Footer() {
  const [nlEmail, setNlEmail] = useState('');
  const [nlStatus, setNlStatus] = useState('idle'); // idle | sending | sent | error

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!nlEmail) return;
    setNlStatus('sending');

    const formData = new FormData();
    formData.append('access_key', '82e8b41c-8e90-4b3b-b1e8-499fa7b76729');
    formData.append('email', nlEmail);
    formData.append('subject', 'Newsletter Signup - AnantaCode');
    formData.append('message', `New newsletter subscription from: ${nlEmail}`);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setNlStatus('sent');
        setNlEmail('');
        setTimeout(() => setNlStatus('idle'), 3000);
      } else {
        setNlStatus('error');
        setTimeout(() => setNlStatus('idle'), 3000);
      }
    } catch {
      setNlStatus('error');
      setTimeout(() => setNlStatus('idle'), 3000);
    }
  };
  return (
    <footer style={{ background: '#0D0D0D', position: 'relative', overflow: 'hidden' }}>
      {/* ── Background watermark ── */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 select-none pointer-events-none whitespace-nowrap font-heading font-extrabold"
        style={{
          fontSize: 'clamp(6rem, 18vw, 16rem)',
          lineHeight: 0.85,
          color: 'rgba(255, 255, 255, 0.03)',
          letterSpacing: '-0.04em',
          transform: 'translateX(-50%) translateY(20%)',
        }}
      >
        AnantaCode
      </div>
      <div className="container-main py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* ── Brand ── */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 font-heading font-extrabold text-white text-lg mb-4">
              <img src="/logo.png" alt="AnantaCode SaaS engineering logo" loading="lazy" style={{ height: '44px', width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
              AnantaCode
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Engineering modern digital experiences for startups and businesses worldwide.
            </p>
            <div className="flex gap-3">
              {socialIcons.map(({ Icon, label, to, href }) => {
                const sharedClass =
                  'w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200';
                const sharedStyle = {
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.55)',
                };
                const onEnter = (e) => {
                  e.currentTarget.style.background = 'rgba(255,59,59,0.15)';
                  e.currentTarget.style.borderColor = 'rgba(255,59,59,0.4)';
                  e.currentTarget.style.color = '#FF3B3B';
                };
                const onLeave = (e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
                };
                return href ? (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className={sharedClass}
                    style={sharedStyle}
                    onMouseEnter={onEnter}
                    onMouseLeave={onLeave}
                  >
                    <Icon size={17} />
                  </a>
                ) : (
                  <Link
                    key={label}
                    to={to}
                    aria-label={label}
                    className={sharedClass}
                    style={sharedStyle}
                    onMouseEnter={onEnter}
                    onMouseLeave={onLeave}
                  >
                    <Icon size={17} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ── Links ── */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-bold text-white text-sm mb-4">{heading}</h4>
              <ul className="flex flex-col gap-1">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="inline-block py-1.5 text-white/50 text-sm transition-colors duration-200 hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ── Newsletter ── */}
          <div>
            <h4 className="font-bold text-white text-sm mb-3">Stay Updated</h4>
            <p className="text-white/50 text-sm mb-4">
              Tips on web dev & cloud tech, delivered monthly.
            </p>
            <form className="flex flex-col gap-2" onSubmit={handleNewsletter}>
              <input
                type="email" placeholder="Your email" required
                aria-label="Email address for newsletter"
                value={nlEmail}
                onChange={(e) => setNlEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-base sm:text-sm text-white placeholder-white/35
                           focus:outline-none focus:ring-2 transition-all"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(255,59,59,0.5)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
              <button
                type="submit"
                disabled={nlStatus === 'sending'}
                className="min-h-[44px] py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200
                           hover:opacity-90 hover:-translate-y-0.5 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg,#FF3B3B,#FF6B6B)' }}
              >
                {nlStatus === 'sending' ? 'Sending...' :
                 nlStatus === 'sent' ? '✓ Subscribed!' :
                 nlStatus === 'error' ? '✕ Error' :
                 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* ── Divider ── */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }} className="pt-6
             flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} AnantaCode. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link
              to="/privacy-policy"
              className="py-2 text-white/40 text-xs hover:text-white/80 transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="py-2 text-white/40 text-xs hover:text-white/80 transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
