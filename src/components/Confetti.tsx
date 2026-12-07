/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface ConfettiProps {
  active: boolean;
  onComplete?: () => void;
}

export default function Confetti({ active, onComplete }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    class Particle {
      x = Math.random() * width;
      y = Math.random() * -100 - 10;
      size = Math.random() * 6 + 4;
      speedY = Math.random() * 3 + 2;
      speedX = Math.random() * 2 - 1;
      color = '';
      rotation = Math.random() * 360;
      rotationSpeed = Math.random() * 2 - 1;

      constructor() {
        const colors = [
          '#C9A84C', // Gold
          '#F2D07A', // High Gold
          '#E8A5B0', // Sakura
          '#F5F0E8', // Paper white
          '#FFC0CB', // Pink
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 40) * 0.5;
        this.rotation += this.rotationSpeed;
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.translate(this.x, this.y);
        c.rotate((this.rotation * Math.PI) / 180);
        c.fillStyle = this.color;
        
        // Draw elegant rectangles or diamond flakes
        c.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        c.restore();
      }
    }

    const particles: Particle[] = Array.from({ length: 100 }, () => new Particle());

    let frameCount = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      let anyActive = false;
      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
        if (p.y < height) {
          anyActive = true;
        }
      });

      frameCount++;
      
      // Stop after 300 frames (approx 5 seconds)
      if (anyActive && frameCount < 300) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        if (onComplete) onComplete();
      }
    };

    render();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none select-none z-55"
    />
  );
}
