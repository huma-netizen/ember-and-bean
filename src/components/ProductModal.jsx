import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { formatPrice } from '../data/menu';
import { useOrder } from '../context/OrderContext';
import { useLockBody } from '../hooks/useLockBody';

export default function ProductModal({ product, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const closeRef = useRef(null);
  const addTimer = useRef(null);
  const { addItem, openOrder, count } = useOrder();
  const open = Boolean(product);

  useLockBody(open);

  useEffect(() => {
    if (!open) return undefined;
    setQuantity(1);
    setAdded(false);

    const previous = document.activeElement;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(addTimer.current);
      window.removeEventListener('keydown', onKey);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open, product, onClose]);

  const handleAdd = () => {
    if (!product) return;
    addItem(product, quantity);
    setAdded(true);
    window.clearTimeout(addTimer.current);
    addTimer.current = window.setTimeout(() => setAdded(false), 1800);
  };

  const viewOrder = () => {
    onClose();
    window.setTimeout(() => openOrder(), 180);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ y: 36, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              className="modal__close"
              onClick={onClose}
              aria-label="Close product details"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="modal__media">
              <img
                src={product.image}
                alt={product.name}
                width="1000"
                height="1250"
              />
              {product.tag && <span className="modal__tag">{product.tag}</span>}
            </div>

            <div className="modal__content">
              <p className="eyebrow">The details</p>
              <h2 id="product-modal-title">{product.name}</h2>
              <p className="modal__price">
                {formatPrice(product.price, product.unit)}
              </p>
              <p className="modal__desc">{product.longDescription}</p>

              <div className="modal__notes">
                <h3>Tasting notes</h3>
                <ul>
                  {product.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <div className="modal__actions">
                <div className="qty" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                  >
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <span aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                    aria-label="Increase quantity"
                    disabled={quantity >= 20}
                  >
                    <Plus size={15} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn btn--dark modal__add ${added ? 'is-added' : ''}`}
                  onClick={handleAdd}
                >
                  {added ? (
                    <>
                      <Check size={17} aria-hidden="true" />
                      Added to order
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={17} aria-hidden="true" />
                      Add {quantity} — {formatPrice(product.price * quantity, product.unit)}
                    </>
                  )}
                </button>
              </div>

              {count > 0 && (
                <button type="button" className="text-link modal__view-order" onClick={viewOrder}>
                  View your order ({count})
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
