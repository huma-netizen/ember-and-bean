import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageShell from '../components/PageShell';
import PageHero from '../components/PageHero';
import SectionIntro, { MaskLine } from '../components/SectionIntro';
import RoastCard from '../components/RoastCard';
import { origins, roasts } from '../data/site';
import { useGsapReveals } from '../hooks/useGsapReveals';

const processSteps = [
  {
    number: '01',
    title: 'Harvest',
    text: 'Ripe cherries are picked by hand, one tree at a time, at altitudes between 1,500 and 2,200 metres. Only the reddest fruit makes the cut.',
  },
  {
    number: '02',
    title: 'Roast',
    text: 'Each lot is roasted in a 12-kilo drum, listening for the first crack and steering the curve by hand. Eleven to fourteen minutes, every batch.',
  },
  {
    number: '03',
    title: 'Rest',
    text: 'Beans rest for forty-eight hours in one-way-valve bags. This short pause lets the carbon dioxide settle and the sweetness come forward.',
  },
  {
    number: '04',
    title: 'Brew',
    text: 'Then it is over to you — or to our baristas. A 28-second espresso, a three-minute pour-over, or a slow 18-hour steep. Always made to order.',
  },
];

function scrollToRoasts() {
  const target = document.getElementById('roasts');
  if (!target) return;
  if (window.__ebLenis) {
    window.__ebLenis.scrollTo(target, { offset: -86, duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function Coffee() {
  const pageRef = useRef(null);
  useGsapReveals(pageRef);

  return (
    <PageShell>
      <div ref={pageRef}>
        <PageHero
          eyebrow="Our coffee — roasted in San Francisco"
          titleLines={[
            'From Seed',
            <>
              to <em>Your Cup.</em>
            </>,
          ]}
          description="We buy small lots from farms we know by name, roast them by hand in twelve-kilo batches, and rest every bag before it reaches your shelf. This is coffee with a passport."
          image="/images/craft-roast.webp"
          imageAlt="A cup of espresso surrounded by freshly roasted coffee beans"
        >
          <button type="button" className="btn btn--cream btn--lg" onClick={scrollToRoasts}>
            Meet the roasts
            <ArrowRight size={18} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </PageHero>

        {/* ── Roasts ──────────────────────────────────────────────── */}
        <section className="section roasts" id="roasts">
          <div className="container">
            <div className="roasts__head">
              <SectionIntro
                eyebrow="On the shelf now"
                title={
                  <>
                    <MaskLine>Three roasts.</MaskLine>
                    <MaskLine>
                      One <em>obsession.</em>
                    </MaskLine>
                  </>
                }
              />
              <p data-gsap>
                Every bag is whole bean, stamped with its roast date and packed
                within forty-eight hours of leaving the drum. Choose a brighter
                morning, a bolder evening, or both.
              </p>
            </div>

            <div className="roasts__grid">
              {roasts.map((roast, index) => (
                <RoastCard key={roast.id} roast={roast} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Origins ─────────────────────────────────────────────── */}
        <section className="section origins">
          <div className="container">
            <div className="origins__head">
              <SectionIntro
                eyebrow="Where it begins"
                title={
                  <>
                    <MaskLine>Three origins.</MaskLine>
                    <MaskLine>
                      Endless <em>stories.</em>
                    </MaskLine>
                  </>
                }
              />
              <div className="origins__aside" data-gsap>
                <p>
                  We visit every farm we buy from and pay well above fair-trade
                  minimums. Long relationships make better coffee — and stronger
                  communities.
                </p>
                <span className="origins__stamp">12 partner farms · 3 continents</span>
              </div>
            </div>

            <div className="origins__grid">
              {origins.map((origin, index) => (
                <article className="origin-card" key={origin.country} data-gsap>
                  <div className="origin-card__top">
                    <span className="origin-card__no">0{index + 1}</span>
                    <span className="origin-card__process">{origin.process}</span>
                  </div>
                  <h3>{origin.country}</h3>
                  <p className="origin-card__region">{origin.region}</p>
                  <dl className="origin-card__facts">
                    <div>
                      <dt>Altitude</dt>
                      <dd>{origin.altitude}</dd>
                    </div>
                    <div>
                      <dt>Producer</dt>
                      <dd>{origin.farms}</dd>
                    </div>
                    <div>
                      <dt>In the cup</dt>
                      <dd>{origin.notes}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            <div className="origins__mosaic">
              <figure className="origins__mosaic-main" data-parallax-wrap>
                <img
                  src="/images/craft-origin.webp"
                  alt="A small glass of coffee in warm sunlight and soft leaf shadows"
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  data-parallax="6"
                />
              </figure>
              <figure className="origins__mosaic-small" data-parallax-wrap>
                <img
                  src="/images/menu-flight.webp"
                  alt="A table of nine different Ember & Bean coffee drinks seen from above"
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  data-parallax="8"
                />
              </figure>
              <p className="origins__mosaic-caption" data-gsap>
                <span aria-hidden="true">✦</span>
                Seasonal lots rotate through the bar every few weeks. Ask your
                barista what is pouring today.
              </p>
            </div>
          </div>
        </section>

        {/* ── Process ─────────────────────────────────────────────── */}
        <section className="section coffee-process">
          <div className="container coffee-process__grid">
            <div className="coffee-process__left">
              <SectionIntro
                light
                eyebrow="The journey"
                title={
                  <>
                    <MaskLine>Patience, in</MaskLine>
                    <MaskLine>
                      four <em>movements.</em>
                    </MaskLine>
                  </>
                }
                description="Great coffee is mostly a matter of paying attention. These are the four moments where we slow down the most."
              />
              <figure className="coffee-process__img" data-parallax-wrap>
                <img
                  src="/images/craft-pour.webp"
                  alt="A copper kettle pouring hot water over a pour-over coffee filter"
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  data-parallax="7"
                />
              </figure>
            </div>

            <ol className="coffee-steps">
              {processSteps.map((step) => (
                <li className="coffee-step" key={step.number} data-gsap>
                  <span className="coffee-step__num">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Invitation ──────────────────────────────────────────── */}
        <section className="invite invite--caramel">
          <div className="container">
            <div className="invite__panel">
              <div data-gsap>
                <p className="eyebrow">Bring the roastery home</p>
                <h2>
                  A better morning is
                  <br />
                  <em>one bag away.</em>
                </h2>
              </div>
              <div className="invite__actions" data-gsap>
                <Link to="/menu" className="btn btn--dark btn--lg">
                  Shop the Coffee
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn--ghost-dark btn--lg">
                  Find Our Café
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
