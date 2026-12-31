import { useEffect, useRef, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { formatPrice } from '../data/menu';
import { useOrder } from '../context/OrderContext';

export default function RoastCard({ roast, index = 0 }) {
  const { addItem } = useOrder();
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleAdd = () => {
    addItem(roast);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="roast-card" data-gsap>
      <div className="roast-card__media">
        <img
          src={roast.image}
          alt={`${roast.name} coffee beans`}
          width="1000"
          height="1250"
          loading="lazy"
          decoding="async"
        />
        <span className="roast-card__no">Roast 0{index + 1}</span>
        <span className="roast-card__tag">{roast.tag}</span>
      </div>

      <div className="roast-card__body">
        <p className="roast-card__origin">{roast.origin}</p>
        <div className="roast-card__head">
          <h3>{roast.name}</h3>
          <span>{formatPrice(roast.price, roast.unit)}</span>
        </div>
        <p className="roast-card__desc">{roast.description}</p>

        <div className="roast-card__meta">
          <div className="roast-meter" aria-label={`Roast level: ${roast.roast}, ${roast.level} of 5`}>
            <span className="roast-meter__label">Roast</span>
            <span className="roast-meter__dots" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((dot) => (
                <i key={dot} className={dot <= roast.level ? 'is-on' : ''} />
              ))}
            </span>
            <span className="roast-meter__value">{roast.roast}</span>
          </div>
          <ul className="roast-card__notes" aria-label="Tasting notes">
            {roast.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className={`roast-card__add ${added ? 'is-added' : ''}`}
          onClick={handleAdd}
          aria-label={added ? `${roast.name} added to your order` : `Add ${roast.name} to your order`}
        >
          {added ? (
            <>
              <Check size={17} aria-hidden="true" />
              Added to order
            </>
          ) : (
            <>
              <Plus size={17} aria-hidden="true" />
              Add a bag — {formatPrice(roast.price)}
            </>
          )}
        </button>
      </div>
    </article>
  );
}
