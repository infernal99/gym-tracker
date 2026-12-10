"use client";

import { useLayoutEffect, useRef } from "react";

const DURATION_MS = 750;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function formatNumber(n: number, decimals: number) {
  return n.toLocaleString("es-ES", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Counts up from 0 the first time it shows, then eases between values when
// the number changes (e.g. after saving a set). The final value is what's
// rendered (server HTML, no-JS, reduced motion); the count is written
// straight to the DOM from a layout effect, so it starts before the first
// paint instead of flashing the end value and jumping back to 0.
export function AnimatedNumber({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const render = (n: number) => {
      node.textContent = formatNumber(n, decimals) + suffix;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shown.current = value;
      render(value);
      return;
    }
    const origin = shown.current;
    const start = performance.now();
    render(origin);
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, (now - start) / DURATION_MS);
      shown.current = origin + (value - origin) * easeOutCubic(t);
      render(shown.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value, decimals, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatNumber(value, decimals) + suffix}
    </span>
  );
}
