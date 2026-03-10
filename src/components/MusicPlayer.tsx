import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Drive',
    artist: 'AI Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'Cyber City',
    artist: 'AI Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: 'Synthwave Dreams',
    artist: 'AI Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="bg-black border-4 border-fuchsia-900/50 p-8 shadow-[8px_8px_0_rgba(217,70,239,0.2)] w-full max-w-md mx-auto relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-fuchsia-500 opacity-50"></div>
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-32 h-32 bg-zinc-900 border-4 border-cyan-500 flex items-center justify-center mb-8 relative overflow-hidden screen-tear">
          <div className={`absolute inset-0 bg-fuchsia-500/10 ${isPlaying ? 'animate-pulse' : ''}`}></div>
          <div className="text-[10px] text-cyan-400 font-mono absolute top-2 left-2 opacity-50 tracking-tighter">_SIGNAL_</div>
          <div className="w-12 h-12 border-2 border-fuchsia-500 rotate-45 flex items-center justify-center">
             <div className="w-4 h-4 bg-cyan-400 animate-ping"></div>
          </div>
        </div>

        <div className="text-center mb-8 w-full">
          <h3 className="text-2xl font-black text-fuchsia-500 tracking-[0.1em] mb-2 uppercase italic truncate drop-shadow-[2px_2px_0_rgba(0,255,249,1)]">
            {currentTrack.title}
          </h3>
          <p className="text-[10px] text-cyan-400 font-mono tracking-[0.4em] uppercase opacity-70">
            [ SOURCE: {currentTrack.artist} ]
          </p>
        </div>

        {/* Progress Bar */}
        <div 
          className="w-full h-4 bg-zinc-900 border-2 border-fuchsia-900/50 mb-8 cursor-pointer relative overflow-hidden"
          onClick={handleProgressClick}
        >
          <div 
            className="absolute top-0 left-0 h-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] transition-all duration-100"
            style={{ width: `${progress}%` }}
          ></div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[8px] text-white/30 font-mono tracking-[0.5em]">_BUFFERING_STREAM_</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8 w-full">
          <button 
            onClick={handlePrev}
            className="p-3 border-2 border-cyan-900 text-cyan-400 hover:bg-cyan-900/30 transition-all hover:scale-110"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-20 h-20 bg-fuchsia-600 text-black flex items-center justify-center shadow-[4px_4px_0_rgba(34,211,238,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
          >
            {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1" />}
          </button>
          
          <button 
            onClick={handleNext}
            className="p-3 border-2 border-cyan-900 text-cyan-400 hover:bg-cyan-900/30 transition-all hover:scale-110"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="absolute top-0 right-0 p-2 text-fuchsia-900 hover:text-cyan-400 transition-colors"
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </div>
  );
}
