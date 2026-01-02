
import React from 'react';
import { LEVELS } from '../constants';

interface HUDProps {
  progress: number;
  currentLevelIndex: number;
  wisdom?: string;
}

const HUD: React.FC<HUDProps> = ({ progress, currentLevelIndex, wisdom }) => {
  return (
    <div className="fixed inset-0 z-[100] pointer-events-none flex flex-col justify-between p-6 md:p-12">
      {/* Top Bar */}
      <div className="flex justify-between items-start w-full">
        <div className="flex flex-col">
          <h1 className="text-white font-black text-2xl tracking-tighter flex items-center gap-2">
            <span className="w-8 h-8 bg-white text-black flex items-center justify-center rounded">S</span>
            SCROLLQUEST
          </h1>
          <div className="text-white/50 text-[10px] tracking-widest uppercase mt-1">Experimental Storytelling</div>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex gap-2 mb-2">
            {LEVELS.map((_, i) => (
              <div 
                key={i} 
                className={`w-3 h-3 rounded-full border transition-all duration-300 ${i === currentLevelIndex ? 'bg-white scale-125' : 'bg-transparent border-white/30'}`} 
              />
            ))}
          </div>
          <div className="text-white/70 text-sm font-mono tracking-tighter">
            Lvl. 0{currentLevelIndex + 1} // {Math.round(progress * 100)}% Complete
          </div>
        </div>
      </div>

      {/* Side Progress Bar (HP Bar Style) */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 h-48 w-2 bg-white/10 rounded-full overflow-hidden hidden md:block border border-white/5">
        <div 
          className="w-full bg-white transition-all duration-100 ease-out origin-top shadow-[0_0_15px_white]"
          style={{ height: `${progress * 100}%` }}
        />
      </div>

      {/* AI Wisdom Panel */}
      {wisdom && (
        <div className="max-w-xs md:max-w-md bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-lg self-start pointer-events-auto shadow-2xl transition-all hover:scale-[1.02]">
          <div className="text-[10px] text-blue-400 font-bold uppercase mb-1 tracking-widest">Aetherea's Guidance</div>
          <p className="text-white/90 text-xs italic leading-relaxed">
            "{wisdom}"
          </p>
        </div>
      )}

      {/* Bottom Prompt */}
      <div className="w-full flex justify-center">
        <div className="flex flex-col items-center gap-2 opacity-50 animate-bounce">
          <div className="text-white text-[10px] uppercase tracking-widest font-bold">Scroll to Explore</div>
          <div className="w-px h-8 bg-white/50" />
        </div>
      </div>
    </div>
  );
};

export default HUD;
