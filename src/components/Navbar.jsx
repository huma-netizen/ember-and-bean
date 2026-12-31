import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';
import Logo from './Logo';
import { navLinks, contact } from '../data/site';
import { useOrder } from '../context/OrderContext';
import { useLockBody } from '../hooks/useLockBody';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { count, openOrder } = useOrder();

  useLockBody(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleCart = () => {
    setMenuOpen(false);
    openOrder();
  };

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--solid' : ''} ${menuOpen ? 'nav--menu-open' : ''}`}>
        <div className="nav__inner">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav className="nav__links" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav__link ${isActive ? 'is-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="nav__cart"
              onClick={handleCart}
              aria-label={`Open your order${count ? `, ${count} ${count === 1 ? 'item' : 'items'}` : ''}`}
            >
              <ShoppingBag size={19} strokeWidth={1.6} aria-hidden="true" />
              {count > 0 && <span className="nav__cart-count">{count}</span>}
            </button>

            <Link to="/menu" className="nav__order">
              <span>Order Now</span>
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="nav__burger"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu__inner">
              <p className="eyebrow eyebrow--light">Menu</p>
              <nav className="mobile-menu__links" aria-label="Mobile navigation">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.12 + index * 0.055, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `mobile-menu__link ${isActive ? 'is-active' : ''}`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="mobile-menu__num">0{index + 1}</span>
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="mobile-menu__foot"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.45 }}
              >
                <Link to="/menu" className="btn btn--caramel" onClick={() => setMenuOpen(false)}>
                  Order Now
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <div className="mobile-menu__contact">
                  <a href={contact.phoneHref}>{contact.phone}</a>
                  <a href={contact.emailHref}>{contact.email}</a>
                  <span>{contact.address}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
