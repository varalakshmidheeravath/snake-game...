import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-cyan-500/30 overflow-hidden relative font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
        
        <header className="text-center mb-8 md:mb-12 w-full">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 italic">
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 to-cyan-600 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">NEON</span>
            <span className="text-white mx-2">&times;</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-fuchsia-400 to-rose-600 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)]">GROOVES</span>
          </h1>
          <p className="text-zinc-500 font-mono tracking-[0.2em] text-xs md:text-sm uppercase font-bold">Cybernetic Arcade Simulator</p>
        </header>

        <div className="flex flex-col xl:flex-row items-center xl:items-start justify-center gap-10 xl:gap-20 w-full max-w-7xl">
          
          <div className="w-full xl:w-auto flex justify-center order-2 xl:order-1 pt-4">
            <MusicPlayer />
          </div>

          <div className="w-full xl:w-auto flex justify-center order-1 xl:order-2 shrink-0 relative">
            <SnakeGame />
          </div>

        </div>

      </div>
    </div>
  );
}
