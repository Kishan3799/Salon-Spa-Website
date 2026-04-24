import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useCountUp — animates a numeric value from 0 to target when element enters viewport.
 * @param {number} target - The final number to count up to
 * @param {object} options - duration, ease, suffix, etc.
 * @returns {ref} — attach to the DOM element that displays the number
 */
export function useCountUp(target, options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration: options.duration ?? 2,
        ease: options.ease ?? 'power2.out',
        delay: options.delay ?? 0,
        roundProps: options.round !== false ? 'val' : undefined,
        onUpdate: () => {
          const val = options.round !== false
            ? Math.round(obj.val)
            : obj.val.toFixed(options.decimals ?? 0);
          el.textContent = (options.prefix ?? '') + val + (options.suffix ?? '');
        },
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, [target]);

  return ref;
}
