import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'AI Neon Drive', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cybernetic Dreams', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Deep Learning Grooves', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress(duration ? (current / duration) * 100 : 0);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="bg-zinc-900 border border-fuchsia-500/50 shadow-[0_0_15px_rgba(217,70,239,0.3)] rounded-xl p-6 flex flex-col gap-4 w-[320px] max-w-full">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-fuchsia-400 drop-shadow-[0_0_5px_rgba(217,70,239,0.5)] truncate">
          {currentTrack.title}
        </h2>
        <p className="text-zinc-400 text-sm">Dummy AI Generated</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-3">
          <button 
            onClick={prevTrack}
            className="p-2 text-zinc-300 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 flex items-center justify-center bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full shadow-[0_0_15px_rgba(217,70,239,0.6)] transition-all transform hover:scale-105"
          >
            {isPlaying ? <Pause size={24} className="fill-current" /> : <Play size={24} className="fill-current ml-1" />}
          </button>
          
          <button 
            onClick={nextTrack}
            className="p-2 text-zinc-300 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      <div className="mt-4 pt-4 border-t border-zinc-800">
        <div className="flex flex-col gap-2">
          {TRACKS.map((track, idx) => (
            <button
              key={track.id}
              onClick={() => {
                if (currentTrackIndex === idx) {
                  togglePlay();
                } else {
                  setCurrentTrackIndex(idx);
                  setIsPlaying(true);
                }
              }}
              className={`text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-3 ${
                idx === currentTrackIndex 
                  ? 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 font-medium' 
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-transparent'
              }`}
            >
              <div className="w-4 h-4 flex items-center justify-center">
                {idx === currentTrackIndex && isPlaying ? (
                  <div className="flex items-end gap-0.5 h-3">
                    <div className="w-0.5 bg-fuchsia-400 animate-[bounce_1s_infinite]" />
                    <div className="w-0.5 bg-fuchsia-400 animate-[bounce_1s_infinite_100ms]" />
                    <div className="w-0.5 bg-fuchsia-400 animate-[bounce_1s_infinite_200ms]" />
                  </div>
                ) : (
                  <span className="text-xs opacity-70 border border-current rounded-full w-4 h-4 flex items-center justify-center">{idx + 1}</span>
                )}
              </div>
              {track.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
