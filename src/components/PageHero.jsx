import { motion, useReducedMotion } from 'framer-motion';

const lineVariants = {
  hidden: { y: '105%' },
  show: (index) => ({
    y: '0%',
    transition: { duration: 0.95, delay: 0.16 + index * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function PageHero({
  eyebrow,
  titleLines,
  description,
  image,
  imageAlt,
  align = 'left',
  children,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section className={`subhero subhero--${align}`}>
      <div className="subhero__bg" data-parallax-wrap aria-hidden="true">
        <img
          src={image}
          alt=""
          width="1600"
          height="900"
          data-parallax="8"
          decoding="async"
        />
      </div>
      <div className="subhero__shade" aria-hidden="true" />

      <div className="container subhero__inner">
        <motion.p
          className="eyebrow eyebrow--light eyebrow--rule"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          {eyebrow}
        </motion.p>

        <h1 className="subhero__title">
          {titleLines.map((line, index) => (
            <span className="subhero__line-mask" key={index}>
              <motion.span
                className="subhero__line"
                custom={index}
                variants={lineVariants}
                initial={reduceMotion ? false : 'hidden'}
                animate="show"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {description && (
          <motion.p
            className="subhero__desc"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
          >
            {description}
          </motion.p>
        )}

        {children && (
          <motion.div
            className="subhero__actions"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52 }}
          >
            {children}
          </motion.div>
        )}
      </div>

      {imageAlt && <span className="sr-only">{imageAlt}</span>}
    </section>
  );
}
