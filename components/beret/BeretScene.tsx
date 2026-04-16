"use client";

import { useEffect } from "react";

import { initBeretScrollAnimations } from "@/lib/scrollAnimations";

import Beret3D from "./Beret3D";
import BeretImage from "./BeretImage";

/**
 * Main beret controller. Uses 2D image today and keeps 3D placeholder mounted for future swap.
 */
export default function BeretScene() {
  useEffect(() => {
    const cleanup = initBeretScrollAnimations();
    return cleanup;
  }, []);

  return (
    <div className="relative">
      <BeretImage />
      <Beret3D />
    </div>
  );
}
