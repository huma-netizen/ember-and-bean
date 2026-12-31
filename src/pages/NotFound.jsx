import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageShell from '../components/PageShell';

export default function NotFound() {
  return (
    <PageShell>
      <section className="not-found">
        <div className="container not-found__inner">
          <p className="eyebrow eyebrow--light eyebrow--rule">404 — Wrong turn</p>
          <h1>
            This page slipped
            <br />
            <em>off the saucer.</em>
          </h1>
          <p>
            The page you were looking for has moved or never existed. Let us
            pour you something better.
          </p>
          <div className="not-found__actions">
            <Link to="/" className="btn btn--cream btn--lg">
              Back to Home
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/menu" className="btn btn--ghost btn--lg">
              Explore Menu
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
