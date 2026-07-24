"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  duration = 1600,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.6,
  });

  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let animationFrame: number;
    let startTime: number | null = null;

    const animateCounter = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Animación suave al finalizar
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCurrentValue(value * easedProgress);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animateCounter);
      } else {
        setCurrentValue(value);
      }
    };

    animationFrame = requestAnimationFrame(animateCounter);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [duration, isInView, value]);

  const formattedValue = currentValue.toLocaleString("es-PE", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
}