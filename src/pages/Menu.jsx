import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import PageShell from '../components/PageShell';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { categories, menuItems } from '../data/menu';
import { useOrder } from '../context/OrderContext';
import { useGsapReveals } from '../hooks/useGsapReveals';

export default function Menu() {
  const pageRef = useRef(null);
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);
  const { count, openOrder } = useOrder();
  useGsapReveals(pageRef);

  const closeModal = useCallback(() => setSelected(null), []);

  // The list changes height when a category is picked. Keep scroll triggers aligned.
  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 520);
    return () => window.clearTimeout(timer);
  }, [category]);

  const counts = useMemo(() => {
    const result = { all: menuItems.length };
    menuItems.forEach((item) => {
      result[item.category] = (result[item.category] || 0) + 1;
    });
    return result;
  }, []);

  const filtered = useMemo(
    () =>
      category === 'all'
        ? menuItems
        : menuItems.filter((item) => item.category === category),
    [category],
  );

  return (
    <PageShell>
      <div ref={pageRef}>
        <PageHero
          eyebrow="The menu — made to order"
          titleLines={[
            'Crafted for Every',
            <>
              <em>Craving.</em>
            </>,
          ]}
          description="From a precise double espresso to slow-steeped cold brew and small-batch beans for your kitchen shelf. Add what you love to your order and we will have it ready at the counter."
          image="/images/menu-top.webp"
          imageAlt="A top-down view of a flat white with delicate latte art"
        >
          <button type="button" className="btn btn--cream btn--lg" onClick={openOrder}>
            <ShoppingBag size={18} strokeWidth={1.7} aria-hidden="true" />
            {count > 0 ? `View your order (${count})` : 'Start your order'}
            <ArrowRight size={18} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </PageHero>

        {/* ── Menu list ───────────────────────────────────────────── */}
        <section className="section menu-section" id="menu">
          <div className="container">
            <div className="menu-head">
              <div>
                <p className="eyebrow eyebrow--rule" data-gsap>
                  Today at the counter
                </p>
                <h2 className="menu-head__title">
                  <span className="line-mask">
                    <span className="line-inner" data-line>
                      Choose your <em>ritual.</em>
                    </span>
                  </span>
                </h2>
              </div>
              <p className="menu-head__note" data-gsap>
                Every drink is made to order. Oat, almond and whole milk are
                always available at no extra charge.
              </p>
            </div>

            <div className="menu-tabs-wrap">
              <div className="menu-tabs" role="tablist" aria-label="Menu categories">
                {categories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={category === item.id}
                    aria-controls="menu-grid"
                    className={`menu-tab ${category === item.id ? 'is-active' : ''}`}
                    onClick={() => setCategory(item.id)}
                  >
                    {item.label}
                    <span>{counts[item.id] || 0}</span>
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              layout
              id="menu-grid"
              className="menu-grid"
              role="tabpanel"
              aria-labelledby={`tab-${category}`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filtered.map((product, index) => (
                  <motion.div
                    layout
                    key={product.id}
                    className="menu-grid__item"
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.97 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index, 7) * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <ProductCard product={product} index={index} onView={setSelected} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            <div className="menu-foot" data-gsap>
              <div className="menu-foot__note">
                <span className="menu-foot__mark" aria-hidden="true">
                  ✦
                </span>
                <p>
                  <strong>Undecided?</strong> Ask for the Ember Flight — three
                  half-size signature drinks for $14, served on a walnut board.
                </p>
              </div>
              <p className="menu-foot__allergens">
                Please tell your barista about any allergies. Our kitchen handles
                nuts, dairy and gluten. Prices in USD and include tax.
              </p>
            </div>
          </div>
        </section>

        {/* ── Wholesale strip ─────────────────────────────────────── */}
        <section className="menu-cta">
          <div className="container">
            <div className="menu-cta__panel">
              <div data-gsap>
                <p className="eyebrow eyebrow--light">For the table at home</p>
                <h2>
                  Beans roasted on Tuesday,
                  <br />
                  <em>at your door by Thursday.</em>
                </h2>
              </div>
              <div className="menu-cta__side" data-gsap>
                <p>
                  Whole-bean bags are roasted to order. Choose pickup at the
                  café or ask us about nationwide delivery when you order.
                </p>
                <button
                  type="button"
                  className="btn btn--caramel"
                  onClick={() => {
                    setCategory('beans');
                    const target = document.getElementById('menu');
                    if (window.__ebLenis) {
                      window.__ebLenis.scrollTo(target, { offset: -120, duration: 1.2 });
                    } else {
                      target?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Shop the beans
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ProductModal product={selected} onClose={closeModal} />
    </PageShell>
  );
}
