import { Link } from 'react-router-dom';

export default function Logo({ onClick, className = '' }) {
  return (
    <Link
      to="/"
      className={`logo ${className}`}
      aria-label="Ember & Bean — home"
      onClick={onClick}
    >
      <svg
        className="logo__mark"
        viewBox="0 0 40 40"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        <path
          d="M20 7c4.6 5.3 8.4 9.3 8.4 15.1a8.4 8.4 0 0 1-16.8 0c0-3.2 1.4-5.9 3.9-8.5.6 2.5 1.9 3.7 3.2 4.4-.5-4-.2-7.6 1.3-11Z"
          fill="currentColor"
        />
        <path
          d="M20 20.6c2 2.6 3.7 4.6 3.7 6.9a3.7 3.7 0 0 1-7.4 0c0-1.7 1-3 2.3-4.2.2 1 .8 1.6 1.4 1.9-.2-1.4-.3-3 0-4.6Z"
          fill="#241710"
        />
      </svg>
      <span className="logo__text">
        <span className="logo__name">
          Ember <em>&amp;</em> Bean
        </span>
        <span className="logo__sub">Coffee Roasters · Est. 2014</span>
      </span>
    </Link>
  );
}
