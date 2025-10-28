import React, { useEffect, useState, useCallback } from 'react';
import slides from './slides';

export default function App() {
  const [index, setIndex] = useState(0);
  const Slide = slides[index];

  const next = useCallback(
    () => setIndex((prev) => (prev + 1) % slides.length),
    []
  );

  const prev = useCallback(
    () => setIndex((prev) => (prev - 1 + slides.length) % slides.length),
    []
  );

  // Keyboard: Right/Up -> next slide, Left/Down -> previous slide
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault(); // avoid page scroll
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault(); // avoid page scroll
        prev();
      }
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [next, prev]);

  return (
    <div>
      <Slide />
      <div
        style={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          display: 'flex',
          gap: 10,
        }}
      >
        <button onClick={prev} title="Prev (use buttons)">
          Previous
        </button>
        <button onClick={next} title="Next (or press any arrow key)">
          Next
        </button>
      </div>
    </div>
  );
}
