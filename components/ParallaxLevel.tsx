
import React from 'react';
import { LevelData } from '../types';

interface ParallaxLevelProps {
  level: LevelData;
  index: number;
}

const ParallaxLevel: React.FC<ParallaxLevelProps> = ({ level, index }) => {
  return (
    <div 
      className="level-container relative h-screen w-screen flex-shrink-0 flex items-center justify-center overflow-hidden"
      style={{ perspective: '1000px', width: '100vw' }}
    >
      {/* Background Layer (Moves Slowest) */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 scale-110"
        style={{ backgroundImage: `url(${level.image})` }}
      />
      
      {/* Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-b ${level.color} pointer-events-none`} />

      {/* Decorative Elements Layer (Parallax Middle) */}
      <div className="absolute inset-0 flex items-center justify-around pointer-events-none">
        <div className="w-64 h-64 border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
        <div className="w-96 h-96 border border-white/5 rounded-full absolute -right-20 -top-20 animate-[spin_30s_linear_infinite_reverse]" />
      </div>

      {/* Content Layer (Parallax Front) */}
      <div className="relative z-10 max-w-4xl px-8 text-center">
        <span className="inline-block px-4 py-1 mb-4 text-[10px] font-black tracking-[0.3em] text-white uppercase bg-white/10 rounded-full backdrop-blur-md border border-white/20">
          Stage 0{index + 1}
        </span>
        <h2 className="text-6xl md:text-9xl font-black text-white mb-6 drop-shadow-2xl tracking-tighter leading-none">
          {level.title}
        </h2>
        <p className="text-lg md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto font-medium opacity-80">
          {level.description}
        </p>
      </div>

      {/* Ground Layer (Bottom) */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-12">
        <div className="flex gap-6">
           {[...Array(5)].map((_, i) => (
             <div key={i} className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
           ))}
        </div>
      </div>
    </div>
  );
};

export default ParallaxLevel;
