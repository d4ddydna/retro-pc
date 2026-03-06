"use client";
import { useEffect, useRef, useState } from "react";
import type { JSX } from "react";
import styles from "./FollowingEye.module.css";

export default function FollowingEyes(): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftBallRef = useRef<HTMLDivElement | null>(null);
  const rightBallRef = useRef<HTMLDivElement | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);

  // Random blinking effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 120);
    }, Math.random() * 3000 + 2000); // Blink every 2-5 seconds

    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent): void => {
      const container = containerRef.current;
      const leftBall = leftBallRef.current;
      const rightBall = rightBallRef.current;
      
      if (!container || !leftBall || !rightBall) return;
      
      const rect = container.getBoundingClientRect();
      const rawX = ((e.clientX - rect.left) / rect.width) * 100;
      const rawY = ((e.clientY - rect.top) / rect.height) * 100;
      
      // Create upside-down triangle range: more movement at top, less at bottom
      const verticalScale = 1 - (rawY / 100) * 0.7; // Scale from 1.0 at top to 0.3 at bottom
      const x = 50 + (rawX - 50) * verticalScale;
      const y = rawY;

      [leftBall, rightBall].forEach((ball) => {
        ball.style.left = `${x}%`;
        ball.style.top = `${y}%`;
        ball.style.transform = `translate(-${x}%, -${y}%)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Subtle container movement
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handlePointerMove = (e: PointerEvent): void => {
      const normX = e.clientX / window.innerWidth;
      const normY = e.clientY / window.innerHeight;

      // Subtle rotation (6deg max for horizontal, 4deg for vertical)
      const rotX = 4 - normY * 8;
      const rotY = -6 + normX * 12;
      
      // Small translation in viewport units (responsive to screen size)
      const transX = -1 + normX * 2; // -1vw to 1vw
      const transY = -0.7 + normY * 1.4; // -0.7vh to 0.7vh

      container.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translate(${transX}vw, ${transY}vh)`;
    };

    const handlePointerLeave = (): void => {
      const container = containerRef.current;
      if (container) {
        container.style.transform = 'rotateX(0deg) rotateY(0deg) translate(0vw, 0vh)';
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className={`${styles.wrapper} ${isBlinking ? 'blink' : ''}`}
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 500ms ease-out',
        perspective: '650px'
      }}
    >
      <Eye ballRef={leftBallRef} />
      <Eye ballRef={rightBallRef} />
      
      {/* Screen overlay effect */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: 'url(https://assets.codepen.io/16327/noise-e82662fe.png)',
        opacity: 0.15,
        mixBlendMode: 'overlay',
        zIndex: 20
      }} />
      
      {/* Blink Animation */}
      <style>{`
        .blink .${styles.eye} {
          animation: blink 120ms linear;
        }

        @keyframes blink {
          0% {
            transform: scaleY(1);
          }
          50% {
            transform: scaleY(0.1);
          }
          100% {
            transform: scaleY(1);
          }
        }
        
        .${styles.ball} {
          filter: contrast(1.1) brightness(1.05);
        }
        
        .${styles.ball}::before {
          content: '';
          position: absolute;
          inset: -2px;
          background: 
            repeating-linear-gradient(
              0deg,
              transparent 0px,
              rgba(0, 0, 0, 0.05) 1px,
              transparent 2px,
              transparent 4px
            );
          pointer-events: none;
          z-index: 1;
        }
        
        .${styles.ball}::after {
          content: '';
          position: absolute;
          inset: 0;
          background: 
            linear-gradient(90deg, 
              rgba(255, 0, 0, 0.03) 0%,
              transparent 33%,
              rgba(0, 255, 0, 0.03) 66%,
              rgba(0, 0, 255, 0.03) 100%
            );
          pointer-events: none;
          z-index: 2;
          animation: rgbShift 2s infinite;
        }
        
        @keyframes rgbShift {
          0%, 100% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(0.5px);
          }
        }
      `}</style>
    </div>
  );
}

interface EyeProps {
  ballRef: React.RefObject<HTMLDivElement | null>;
}

function Eye({ ballRef }: EyeProps): JSX.Element {
  return (
    <div className={styles.eye}>
      <div className={styles.shut}>
        <span />
      </div>
      <div ref={ballRef} className={styles.ball} />
    </div>
  );
}