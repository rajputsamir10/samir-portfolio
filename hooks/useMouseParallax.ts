"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export function useMouseParallax(strength = 16): {
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
} {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const mouseX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.2 });
  const mouseY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.2 });

  useEffect(() => {
    const onMouseMove = (event: MouseEvent): void => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const x = ((event.clientX - centerX) / centerX) * strength;
      const y = ((event.clientY - centerY) / centerY) * strength;

      rawX.set(x);
      rawY.set(y);
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [rawX, rawY, strength]);

  return { mouseX, mouseY };
}
