import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useScrollReveal — reveals elements with a fade+translateY animation on scroll.
 * @param {object} options - GSAP/ScrollTrigger options
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll
      ? Array.from(el.querySelectorAll('[data-reveal]'))
      : [el];

    if (targets.length === 0) {
      // Animate the element itself
      const ctx = gsap.context(() => {
        gsap.fromTo(el,
          { opacity: 0, y: options.y ?? 40 },
          {
            opacity: 1,
            y: 0,
            duration: options.duration ?? 0.8,
            ease: options.ease ?? 'power2.out',
            delay: options.delay ?? 0,
            scrollTrigger: {
              trigger: el,
              start: options.start ?? 'top 88%',
              once: true,
            },
          }
        );
      });
      return () => ctx.revert();
    }

    const ctx = gsap.context(() => {
      targets.forEach((target, i) => {
        const dir = target.dataset.reveal || 'up';
        let from = { opacity: 0 };
        if (dir === 'up')    from = { opacity: 0, y: 50 };
        if (dir === 'down')  from = { opacity: 0, y: -50 };
        if (dir === 'left')  from = { opacity: 0, x: -60 };
        if (dir === 'right') from = { opacity: 0, x: 60 };
        if (dir === 'fade')  from = { opacity: 0 };
        if (dir === 'scale') from = { opacity: 0, scale: 0.85 };

        gsap.fromTo(target, from, {
          opacity: 1, y: 0, x: 0, scale: 1,
          duration: options.duration ?? 0.75,
          ease: options.ease ?? 'power2.out',
          delay: (options.stagger ?? 0.1) * i + (options.delay ?? 0),
          scrollTrigger: {
            trigger: target,
            start: options.start ?? 'top 88%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * useStaggerReveal — stagger-animates a list of children.
 * @param {object} options
 */
export function useStaggerReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const children = Array.from(el.children);

    const ctx = gsap.context(() => {
      gsap.fromTo(children,
        { opacity: 0, y: options.y ?? 40 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 0.7,
          ease: options.ease ?? 'power2.out',
          stagger: options.stagger ?? 0.12,
          delay: options.delay ?? 0,
          scrollTrigger: {
            trigger: el,
            start: options.start ?? 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return ref;
}
