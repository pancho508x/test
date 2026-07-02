import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { MOTION_DEFAULTS, MOTION_SELECTORS } from '@/lib/motion';
import { prefersReducedMotion } from '@/lib/reduced-motion';

let isRegistered = false;

function registerPlugins() {
  if (isRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  isRegistered = true;
}

export function clearMotion() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  gsap.killTweensOf(MOTION_SELECTORS.reveal);
}

export function runPageMotion() {
  if (typeof window === 'undefined' || prefersReducedMotion()) {
    return;
  }

  registerPlugins();
  clearMotion();

  const revealElements = gsap.utils.toArray<HTMLElement>(MOTION_SELECTORS.reveal);

  revealElements.forEach((element, index) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        y: MOTION_DEFAULTS.y,
      },
      {
        opacity: 1,
        y: 0,
        duration: MOTION_DEFAULTS.duration,
        ease: MOTION_DEFAULTS.ease,
        delay: Math.min(index * MOTION_DEFAULTS.stagger, 0.36),
        scrollTrigger: {
          trigger: element,
          start: 'top 84%',
          once: true,
        },
      },
    );
  });
}

export function initializeMotionLifecycle() {
  if (typeof window === 'undefined') {
    return;
  }

  const handlePageLoad = () => {
    runPageMotion();
  };

  const handleBeforeSwap = () => {
    clearMotion();
  };

  document.addEventListener('astro:page-load', handlePageLoad);
  document.addEventListener('astro:before-swap', handleBeforeSwap);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handlePageLoad, { once: true });
  } else {
    handlePageLoad();
  }
}