export function MaskLine({ children, className = '' }) {
  return (
    <span className={`line-mask ${className}`}>
      <span className="line-inner" data-line>
        {children}
      </span>
    </span>
  );
}

export default function SectionIntro({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) {
  return (
    <div
      className={`section-intro section-intro--${align} ${light ? 'section-intro--light' : ''} ${className}`}
    >
      {eyebrow && <p className="eyebrow eyebrow--rule" data-gsap>{eyebrow}</p>}
      <h2 className="section-intro__title">{title}</h2>
      {description && (
        <p className="section-intro__desc" data-gsap>
          {description}
        </p>
      )}
    </div>
  );
}
