import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-500 font-pixel selection:bg-fuchsia-500/50 overflow-hidden relative flex flex-col">
      <div className="noise"></div>
      <div className="scanline"></div>
      
      {/* Header */}
      <header className="w-full p-8 flex justify-center items-center relative z-10 border-b border-fuchsia-900/50">
        <div className="flex flex-col items-center gap-1 screen-tear">
          <h1 className="text-4xl font-black tracking-[0.2em] text-fuchsia-500 drop-shadow-[2px_2px_0_rgba(0,255,249,1)] uppercase italic">
            SYSTEM_ERROR: SNAKE_V.01
          </h1>
          <p className="text-[10px] text-cyan-400/70 font-mono tracking-[0.5em] uppercase">
            [ STATUS: UNSTABLE // CORE_TEMP: CRITICAL ]
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-8 relative z-10 w-full max-w-7xl mx-auto">
        <div className="flex-1 w-full flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-600 to-cyan-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <SnakeGame />
          </div>
        </div>
        
        <div className="w-full lg:w-96 flex-shrink-0">
          <MusicPlayer />
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 border-t border-cyan-900/30 text-center text-fuchsia-500/40 font-mono text-[10px] relative z-10 tracking-widest uppercase">
        <p className="animate-pulse">_INPUT_REQUIRED: [ARROWS/WASD] // _PAUSE: [SPACE] // _CONNECTION: ESTABLISHED_</p>
      </footer>
    </div>
  );
}
