import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Flame, HeartHandshake, Leaf } from 'lucide-react';
import PageShell from '../components/PageShell';
import PageHero from '../components/PageHero';
import SectionIntro, { MaskLine } from '../components/SectionIntro';
import { storyTimeline } from '../data/site';
import { useGsapReveals } from '../hooks/useGsapReveals';

const values = [
  {
    icon: Leaf,
    title: 'Sourced with respect',
    text: 'We pay above fair-trade minimums, visit our partner farms, and buy whole harvests so growers can plan ahead. Great coffee starts with a fair relationship.',
  },
  {
    icon: Flame,
    title: 'Roasted with patience',
    text: 'Twelve-kilo batches, hand-adjusted curves and a roast profile built for each origin. We roast to reveal character, never to hide it behind darkness.',
  },
  {
    icon: HeartHandshake,
    title: 'Served like neighbours',
    text: 'No pretence, no rush. Our baristas learn your name and your order, and there is always a seat for one more. That is the whole idea.',
  },
];

export default function Story() {
  const pageRef = useRef(null);
  useGsapReveals(pageRef);

  return (
    <PageShell>
      <div ref={pageRef}>
        <PageHero
          eyebrow="Our story — since 2014"
          titleLines={[
            'Every Cup Tells',
            <>
              a <em>Story.</em>
            </>,
          ]}
          description="Ours began with a second-hand roaster, a rented garage and the belief that a truly good cup of coffee can change the shape of a day."
          image="/images/story-greenhouse.webp"
          imageAlt="The sunlit greenhouse seating room at Ember & Bean"
        />

        {/* ── The beginning ───────────────────────────────────────── */}
        <section className="section sp-intro">
          <div className="container sp-intro__top">
            <div>
              <p className="eyebrow eyebrow--rule" data-gsap>
                The beginning
              </p>
              <h2 className="sp-intro__title">
                <MaskLine>It started with</MaskLine>
                <MaskLine>
                  a single <em>ember.</em>
                </MaskLine>
              </h2>
            </div>
            <div className="sp-intro__copy">
              <p className="sp-intro__lead" data-gsap>
                In 2014, Mara and Elias Vale bought a second-hand drum roaster
                and set it up in a rented garage on the edge of the Mission.
                They had one rule: never sell a coffee they would not proudly
                serve to their closest friends.
              </p>
              <p data-gsap>
                The first batch — our now-famous Ember House Blend — sold out at
                the Ferry Plaza farmers market in forty minutes. A year later,
                we were roasting around the clock. Three years later, we opened
                the doors to the Weller Street café, a room designed to feel
                like the best part of someone&apos;s home.
              </p>
              <p data-gsap>
                Today, we work directly with twelve family farms across three
                continents, roast every bean by hand in San Francisco, and serve
                each cup with the same care as that very first batch. We are
                still small, by design. And every cup still tells a story.
              </p>
            </div>
          </div>

          <div className="container sp-gallery">
            <figure className="sp-gallery__tall" data-parallax-wrap>
              <img
                src="/images/story-hand.webp"
                alt="The polished copper and steel espresso machine at the Ember & Bean bar"
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
                data-parallax="6"
              />
            </figure>
            <figure className="sp-gallery__room" data-parallax-wrap>
              <img
                src="/images/cafe-warm.webp"
                alt="Guests and baristas sharing a warm evening at the Weller Street café"
                width="1600"
                height="900"
                loading="lazy"
                decoding="async"
                data-parallax="6"
              />
            </figure>
            <blockquote className="sp-gallery__quote" data-gsap>
              <p>
                “We never wanted to be the biggest coffee company. We wanted to
                be the one you think of when you want to feel at home.”
              </p>
              <footer>
                <span className="sp-gallery__avatar" aria-hidden="true">
                  MV
                </span>
                <span>
                  <strong>Mara Vale</strong>
                  Co-founder &amp; head roaster
                </span>
              </footer>
            </blockquote>
          </div>

          <div className="container sp-stats">
            <div className="stat" data-gsap>
              <span className="stat__num" data-count="12">
                12
              </span>
              <span className="stat__label">Partner farms</span>
            </div>
            <div className="stat" data-gsap>
              <span className="stat__num" data-count="3">
                3
              </span>
              <span className="stat__label">San Francisco cafés</span>
            </div>
            <div className="stat" data-gsap>
              <span className="stat__num" data-count="12">
                12
              </span>
              <span className="stat__label">Years of roasting</span>
            </div>
            <div className="stat" data-gsap>
              <span className="stat__num" data-count="48" data-suffix="h">
                48h
              </span>
              <span className="stat__label">From roast to cup</span>
            </div>
          </div>
        </section>

        {/* ── Timeline ────────────────────────────────────────────── */}
        <section className="section sp-timeline">
          <div className="container">
            <SectionIntro
              light
              eyebrow="The chapters"
              title={
                <>
                  <MaskLine>A story told in</MaskLine>
                  <MaskLine>
                    four <em>pours.</em>
                  </MaskLine>
                </>
              }
              description="Every year added something new — a farm, a room, a ritual. The thread through all of it is the same."
            />

            <ol className="timeline">
              {storyTimeline.map((entry) => (
                <li className="timeline__item" key={entry.year} data-gsap>
                  <span className="timeline__dot" aria-hidden="true" />
                  <p className="timeline__year">{entry.year}</p>
                  <h3>{entry.title}</h3>
                  <p>{entry.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Values ──────────────────────────────────────────────── */}
        <section className="section sp-values">
          <div className="container">
            <SectionIntro
              center
              eyebrow="What guides us"
              title={
                <>
                  <MaskLine>Three things we</MaskLine>
                  <MaskLine>
                    never <em>compromise.</em>
                  </MaskLine>
                </>
              }
            />

            <div className="values">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <article className="value-card" key={value.title} data-gsap>
                    <div className="value-card__top">
                      <span className="value-card__icon">
                        <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                      </span>
                      <span className="value-card__no">0{index + 1}</span>
                    </div>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Closing invitation ──────────────────────────────────── */}
        <section className="invite">
          <div className="container">
            <div className="invite__panel">
              <div data-gsap>
                <p className="eyebrow">Come taste it for yourself</p>
                <h2>
                  The next chapter is
                  <br />
                  <em>poured daily.</em>
                </h2>
              </div>
              <div className="invite__actions" data-gsap>
                <Link to="/menu" className="btn btn--cream btn--lg">
                  Explore the Menu
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn--ghost btn--lg">
                  Visit Us
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
