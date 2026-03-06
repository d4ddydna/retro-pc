"use client";

export default function CRTCanvas() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
        background: `
          linear-gradient(0deg, rgba(0, 255, 100, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 255, 100, 0.1) 1px, transparent 1px),
          radial-gradient(ellipse at center, rgba(0, 50, 30, 0.5) 0%, #000000 70%),
          #000000
        `,
        backgroundSize: "50px 50px, 50px 50px, 100% 100%, 100% 100%",
      }}
    />
  );
}