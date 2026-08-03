"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

export default function Counter({ from = 0, to = 1000, duration = 1.6 }) {
  const ref = useRef<HTMLSpanElement>(null); // 👈 esto faltaba
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        if (ref.current) {
          ref.current.textContent = `+${Math.floor(value)}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, from, to, duration]);

  return <span ref={ref}>+{from}</span>;
}
