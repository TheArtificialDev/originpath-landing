// Utility functions for animations and effects
import { useEffect, useState } from 'react';

// Hook for scroll-based parallax
export const useParallax = (speed: number = 0.5) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset * speed);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return offset;
};

// Hook for mouse tracking (magnetic effects)
export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: event.clientX,
        y: event.clientY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return mousePosition;
};

// Hook for element in view detection
export const useInView = (threshold: number = 0.1) => {
  const [isInView, setIsInView] = useState(false);
  const [ref, setRef] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold }
    );

    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return [setRef, isInView] as const;
};

// Utility for generating random values for particle systems
export const random = (min: number, max: number) => {
  return Math.random() * (max - min) + min;
};

// SVG path morphing utilities
export const interpolatePath = (path1: string, path2: string, progress: number) => {
  // Simplified path interpolation - in production, use a proper library like flubber
  return progress < 0.5 ? path1 : path2;
};

// Color utilities for gradients
export const generateGradient = (colors: string[], direction: string = 'to right') => {
  return `linear-gradient(${direction}, ${colors.join(', ')})`;
};

// Magnetic field effect calculation
export const calculateMagneticForce = (
  elementRect: DOMRect,
  mouseX: number,
  mouseY: number,
  strength: number = 0.3
) => {
  const elementCenterX = elementRect.left + elementRect.width / 2;
  const elementCenterY = elementRect.top + elementRect.height / 2;
  
  const deltaX = mouseX - elementCenterX;
  const deltaY = mouseY - elementCenterY;
  
  const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  const maxDistance = Math.max(elementRect.width, elementRect.height);
  
  if (distance > maxDistance) return { x: 0, y: 0 };
  
  const force = (maxDistance - distance) / maxDistance;
  
  return {
    x: deltaX * force * strength,
    y: deltaY * force * strength
  };
};

// Smooth scrolling utility
export const smoothScrollTo = (target: string | number, duration: number = 1000) => {
  const targetPosition = typeof target === 'string' 
    ? (document.querySelector(target) as HTMLElement)?.offsetTop || 0
    : target;

  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime: number | null = null;

  const animation = (currentTime: number) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
    window.scrollTo(0, run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  };

  requestAnimationFrame(animation);
};

// Easing function
const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
  t /= d / 2;
  if (t < 1) return c / 2 * t * t + b;
  t--;
  return -c / 2 * (t * (t - 2) - 1) + b;
};

// Debounce utility for performance
export const debounce = <T extends (...args: unknown[]) => unknown>(func: T, wait: number) => {
  let timeout: NodeJS.Timeout;
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle utility for performance
export const throttle = <T extends (...args: unknown[]) => unknown>(func: T, limit: number) => {
  let lastFunc: NodeJS.Timeout;
  let lastRan: number;
  return function executedFunction(...args: Parameters<T>) {
    if (!lastRan) {
      func(...args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(() => {
        if ((Date.now() - lastRan) >= limit) {
          func(...args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
};
