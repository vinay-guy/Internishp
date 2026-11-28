import React, { useState, useEffect } from 'react';

/**
 * useAnimatedCounter hook
 * Smoothly counts up from 0 to target value with cubic ease-out.
 * Respects prefers-reduced-motion accessibility setting.
 */
export const useAnimatedCounter = (targetValue, duration = 1000) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Check for reduced motion preference
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(targetValue);
      return;
    }

    let start = 0;
    const end = typeof targetValue === 'number' ? targetValue : parseFloat(targetValue) || 0;
    if (isNaN(end) || end === 0) {
      setDisplayValue(targetValue);
      return;
    }

    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Cubic ease-out: 1 - (1 - t)^3
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * easeProgress;

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(end);
      }
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [targetValue, duration]);

  return displayValue;
};

/**
 * AnimatedCounter component
 * Renders an animated counter with support for prefixes, suffixes, decimals, and Indian locale formatting.
 */
export const AnimatedCounter = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1000,
  isCurrency = false,
  className = '',
}) => {
  const numericValue = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^0-9.-]/g, '')) || 0;
  const animatedNumber = useAnimatedCounter(numericValue, duration);

  let formattedNumber = '';
  if (isCurrency) {
    formattedNumber = Math.round(animatedNumber).toLocaleString('en-IN');
  } else if (decimals > 0) {
    formattedNumber = animatedNumber.toFixed(decimals);
  } else {
    formattedNumber = Math.round(animatedNumber).toString();
  }

  return (
    <span className={`inline-block tabular-nums transition-opacity ${className}`}>
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
};
