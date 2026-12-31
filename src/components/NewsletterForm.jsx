import { useId, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function NewsletterForm({ buttonLabel = 'Subscribe' }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const inputId = useId();
  const errorId = `${inputId}-error`;

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = email.trim();
    if (!value) {
      setError('Please enter your email address.');
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setError('That email does not look right. Try name@example.com.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  if (subscribed) {
    return (
      <div className="newsletter-form newsletter-form--done" role="status">
        <span className="newsletter-form__check">
          <Check size={20} aria-hidden="true" />
        </span>
        <div>
          <p className="newsletter-form__done-title">You’re on the list.</p>
          <p className="newsletter-form__done-text">
            A little coffee inspiration is on its way to {email.trim()}.
          </p>
          <button
            type="button"
            className="text-link text-link--dark"
            onClick={() => {
              setSubscribed(false);
              setEmail('');
            }}
          >
            Use a different email
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
      <div className="newsletter-form__row">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          placeholder="Your email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError('');
          }}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        />
        <button type="submit" className="btn btn--dark newsletter-form__btn">
          {buttonLabel}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <p
        id={errorId}
        className={`newsletter-form__error ${error ? 'is-visible' : ''}`}
        role={error ? 'alert' : undefined}
      >
        {error || '\u00A0'}
      </p>
    </form>
  );
}
