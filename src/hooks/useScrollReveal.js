import { useEffect, useRef } from 'react';

export function useScrollReveal(options = { threshold: 0.1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        currentRef.classList.add('active');
        observer.unobserve(currentRef); // Stop observing once it's revealed
      }
    }, options);

    observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [options]);

  return ref;
}
