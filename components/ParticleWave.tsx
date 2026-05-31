"use client";

import { useEffect, useRef } from "react";

export default function ParticleWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Dotted wave ribbon parameters
    const cols = 140; // Horizontal density
    const rows = 18; // Vertical density (thickness of ribbon)
    let spacingX = width / cols;

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      
      // High-DPI (Retina) display support for crisp, premium particles
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      
      spacingX = width / cols;
    };

    let time = 0;
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);
      
      const cy = height / 2;
      
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacingX;
          
          // Organic, fluid wave math combining multiple frequencies
          const wave1 = Math.sin(i * 0.04 + time) * 70;
          const wave2 = Math.cos(i * 0.02 - time * 0.6) * 90;
          const wave3 = Math.sin(i * 0.08 + j * 0.1 + time * 1.2) * 15;
          
          // Dynamic spacing for a 3D ribbon fold/pinch effect
          const pinch = Math.cos(i * 0.05 + time * 0.8) * 8;
          const currentSpacingY = 16 + pinch;
          
          const ribbonOffsetY = (j - rows / 2) * currentSpacingY;
          const y = cy + wave1 + wave2 + wave3 + ribbonOffsetY;
          
          // Subtle size variation based on the 'Z' depth illusion
          const depth = Math.sin(i * 0.05 + time) + Math.cos(j * 0.1);
          const size = Math.max(0.5, 1.2 + depth * 0.6);
          
          // Fade edges smoothly into the sides of the screen
          const edgeFade = Math.min(1, Math.min(i, cols - i) / 15);
          
          // Vibrant multi-color gradient: sweeps beautifully through Cyan, Blue, Purple, and Pink!
          const hue = 240 + Math.sin(i * 0.03 + time * 0.5) * 80; 
          
          ctx.fillStyle = `hsla(${hue}, 100%, 65%, ${Math.min(1, Math.max(0.05, (0.4 + depth * 0.2) * edgeFade))})`;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      time += 0.018; // Smooth fluid animation speed
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -2,
        pointerEvents: "none",
        background: "transparent",
      }}
    />
  );
}
