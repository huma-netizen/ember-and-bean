import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { menuItems } from '../data/menu';
import { roasts } from '../data/site';

const OrderContext = createContext(null);
const STORAGE_KEY = 'ember-bean-order-v1';
const MAX_QUANTITY = 20;
const CATALOG = new Map(
  [...menuItems, ...roasts].map((product) => [product.id, product]),
);

// Saved orders live in the browser and can be edited by hand. Never trust that
// data: keep only real catalogue items, take names and prices from our own data,
// and clamp the quantity to a sane range.
function loadOrder() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    const items = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const product = CATALOG.get(entry.id);
      if (!product) continue;
      const quantity = Math.floor(Number(entry.quantity));
      if (!Number.isFinite(quantity) || quantity < 1) continue;

      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, MAX_QUANTITY);
        continue;
      }
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit || '',
        image: product.image,
        quantity: Math.min(quantity, MAX_QUANTITY),
      });
    }
    return items;
  } catch {
    return [];
  }
}

export function OrderProvider({ children }) {
  const [items, setItems] = useState(loadOrder);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable in private mode. The order still works for this visit.
    }
  }, [items]);

  const addItem = useCallback((product, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, MAX_QUANTITY) }
            : item,
        );
      }
      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          unit: product.unit || '',
          image: product.image,
          quantity: Math.min(quantity, MAX_QUANTITY),
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) =>
            item.id === id
              ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
              : item,
          ),
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearOrder = useCallback(() => setItems([]), []);
  const openOrder = useCallback(() => setIsOpen(true), []);
  const closeOrder = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    return {
      items,
      count,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearOrder,
      isOpen,
      openOrder,
      closeOrder,
    };
  }, [
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearOrder,
    isOpen,
    openOrder,
    closeOrder,
  ]);

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used inside OrderProvider');
  }
  return context;
}
