import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Reveal({ children, direction = 'up', delay = 0, className = '' }) {
  const ref = useScrollReveal();
  
  return (
    <div 
      ref={ref} 
      className={`reveal-${direction} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
