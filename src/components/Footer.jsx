import { Link } from 'react-router-dom';
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { contact, navLinks, socials } from '../data/site';
import { scrollToTop } from '../utils/scroll';

function SocialGlyph({ name }) {
  if (name === 'instagram') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (name === 'facebook') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L5.9 22H2.8l7.5-8.6L2.3 2h6.6l4.5 6.6L18.9 2Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p className="footer__tagline">Every Cup Tells a Story.</p>
            <p className="footer__blurb">
              A small-batch roastery and neighbourhood coffee house in San
              Francisco. Warm rooms, thoughtful beans, and coffee made by hand.
            </p>
            <div className="footer__socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Ember & Bean on ${social.label}`}
                  className="footer__social"
                >
                  <SocialGlyph name={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer__col" aria-label="Footer navigation">
            <h2 className="footer__title">Explore</h2>
            <ul className="footer__list">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__title">Find Us</h2>
            <ul className="footer__list footer__list--contact">
              <li>
                <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
                <a href={contact.mapsUrl} target="_blank" rel="noreferrer noopener">
                  {contact.address}
                </a>
              </li>
              <li>
                <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
                <a href={contact.phoneHref}>{contact.phone}</a>
              </li>
              <li>
                <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
                <a href={contact.emailHref}>{contact.email}</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h2 className="footer__title">Opening Hours</h2>
            <ul className="footer__list footer__list--hours">
              {contact.hours.map((entry) => (
                <li key={entry.days}>
                  <Clock size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    <strong>{entry.days}</strong>
                    {entry.time}
                  </span>
                </li>
              ))}
            </ul>
            <p className="footer__note">
              Roastery tours every Saturday at 10 am. Reserve a spot at the counter.
            </p>
          </div>
        </div>

        <div className="footer__mast" aria-hidden="true">
          <span>Ember</span>
          <span className="footer__mast-amp">&amp;</span>
          <span>Bean</span>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Ember &amp; Bean Coffee Roasters. All rights reserved.</p>
          <p className="footer__credit">Roasted with care in San Francisco, California.</p>
          <button
            type="button"
            className="footer__top-btn"
            onClick={() => scrollToTop({ smooth: true })}
          >
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
