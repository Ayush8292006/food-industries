import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/**
 * Masked split-line reveal for editorial headings.
 * Observes the outer non-transformed heading element so IntersectionObserver
 * fires reliably even with GSAP pinned sections or jump-scrolling.
 */
export default function RevealHeading({
  as: Tag = 'h2',
  lines,
  children,
  className = '',
  delay = 0,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const contentLines = lines || (typeof children === 'string' ? [children] : null);

  if (!contentLines) {
    return (
      <motion.div
        ref={ref}
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    );
  }

  return (
    <Tag ref={ref} className={className}>
      {contentLines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block will-change-transform"
            initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
            animate={
              inView || prefersReduced
                ? { y: '0%', opacity: 1 }
                : { y: '100%', opacity: 0 }
            }
            transition={{
              duration: prefersReduced ? 0.01 : 0.72,
              delay: prefersReduced ? 0 : delay + idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
