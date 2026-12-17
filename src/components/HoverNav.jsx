import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from './Icons';
import Shuffle from './Shuffle';
import './HoverNav.css';

const NAV = [
  {
    label: 'Services',
    cols: [
      {
        heading: 'What We Do',
        links: [
          { label: 'Cyber Security',          href: '/services/cyber-security', route: true },
          { label: 'Mobile Apps Development', href: '/services/mobile-apps', route: true },
        ],
      },
    ],
  },
  {
    label: 'Company',
    cols: [
      {
        heading: 'About Us',
        links: [
          { label: 'About AnantaCode', href: '/about', route: true },
          { label: 'Our Process',      href: '#process' },
          { label: 'Projects',         href: '#projects' },
          { label: 'Why AnantaCode',   href: '#whyChooseUs' },
          { label: 'Careers',          href: '/careers', route: true },
        ],
      },
    ],
  },
  {
    label: 'Connect',
    cols: [
      {
        heading: 'Get In Touch',
        links: [
          { label: 'Email Us',   href: '#contact' },
          { label: 'Contact Us', href: '#contact' },
        ],
      },
    ],
  },
];

export default function HoverNav({ onCtaClick }) {
  const [active, setActive]   = useState(null);   // which nav item is hovered
  const [visible, setVisible] = useState(false);   // menu open
  const [mobileOpen, setMobileOpen] = useState(false);
  const hideTimer = useRef(null);
  const navigate  = useNavigate();
  const location  = useLocation();

  const open  = (label) => {
    clearTimeout(hideTimer.current);
    setActive(label);
    setVisible(true);
  };
  const close = () => {
    hideTimer.current = setTimeout(() => {
      setVisible(false);
      setActive(null);
    }, 120);
  };
  const keep  = () => clearTimeout(hideTimer.current);

  /* close on outside click or Escape */
  useEffect(() => {
    const onMouseDown = (e) => {
      if (!e.target.closest('.hn-root')) {
        setVisible(false);
        setActive(null);
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setVisible(false);
        setActive(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleLink = (lnk) => {
    setVisible(false);
    setActive(null);
    setMobileOpen(false);
    if (lnk.route) {
      navigate(lnk.href);
    } else if (lnk.href.startsWith('#')) {
      if (location.pathname !== '/') {
        navigate('/' + lnk.href);
      } else {
        const el = document.querySelector(lnk.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleCta = () => {
    setMobileOpen(false);
    if (onCtaClick) {
      onCtaClick();
    } else if (location.pathname !== '/') {
      navigate('/#contact');
    } else {
      const el = document.querySelector('#contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeItem = NAV.find((n) => n.label === active);

  return (
    <div className="hn-root">
      <nav className="hn-bar" aria-label="Main navigation">
        {/* Logo */}
        <Link to="/" className="hn-logo" onClick={() => setMobileOpen(false)}>
          <img src="/logo.png" alt="AnantaCode" className="hn-logo-img" />
          <Shuffle
            text="AnantaCode"
            tag="span"
            shuffleDirection="right"
            duration={0.3}
            stagger={0.025}
            animationMode="evenodd"
            shuffleTimes={1}
            ease="power3.out"
            threshold={0}
            rootMargin="0px"
            triggerOnce={false}
            triggerOnHover={true}
            textAlign="left"
            className="hn-logo-text"
            style={{ fontWeight: 700, color: '#111', fontFamily: 'inherit', letterSpacing: '-0.01em' }}
          />
        </Link>

        {/* Nav items */}
        <ul className="hn-links">
          {NAV.map((item) => (
            <li key={item.label}
              onMouseEnter={() => open(item.label)}
              onMouseLeave={close}
            >
              <button
                type="button"
                aria-expanded={active === item.label && visible}
                onClick={() => (active === item.label && visible ? (setVisible(false), setActive(null)) : open(item.label))}
                className={`hn-link-btn ${active === item.label && visible ? 'hn-link-btn--active' : ''}`}
              >
                {item.label}
                <span className={`hn-chevron ${active === item.label && visible ? 'hn-chevron--open' : ''}`}>
                  ▾
                </span>
              </button>

              {/* Underline indicator */}
              {active === item.label && visible && (
                <span className="hn-underline" />
              )}
            </li>
          ))}
        </ul>

        {/* Right actions: CTA + Mobile Hamburger */}
        <div className="hn-actions">
          <button type="button" className="hn-cta" onClick={handleCta}>
            Let's Talk
          </button>

          <button
            type="button"
            className="hn-mobile-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ── Mega menu panel (Desktop) ── */}
      {visible && activeItem && (
        <div
          className="hn-mega"
          onMouseEnter={keep}
          onMouseLeave={close}
        >
          <div className="hn-mega-inner">
            {activeItem.cols.map((col) => (
              <div key={col.heading} className="hn-col">
                <p className="hn-col-heading">{col.heading}</p>
                <ul className="hn-col-links">
                  {col.links.map((lnk) => (
                    <li key={lnk.label}>
                      <button
                        type="button"
                        className="hn-menu-link"
                        onClick={() => handleLink(lnk)}
                      >
                        <ArrowUpRight size={13} className="hn-menu-arrow" />
                        {lnk.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <div className="hn-mobile-drawer">
          <div className="hn-mobile-drawer-inner">
            {NAV.map((group) => (
              <div key={group.label} className="hn-mobile-group">
                <p className="hn-mobile-heading">{group.label}</p>
                <div className="hn-mobile-links">
                  {group.cols.flatMap((col) => col.links).map((lnk) => (
                    <button
                      key={lnk.label}
                      type="button"
                      className="hn-mobile-link"
                      onClick={() => handleLink(lnk)}
                    >
                      <span>{lnk.label}</span>
                      <ArrowUpRight size={15} className="hn-mobile-link-arrow" />
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button
              type="button"
              className="hn-mobile-cta"
              onClick={handleCta}
            >
              Let's Talk
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
