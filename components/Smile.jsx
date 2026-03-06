// roboface.jsx
import { useEffect, useRef, useState } from 'react';

export default function RoboFace() {
  const smileOuterRef = useRef(null);
  const smileRef = useRef(null);

  // Smile subtle movement
  useEffect(() => {
    const outer = smileOuterRef.current;
    const smile = smileRef.current;

    if (!outer || !smile) return;

    const handlePointerMove = (e) => {
      const normX = e.clientX / window.innerWidth;
      const normY = e.clientY / window.innerHeight;

      // Subtle rotation (6deg max)
      const rotX = 6 - normY * 12;
      const rotY = -6 + normX * 12;
      outer.style.transform = `translate(-50%, -50%) rotateX(${rotX}deg) rotateY(${rotY}deg)`;

      // Small translation (10px max)
      const transX = -10 + normX * 20;
      const transY = -10 + normY * 20;
      smile.style.transform = `translate(${transX}px, ${transY}px)`;
    };

    const handlePointerLeave = () => {
      outer.style.transform = 'translate(-50%, -50%) rotateX(0deg) rotateY(0deg)';
      smile.style.transform = 'translate(0px, 0px)';
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <>
      {/* Smile */}
      <div
        ref={smileOuterRef}
        style={{
          position: 'absolute',
          top: '53.8%',
          left: '51.5%',
          transform: 'translate(-50%, -50%)',
          width: '8%',
          height: '6%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          transition: 'transform 500ms ease-out',
          perspective: '650px',
          filter: 'drop-shadow(0 0 6px #00ff7899)'
        }}
      >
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
        <svg 
          ref={smileRef}
          viewBox="0 0 1500 600" 
          style={{
            width: '100%',
            height: '100%',
            transformStyle: 'preserve-3d',
            transition: 'transform 500ms ease-out'
          }}
        >
          <defs>
            <pattern id="noisePattern" patternUnits="userSpaceOnUse" width="100" height="100">
             
            </pattern>
          </defs>
          <path 
            d="M 0,350 
               Q 0,50 200,20
               Q 400,-10 750,-10
               Q 1100,-10 1300,20
               Q 1500,50 1500,350
               Q 1500,470 1300,535
               Q 1100,600 750,600
               Q 400,600 200,535
               Q 0,470 0,350 Z" 
            fill="#2fee65" 
          />
          <path 
            d="M 0,350 
               Q 0,50 200,20
               Q 400,-10 750,-10
               Q 1100,-10 1300,20
               Q 1500,50 1500,350
               Q 1500,470 1300,535
               Q 1100,600 750,600
               Q 400,600 200,535
               Q 0,470 0,350 Z" 
            fill="url(#noisePattern)" 
            opacity="0.3"
          />
        </svg>
      </div>
    </>
  );
}