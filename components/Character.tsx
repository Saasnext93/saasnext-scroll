
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface CharacterProps {
  scrollVelocity: number;
}

const Character: React.FC<CharacterProps> = ({ scrollVelocity }) => {
  const charRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!charRef.current) return;
    
    if (Math.abs(scrollVelocity) > 0.1) {
      gsap.to(charRef.current, {
        y: -15,
        rotation: scrollVelocity > 0 ? 8 : -8,
        duration: 0.2,
        repeat: 1,
        yoyo: true,
        overwrite: 'auto'
      });
    } else {
      gsap.to(charRef.current, {
        y: 0,
        rotation: 0,
        duration: 0.4,
        overwrite: 'auto'
      });
    }
  }, [scrollVelocity]);

  return (
    <div 
      ref={charRef}
      className="fixed left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col items-center pointer-events-none"
    >
      <div className="relative">
        <div className="w-14 h-14 bg-white rounded-full shadow-[0_0_40px_rgba(255,255,255,0.9)] animate-pulse" />
        <div className="absolute inset-0 w-14 h-14 bg-blue-400 rounded-full blur-2xl opacity-40 animate-ping" />
        
        <div className={`absolute top-5 left-4 flex gap-2 transition-transform duration-300 ${scrollVelocity > 0 ? 'translate-x-2' : scrollVelocity < 0 ? '-translate-x-2' : ''}`}>
          <div className="w-2.5 h-2.5 bg-black rounded-full" />
          <div className="w-2.5 h-2.5 bg-black rounded-full" />
        </div>
      </div>
      
      <div className="w-20 h-5 bg-black/40 blur-lg rounded-full mt-16 scale-x-125" />
    </div>
  );
};

export default Character;
