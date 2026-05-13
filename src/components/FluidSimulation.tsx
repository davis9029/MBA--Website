import React, { useEffect, useRef } from 'react';

const FluidSimulation: React.FC = () => {
  const interactiveBlobRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  const mousePos = useRef({ curX: 0, curY: 0, tgX: 0, tgY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Centra a bolha no cursor (450px width / 2 = 225)
      mousePos.current.tgX = e.clientX - 225;
      mousePos.current.tgY = e.clientY - 225;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const move = () => {
      const { curX, curY, tgX, tgY } = mousePos.current;
      
      const newX = curX + (tgX - curX) / 15;
      const newY = curY + (tgY - curY) / 15;
      
      mousePos.current.curX = newX;
      mousePos.current.curY = newY;

      if (interactiveBlobRef.current) {
        interactiveBlobRef.current.style.transform = `translate(${Math.round(newX)}px, ${Math.round(newY)}px)`;
      }
      
      requestRef.current = requestAnimationFrame(move);
    };

    requestRef.current = requestAnimationFrame(move);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Noise Overlay */}
      <div 
        className="fixed inset-0 z-20 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Hero Gradient Container */}
      <div className="relative w-full h-full blur-[80px] bg-transparent">
        {/* Blob One (Roxo/Blue) */}
        <div 
          className="absolute w-[600px] h-[600px] rounded-full opacity-60 bg-[#0066FF] -top-[100px] -left-[100px] animate-fluid-move-1"
        />
        
        {/* Blob Two (Cyan) */}
        <div 
          className="absolute w-[500px] h-[500px] rounded-full opacity-60 bg-[#5de0e6] bottom-[-50px] right-[10%] animate-fluid-move-2"
        />

        {/* Interactive Blob (Deep Blue) */}
        <div 
          ref={interactiveBlobRef}
          className="absolute w-[450px] h-[450px] rounded-full opacity-60 bg-[#004aad] top-0 left-0"
        />
      </div>

      <style>{`
        @keyframes fluid-move-1 {
          from { transform: translate(0, 0) scale(1); }
          to { transform: translate(200px, 100px) scale(1.2); }
        }
        @keyframes fluid-move-2 {
          from { transform: translate(0, 0) scale(1); }
          to { transform: translate(-200px, -100px) scale(1.2); }
        }
        .animate-fluid-move-1 {
          animation: fluid-move-1 20s infinite alternate;
        }
        .animate-fluid-move-2 {
          animation: fluid-move-2 25s infinite alternate-reverse;
        }
      `}</style>
    </div>
  );
};

export default FluidSimulation;
