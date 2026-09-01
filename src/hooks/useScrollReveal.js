import { useEffect, useRef } from 'react';

const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Attach a scroll-reveal IntersectionObserver to all `.reveal` elements
 * inside the given container ref. Call this hook in each section component.
 */
export function useScrollReveal(containerRef) {
    useEffect(() => {
        const container = containerRef?.current ?? document;
        const elements = container.querySelectorAll('.reveal');

        if (prefersReducedMotion) {
            elements.forEach(el => el.classList.add('visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
        );

        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, [containerRef]);
}
