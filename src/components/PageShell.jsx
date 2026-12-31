import { motion } from 'framer-motion';

export default function PageShell({ children, className = '' }) {
  return (
    <motion.main
      id="main-content"
      className={`page ${className}`}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
