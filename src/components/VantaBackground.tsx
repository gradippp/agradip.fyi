"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
// @ts-expect-error: vanta does not have type definitions
import NET from "vanta/dist/vanta.net.min";

const VantaBackground = () => {
  const vantaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!vantaRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const effect = NET({
      el: vantaRef.current,
      THREE,
      mouseControls: false,
      touchControls: false,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x71717a,
      backgroundColor: 0x09090b,
      points: 12.0,
      maxDistance: 20.0,
      spacing: 16.0,
      showDots: false,
    });

    return () => effect?.destroy();
  }, []);

  return (
    <div
      ref={vantaRef}
      aria-hidden="true"
      className="fixed inset-0 -z-20 w-full h-full pointer-events-none opacity-60"
    />
  );
};

export default VantaBackground;
