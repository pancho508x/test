export const MOTION_SELECTORS = {
  reveal: '[data-motion-reveal]',
} as const;

export const MOTION_DEFAULTS = {
  duration: 0.7,
  y: 18,
  stagger: 0.12,
  ease: 'power2.out',
} as const;