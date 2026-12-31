import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, ArrowUpRight } from 'lucide-react';
import { formatPrice } from '../data/menu';
import { useOrder } from '../context/OrderContext';

export default function ProductCard({ product, onView, index = 0 }) {
  const { addItem } = useOrder();
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.78,
        delay: Math.min(index, 3) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <button
        type="button"
        className="product-card__media"
        onClick={() => onView(product)}
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          width="1000"
          height="1250"
          loading="lazy"
          decoding="async"
        />
        <span className="product-card__shade" aria-hidden="true" />
        <span className="product-card__number" aria-hidden="true">
          No. {String(index + 1).padStart(2, '0')}
        </span>
        {product.tag && <span className="product-card__tag">{product.tag}</span>}
        <span className="product-card__peek" aria-hidden="true">
          Quick view
          <ArrowUpRight size={15} strokeWidth={1.8} />
        </span>
      </button>

      <div className="product-card__body">
        <div className="product-card__head">
          <h3>{product.name}</h3>
          <span className="product-card__price">
            {formatPrice(product.price, product.unit)}
          </span>
        </div>
        <p className="product-card__desc">{product.description}</p>
        <div className="product-card__foot">
          <button
            type="button"
            className="text-link"
            onClick={() => onView(product)}
          >
            View Details
            <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`product-card__add ${added ? 'is-added' : ''}`}
            onClick={handleAdd}
            aria-label={
              added
                ? `${product.name} added to your order`
                : `Add ${product.name} to your order`
            }
          >
            {added ? (
              <>
                <Check size={16} strokeWidth={2} aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
