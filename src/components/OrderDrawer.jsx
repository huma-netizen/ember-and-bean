import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice } from '../data/menu';
import { useOrder } from '../context/OrderContext';
import { useLockBody } from '../hooks/useLockBody';

export default function OrderDrawer() {
  const {
    items,
    count,
    subtotal,
    isOpen,
    closeOrder,
    updateQuantity,
    removeItem,
    clearOrder,
  } = useOrder();
  const [placed, setPlaced] = useState(false);
  const [placedCount, setPlacedCount] = useState(0);
  const [orderNumber, setOrderNumber] = useState('');
  const [service, setService] = useState('pickup');
  const closeRef = useRef(null);
  const navigate = useNavigate();

  useLockBody(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 200);
    const onKey = (event) => {
      if (event.key === 'Escape') closeOrder();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeOrder]);

  useEffect(() => {
    if (isOpen) setPlaced(false);
  }, [isOpen]);

  const handlePlace = () => {
    if (!items.length) return;
    setOrderNumber(`EB-${Math.floor(1000 + Math.random() * 9000)}`);
    setPlacedCount(count);
    setPlaced(true);
    clearOrder();
  };

  const browseMenu = () => {
    closeOrder();
    navigate('/menu');
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeOrder();
          }}
        >
          <motion.aside
            className="drawer__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="drawer__head">
              <div>
                <p className="eyebrow">Your order</p>
                <h2 id="order-title">
                  {placed ? 'Order received' : 'Ready when you are'}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="drawer__close"
                onClick={closeOrder}
                aria-label="Close your order"
              >
                <X size={21} aria-hidden="true" />
              </button>
            </header>

            {placed ? (
              <div className="drawer__success" role="status">
                <span className="drawer__success-icon">
                  <Check size={30} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3>We’ll start brewing.</h3>
                <p>
                  Your order <strong>{orderNumber}</strong> is in. Come to the
                  counter at <strong>214 Weller Street</strong> in about 12–15
                  minutes and pay when you arrive.
                </p>
                <div className="drawer__success-meta">
                  <span>{service === 'pickup' ? 'Pickup at the counter' : 'Dine-in'}</span>
                  <span>
                    {placedCount} {placedCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <button type="button" className="btn btn--caramel" onClick={closeOrder}>
                  Back to the café
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="drawer__empty">
                <span className="drawer__empty-icon">
                  <ShoppingBag size={26} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <h3>Your cup is still empty.</h3>
                <p>
                  Explore the menu and add a drink or a bag of beans. We will
                  have it ready for you.
                </p>
                <button type="button" className="btn btn--dark" onClick={browseMenu}>
                  Explore the menu
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <>
                <div className="drawer__body">
                  <div className="drawer__service" role="group" aria-label="Service type">
                    <button
                      type="button"
                      className={service === 'pickup' ? 'is-active' : ''}
                      aria-pressed={service === 'pickup'}
                      onClick={() => setService('pickup')}
                    >
                      Pickup
                    </button>
                    <button
                      type="button"
                      className={service === 'dinein' ? 'is-active' : ''}
                      aria-pressed={service === 'dinein'}
                      onClick={() => setService('dinein')}
                    >
                      Dine-in
                    </button>
                  </div>

                  <ul className="drawer__items">
                    {items.map((item) => (
                      <li key={item.id} className="drawer-item">
                        <img
                          src={item.image}
                          alt=""
                          width="72"
                          height="88"
                          loading="lazy"
                        />
                        <div className="drawer-item__info">
                          <h3>{item.name}</h3>
                          <p>{formatPrice(item.price, item.unit)}</p>
                          <div className="drawer-item__controls">
                            <div className="qty qty--small" aria-label={`Quantity for ${item.name}`}>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label={`Decrease ${item.name} quantity`}
                              >
                                <Minus size={13} aria-hidden="true" />
                              </button>
                              <span>{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label={`Increase ${item.name} quantity`}
                              >
                                <Plus size={13} aria-hidden="true" />
                              </button>
                            </div>
                            <button
                              type="button"
                              className="drawer-item__remove"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name} from order`}
                            >
                              <Trash2 size={15} strokeWidth={1.6} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        <span className="drawer-item__total">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="drawer__foot">
                  <div className="drawer__row">
                    <span>Subtotal · {count} {count === 1 ? 'item' : 'items'}</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>
                  <p className="drawer__fine">
                    No payment now. Pay at the counter when you arrive. Every
                    order is made fresh.
                  </p>
                  <button type="button" className="btn btn--caramel drawer__place" onClick={handlePlace}>
                    Place order
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                  <button type="button" className="text-link drawer__continue" onClick={closeOrder}>
                    Keep browsing
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
