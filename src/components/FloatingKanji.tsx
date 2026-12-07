/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface FloatingKanjiProps {
  kanji: string;
}

export default function FloatingKanji({ kanji }: FloatingKanjiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sakura particles animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class
    class SakuraPetal {
      x = Math.random() * width;
      y = Math.random() * -height;
      size = Math.random() * 4 + 4;
      speedY = Math.random() * 0.8 + 0.4;
      speedX = Math.random() * 0.5 - 0.25;
      rotation = Math.random() * 360;
      rotationSpeed = Math.random() * 0.5 + 0.2;

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 30) * 0.2; // slight sway
        this.rotation += this.rotationSpeed;

        if (this.y > height) {
          this.y = -20;
          this.x = Math.random() * width;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.translate(this.x, this.y);
        c.rotate((this.rotation * Math.PI) / 180);
        
        // Sakura petal path
        c.beginPath();
        c.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
        c.fillStyle = 'rgba(232, 165, 176, 0.45)'; // Sakura blush with low opacity
        c.shadowBlur = 4;
        c.shadowColor = '#E3A5B0';
        c.fill();
        
        // Tiny dark center line
        c.beginPath();
        c.moveTo(-this.size, 0);
        c.lineTo(this.size, 0);
        c.strokeStyle = 'rgba(200, 100, 120, 0.15)';
        c.stroke();
        
        c.restore();
      }
    }

    const petals: SakuraPetal[] = Array.from({ length: 8 }, () => new SakuraPetal());

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      petals.forEach((petal) => {
        petal.update();
        petal.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div id="floating-kanji-container" className="fixed inset-0 pointer-events-none select-none z-0">
      {/* Tiny drifting falling petals */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Oversized kanji background watermark */}
      <div 
        id="kanji-watermark"
        className="absolute bottom-10 right-10 md:bottom-20 md:right-20 text-[25vw] md:text-[20vw] leading-none font-serif-jp text-gold/3 opacity-3 select-none pointer-events-none transition-all duration-1000 ease-in-out transform scale-110"
        key={kanji}
      >
        {kanji}
      </div>

      {/* Left elegant accent indicator line */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
        <span className="text-[10px] uppercase tracking-[0.4em] text-gold/20 rotate-90 origin-left whitespace-nowrap">
          間 — THE SPACE BETWEEN
        </span>
        <div className="w-[1px] h-32 bg-gold/10" />
      </div>
    </div>
  );
}
