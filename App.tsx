
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GoogleGenAI } from "@google/genai";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Character from './components/Character';
import ParallaxLevel from './components/ParallaxLevel';
import HUD from './components/HUD';
import { LEVELS, WORLD_WIDTH_VH } from './constants';

// Register plugin once
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const worldRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [wisdom, setWisdom] = useState<string>("Welcome traveler. The path ahead is forged by your own momentum.");
  
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());

  const fetchWisdom = useCallback(async (levelTitle: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a mystical guide in a side-scrolling creative journey. The traveler is currently in "${levelTitle}". Provide a single, poetic, encouraging sentence of wisdom (max 20 words) that relates to this stage of the creative process.`,
        config: {
            temperature: 0.9,
            maxOutputTokens: 50,
        }
      });
      if (response.text) {
        setWisdom(response.text.trim());
      }
    } catch (err) {
      console.error("Failed to fetch wisdom", err);
    }
  }, []);

  useEffect(() => {
    if (!worldRef.current || !containerRef.current) return;

    const world = worldRef.current;
    const totalSections = LEVELS.length + 1;
    const totalHorizontalTravel = (totalSections - 1) * 100;

    const ctx = gsap.context(() => {
      gsap.to(world, {
        x: `-${totalHorizontalTravel}vw`,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          onUpdate: (self) => {
            setProgress(self.progress);
            
            const activeIndex = Math.floor(self.progress * totalSections);
            const clampedIndex = Math.min(activeIndex, LEVELS.length - 1);
            
            if (clampedIndex !== currentLevel && clampedIndex < LEVELS.length) {
              setCurrentLevel(clampedIndex);
              fetchWisdom(LEVELS[clampedIndex].title);
            }

            const now = Date.now();
            const dt = (now - lastTime.current) / 1000;
            const dy = self.scroll() - lastScrollY.current;
            if (dt > 0) {
              const vel = dy / dt;
              setScrollVelocity(Math.max(-15, Math.min(15, vel * 0.01)));
            }
            lastScrollY.current = self.scroll();
            lastTime.current = now;
          },
        },
      });
    });

    return () => ctx.revert();
  }, [currentLevel, fetchWisdom]);

  return (
    <div className="relative bg-[#0a0a0a] min-h-screen">
      {/* The Scrollable Track - Defines the scroll height */}
      <div 
        ref={containerRef}
        className="w-full relative z-0" 
        style={{ height: `${WORLD_WIDTH_VH}vh` }} 
      />

      {/* Fixed Game World Overlay */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-10 pointer-events-none">
        
        {/* HUD Layer */}
        <HUD 
          progress={progress} 
          currentLevelIndex={currentLevel} 
          wisdom={wisdom}
        />

        {/* Character Layer */}
        <Character scrollVelocity={scrollVelocity} />

        {/* The Horizontal World */}
        <div 
          ref={worldRef}
          className="flex h-full w-max pointer-events-auto"
          style={{ willChange: 'transform' }}
        >
          {LEVELS.map((level, i) => (
            <ParallaxLevel key={level.id} level={level} index={i} />
          ))}

          {/* End Scene */}
          <div className="level-container relative h-screen w-screen flex-shrink-0 flex flex-col items-center justify-center bg-black">
            <div className="relative z-10 text-center px-8">
                <h3 className="text-white text-5xl md:text-7xl font-black mb-4 tracking-tighter">Journey Complete.</h3>
                <p className="text-white/40 uppercase tracking-[0.3em] text-xs mb-12">The world is yours to build.</p>
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-110 active:scale-95 transition-all flex items-center gap-3 mx-auto shadow-[0_0_30px_rgba(255,255,255,0.3)] pointer-events-auto"
                >
                  Restart Quest
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>
                </button>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
          20% { opacity: 0.6; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
