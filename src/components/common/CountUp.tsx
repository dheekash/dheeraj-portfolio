"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

/* A number that counts to its new value when it changes, so a changed figure is noticed.
   The tween runs on a motion value, outside React's render cycle. Visitors who prefer
   reduced motion get the new value at once. */
export function CountUp({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const reduce = useReducedMotion();
  const current = useMotionValue(value);
  const text = useTransform(current, (n) =>
    n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix,
  );

  useEffect(() => {
    if (reduce) {
      current.set(value);
      return;
    }
    const tween = animate(current, value, { duration: 0.6, ease: [0.16, 1, 0.3, 1] });
    return () => tween.stop();
  }, [value, reduce, current]);

  return <motion.span>{text}</motion.span>;
}
