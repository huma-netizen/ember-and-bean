import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Coffee,
  Quote,
  Star,
} from 'lucide-react';
import Hero from '../components/Hero';
import PageShell from '../components/PageShell';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import SectionIntro, { MaskLine } from '../components/SectionIntro';
import NewsletterForm from '../components/NewsletterForm';
import { featuredProducts } from '../data/menu';
import { craftStages, reviews } from '../data/site';
import { useGsapReveals } from '../hooks/useGsapReveals';

const tickerWords = [
  'Small-batch roasted',
  'Single-origin beans',
  'Hand-poured with care',
  'Slow mornings, warm rooms',
  'Every cup tells a story',
];

export default function Home() {
  const pageRef = useRef(null);
  const [selected, setSelected] = useState(null);
  useGsapReveals(pageRef);

  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <PageShell>
      <div ref={pageRef}>
        <Hero />

        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((group) => (
              <div className="ticker__group" key={group}>
                {tickerWords.map((word) => (
                  <span className="ticker__item" key={`${group}-${word}`}>
                    {word}
                    <span className="ticker__star">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── Featured coffee ─────────────────────────────────────── */}
        <section className="section featured" id="featured">
          <div className="container">
            <div className="featured__head">
              <SectionIntro
                eyebrow="01 — The signatures"
                title={
                  <>
                    <MaskLine>A Little Cup</MaskLine>
                    <MaskLine>
                      of <em>Perfection.</em>
                    </MaskLine>
                  </>
                }
              />
              <p className="featured__lead" data-gsap>
                Every blend has a story. Discover the flavours that make every
                moment special.
              </p>
            </div>

            <div className="featured__grid">
              {featuredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onView={setSelected}
                />
              ))}
            </div>

            <div className="featured__foot" data-gsap>
              <p>
                <span className="featured__foot-mark">✦</span>
                Oat, almond and whole milk — always your choice, never an extra.
              </p>
              <Link to="/menu" className="btn btn--dark">
                Explore the full menu
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Brand story ─────────────────────────────────────────── */}
        <section className="section story" data-parallax-wrap>
          <div className="container story__grid">
            <div className="story__visuals">
              <figure className="story__main">
                <img
                  src="/images/story-pour.webp"
                  alt="A barista pouring steamed milk into a cup to finish a latte"
                  width="1000"
                  height="1250"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure className="story__small" data-parallax="11">
                <img
                  src="/images/story-greenhouse.webp"
                  alt="Guests enjoying coffee in the sunlit Ember & Bean greenhouse room"
                  width="1400"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="story__seal" aria-hidden="true">
                <svg viewBox="0 0 120 120" className="story__seal-svg">
                  <defs>
                    <path
                      id="seal-path"
                      d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text>
                    <textPath href="#seal-path" startOffset="0%">
                      SMALL BATCH · ROASTED DAILY · EST. 2014 ·
                    </textPath>
                  </text>
                </svg>
                <span className="story__seal-center">
                  <Coffee size={22} strokeWidth={1.4} />
                </span>
              </div>
            </div>

            <div className="story__copy">
              <p className="eyebrow eyebrow--rule" data-gsap>
                02 — Our story
              </p>
              <h2 className="story__title">
                <MaskLine>More Than Coffee.</MaskLine>
                <MaskLine>
                  It’s a <em>Feeling.</em>
                </MaskLine>
              </h2>
              <p className="story__lead" data-gsap>
                At Ember &amp; Bean, we believe coffee is more than a daily
                ritual. It&apos;s a moment to pause, connect, create, and enjoy.
              </p>
              <p className="story__text" data-gsap>
                From carefully selected beans to every beautifully prepared cup,
                we bring passion and craftsmanship into everything we serve.
              </p>

              <div className="story__stats" data-gsap>
                <div className="stat">
                  <span className="stat__num" data-count="12">
                    12
                  </span>
                  <span className="stat__label">Partner farms</span>
                </div>
                <div className="stat">
                  <span className="stat__num" data-count="48" data-suffix="h">
                    48h
                  </span>
                  <span className="stat__label">Roast to cup</span>
                </div>
                <div className="stat">
                  <span className="stat__num" data-count="100" data-suffix="%">
                    100%
                  </span>
                  <span className="stat__label">Specialty grade</span>
                </div>
              </div>

              <div data-gsap>
                <Link to="/story" className="btn btn--dark">
                  Discover Our Story
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Coffee craft ────────────────────────────────────────── */}
        <section className="section craft">
          <div className="container">
            <div className="craft__head">
              <SectionIntro
                light
                eyebrow="03 — The craft"
                title={
                  <>
                    <MaskLine>The Art Behind</MaskLine>
                    <MaskLine>
                      <em>Every Cup.</em>
                    </MaskLine>
                  </>
                }
              />
              <p className="craft__intro" data-gsap>
                Three quiet obsessions guide everything we do — from the farms we
                visit to the final pour at the counter.
              </p>
            </div>

            <div className="craft__stages">
              {craftStages.map((stage, index) => (
                <article
                  key={stage.number}
                  className={`craft-stage ${index % 2 === 1 ? 'craft-stage--flip' : ''}`}
                >
                  <figure className="craft-stage__media" data-parallax-wrap>
                    <div className="craft-stage__frame">
                      <img
                        src={stage.image}
                        alt={stage.alt}
                        width="1200"
                        height="900"
                        loading="lazy"
                        decoding="async"
                        data-parallax="7"
                      />
                    </div>
                    <span className="craft-stage__ghost" aria-hidden="true">
                      {stage.number}
                    </span>
                  </figure>

                  <div className="craft-stage__copy">
                    <p className="craft-stage__meta" data-gsap>
                      {stage.meta}
                    </p>
                    <h3 className="craft-stage__title" data-gsap>
                      <span>{stage.number}</span>
                      {stage.title}
                    </h3>
                    <p className="craft-stage__lead" data-gsap>
                      {stage.text}
                    </p>
                    <p className="craft-stage__detail" data-gsap>
                      {stage.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Special experience ──────────────────────────────────── */}
        <section className="experience" data-parallax-wrap>
          <div className="experience__bg" data-parallax="9" aria-hidden="true">
            <img
              src="/images/cafe-interior.webp"
              alt=""
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="experience__overlay" aria-hidden="true" />

          <div className="container experience__inner">
            <p className="eyebrow eyebrow--light eyebrow--rule" data-gsap>
              04 — The space
            </p>
            <h2 className="experience__title">
              <MaskLine>Your Favourite Place</MaskLine>
              <MaskLine>
                to <em>Slow Down.</em>
              </MaskLine>
            </h2>
            <p className="experience__desc" data-gsap>
              A warm atmosphere, beautiful coffee, and moments worth remembering.
            </p>
            <div data-gsap>
              <Link to="/contact" className="btn btn--cream btn--lg">
                Visit Us
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <div className="experience__facts" data-gsap>
              <span>Open daily from 7 am</span>
              <span>214 Weller Street</span>
              <span>Roastery on site</span>
            </div>
          </div>
        </section>

        {/* ── Reviews ─────────────────────────────────────────────── */}
        <section className="section reviews">
          <div className="container">
            <SectionIntro
              center
              eyebrow="05 — Kind words"
              title={
                <>
                  <MaskLine>Kind Words,</MaskLine>
                  <MaskLine>
                    <em>Strong Coffee.</em>
                  </MaskLine>
                </>
              }
            />

            <div className="reviews__grid">
              {reviews.map((review, index) => (
                <motion.article
                  key={review.name}
                  className={`review-card review-card--${index + 1}`}
                  initial={{ opacity: 0, y: 38 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="review-card__top">
                    <div className="review-card__stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, star) => (
                        <Star
                          key={star}
                          size={15}
                          fill="currentColor"
                          strokeWidth={0}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="review-card__quote-icon"
                      size={30}
                      strokeWidth={1.2}
                      aria-hidden="true"
                    />
                  </div>
                  <blockquote className="review-card__quote">
                    “{review.quote}”
                  </blockquote>
                  <footer className="review-card__foot">
                    <span className="review-card__avatar" aria-hidden="true">
                      {review.initials}
                    </span>
                    <div>
                      <p className="review-card__name">{review.name}</p>
                      <p className="review-card__role">{review.role}</p>
                    </div>
                  </footer>
                  <p className="review-card__drink">
                    <span>Ordered</span>
                    {review.drink}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Newsletter ──────────────────────────────────────────── */}
        <section className="newsletter" id="newsletter">
          <div className="container">
            <div className="newsletter__panel">
              <div className="newsletter__ring" aria-hidden="true" />
              <div className="newsletter__copy">
                <p className="eyebrow eyebrow--rule" data-gsap>
                  06 — The Saturday Letter
                </p>
                <h2 className="newsletter__title">
                  <MaskLine>A Little More Coffee</MaskLine>
                  <MaskLine>
                    in Your <em>Inbox.</em>
                  </MaskLine>
                </h2>
                <p className="newsletter__desc" data-gsap>
                  Join our community for coffee inspiration, new creations, and
                  special updates.
                </p>
              </div>
              <div className="newsletter__action" data-gsap>
                <NewsletterForm />
                <p className="newsletter__fine">
                  One thoughtful email a month. No noise, ever. Unsubscribe at
                  any time.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ProductModal product={selected} onClose={closeModal} />
    </PageShell>
  );
}
