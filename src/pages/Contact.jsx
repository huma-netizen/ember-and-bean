import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import PageShell from '../components/PageShell';
import PageHero from '../components/PageHero';
import SectionIntro, { MaskLine } from '../components/SectionIntro';
import { contact, faqs } from '../data/site';
import { useGsapReveals } from '../hooks/useGsapReveals';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INITIAL_VALUES = { name: '', email: '', topic: '', message: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please tell us your name (at least 2 characters).';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email, like name@example.com.';
  }
  if (!values.topic) {
    errors.topic = 'Please choose a topic so we can route your note.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const pageRef = useRef(null);
  const formRef = useRef(null);
  const timerRef = useRef(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [openFaq, setOpenFaq] = useState(0);
  useGsapReveals(pageRef);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const fieldErrors = validate(values);
    setErrors((current) => {
      const next = { ...current };
      if (fieldErrors[name]) next[name] = fieldErrors[name];
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      formRef.current?.querySelector(`[name="${firstError}"]`)?.focus();
      return;
    }
    setStatus('sending');
    timerRef.current = window.setTimeout(() => {
      setStatus('sent');
    }, 700);
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus('idle');
  };

  return (
    <PageShell>
      <div ref={pageRef}>
        <PageHero
          eyebrow="Contact — Weller Street, San Francisco"
          titleLines={[
            'Come Say',
            <>
              <em>Hello.</em>
            </>,
          ]}
          description="Questions about a roast, a table for six, private events or wholesale beans? Send us a note, call the café, or simply push open the door. The kettle is usually on."
          image="/images/cafe-warm.webp"
          imageAlt="Guests and baristas enjoying the warm atmosphere of Ember & Bean"
        />

        {/* ── Form and details ────────────────────────────────────── */}
        <section className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-form-wrap">
              <p className="eyebrow eyebrow--rule" data-gsap>
                Send a note
              </p>
              <h2 className="contact-form__title">
                <MaskLine>We’re all</MaskLine>
                <MaskLine>
                  <em>ears.</em>
                </MaskLine>
              </h2>
              <p className="contact-form__intro" data-gsap>
                Fill in the form and a real person from our small team will reply
                within one business day. For same-day requests, please call the
                café.
              </p>

              {status === 'sent' ? (
                <motion.div
                  className="contact-success"
                  role="status"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="contact-success__icon">
                    <Check size={26} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3>Thank you, {values.name.trim().split(' ')[0]}.</h3>
                  <p>
                    Your note is in good hands. We will reply to{' '}
                    <strong>{values.email.trim()}</strong> within one business
                    day. If it is urgent, call us on{' '}
                    <a href={contact.phoneHref}>{contact.phone}</a>.
                  </p>
                  <button type="button" className="btn btn--dark" onClick={resetForm}>
                    Send another message
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                </motion.div>
              ) : (
                <form
                  ref={formRef}
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="contact-name">Your name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        placeholder="Mara Vale"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.name ? 'true' : 'false'}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                      />
                      {errors.name && (
                        <p className="field__error" id="error-name" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="contact-email">Email address</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                      />
                      {errors.email && (
                        <p className="field__error" id="error-email" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-topic">What is this about?</label>
                    <div className="field__select">
                      <select
                        id="contact-topic"
                        name="topic"
                        value={values.topic}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.topic ? 'true' : 'false'}
                        aria-describedby={errors.topic ? 'error-topic' : undefined}
                      >
                        <option value="">Choose a topic</option>
                        <option value="general">A general hello</option>
                        <option value="events">Private events &amp; catering</option>
                        <option value="wholesale">Wholesale &amp; office coffee</option>
                        <option value="beans">A question about our beans</option>
                        <option value="press">Press &amp; partnerships</option>
                      </select>
                      <ChevronDown size={18} strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    {errors.topic && (
                      <p className="field__error" id="error-topic" role="alert">
                        {errors.topic}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-message">Your message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      maxLength={2000}
                      placeholder="Tell us a little about what you have in mind…"
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={errors.message ? 'true' : 'false'}
                      aria-describedby={errors.message ? 'error-message' : 'message-hint'}
                    />
                    {errors.message ? (
                      <p className="field__error" id="error-message" role="alert">
                        {errors.message}
                      </p>
                    ) : (
                      <p className="field__hint" id="message-hint">
                        Please share dates and group size for event enquiries.
                      </p>
                    )}
                  </div>

                  <div className="contact-form__submit">
                    <button
                      type="submit"
                      className="btn btn--dark btn--lg"
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? 'Sending…' : 'Send Message'}
                      <Send size={17} strokeWidth={1.7} aria-hidden="true" />
                    </button>
                    <p>
                      We only use your details to answer this message. Never for
                      lists you did not ask for.
                    </p>
                  </div>
                </form>
              )}
            </div>

            <aside className="contact-card" data-gsap>
              <p className="eyebrow eyebrow--light">The café</p>
              <h3 className="contact-card__title">
                214 Weller Street
                <br />
                San Francisco, CA 94108
              </h3>

              <ul className="contact-card__list">
                <li>
                  <span className="contact-card__icon">
                    <MapPin size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <span>Neighbourhood</span>
                    <p>Union Square · corner of Weller &amp; Grant</p>
                  </div>
                </li>
                <li>
                  <span className="contact-card__icon">
                    <Phone size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <span>Call us</span>
                    <p>
                      <a href={contact.phoneHref}>{contact.phone}</a>
                    </p>
                  </div>
                </li>
                <li>
                  <span className="contact-card__icon">
                    <Mail size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <span>Email</span>
                    <p>
                      <a href={contact.emailHref}>{contact.email}</a>
                    </p>
                  </div>
                </li>
                <li>
                  <span className="contact-card__icon">
                    <Clock size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <span>Opening hours</span>
                    {contact.hours.map((entry) => (
                      <p key={entry.days}>
                        {entry.days} · {entry.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn--caramel contact-card__btn"
              >
                Get directions
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>

              <figure className="contact-card__figure">
                <img
                  src="/images/cafe-interior.webp"
                  alt="The warm walnut and travertine interior of the Weller Street café"
                  width="1600"
                  height="900"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span aria-hidden="true">✦</span> Two blocks from Union Square
                  · Step-free entrance
                </figcaption>
              </figure>
            </aside>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────── */}
        <section className="section contact-faq">
          <div className="container contact-faq__grid">
            <div>
              <SectionIntro
                eyebrow="Before you ask"
                title={
                  <>
                    <MaskLine>A few good</MaskLine>
                    <MaskLine>
                      <em>questions.</em>
                    </MaskLine>
                  </>
                }
                description="Everything else, we are happy to answer over the phone or across the counter."
              />
            </div>

            <div className="faq" data-gsap>
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                    <h3>
                      <button
                        type="button"
                        id={`faq-button-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown size={20} strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${index}`}
                          role="region"
                          aria-labelledby={`faq-button-${index}`}
                          className="faq__panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <p>{faq.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
