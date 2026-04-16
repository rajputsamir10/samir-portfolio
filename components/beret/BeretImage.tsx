"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { useMouseParallax } from "@/hooks/useMouseParallax";

/**
 * Animated 2D beret layer used as the primary identity element.
 * Replace this with the 3D beret scene once /public/models/beret.glb is ready.
 */
export default function BeretImage() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const { mouseX, mouseY } = useMouseParallax(12);

  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "380vh"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [1, 1.15, 0.92, 1.08, 0.96, 1],
  );

  return (
    <motion.div
      aria-hidden
      style={
        shouldReduceMotion
          ? undefined
          : {
              y,
              rotate,
              scale,
              x: mouseX,
              marginLeft: "-100px",
            }
      }
      className="beret pointer-events-none fixed left-1/2 top-16 z-40 hidden sm:block"
    >
      <motion.div style={shouldReduceMotion ? undefined : { y: mouseY }}>
        <Image
          src="/assets/beret.png"
          alt="NCC beret"
          width={200}
          height={200}
          priority
          className="select-none drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
        />
      </motion.div>
    </motion.div>
  );
}
