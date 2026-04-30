import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Zap, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { Song } from '../types';
import { DUMMY_SONGS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentSong = DUMMY_SONGS[currentSongIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log('Audio playback blocked until user interaction', e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentSongIndex((prev) => (prev + 1) % DUMMY_SONGS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentSongIndex((prev) => (prev - 1 + DUMMY_SONGS.length) % DUMMY_SONGS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Audio playback blocked until user interaction', e));
      }
    }
  }, [currentSongIndex]);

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
    skipForward();
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current) {
      const duration = audioRef.current.duration;
      audioRef.current.currentTime = (newProgress / 100) * duration;
      setProgress(newProgress);
    }
  };

  return (
    <div id="music-player" className="w-full max-w-sm bg-black border-2 border-[#ff00ff] p-6 flex flex-col gap-6 relative group overflow-hidden">
      {/* Glitch Strips */}
      <div className="absolute top-0 right-10 w-4 h-full bg-[#ff00ff]/5 skew-x-12 pointer-events-none" />
      <div className="absolute bottom-0 left-20 w-8 h-full bg-[#00f2ff]/5 -skew-x-12 pointer-events-none" />

      <audio
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex gap-4 items-start">
        <div className="relative w-20 h-20 flex-shrink-0 border-2 border-[#00f2ff] p-1 bg-black">
          <motion.img
            key={currentSong.id}
            initial={{ filter: 'grayscale(1) contrast(4)' }}
            animate={{ filter: 'grayscale(0.5) contrast(1.5)' }}
            src={currentSong.coverUrl}
            alt={currentSong.title}
            className="w-full h-full object-cover grayscale brightness-75"
          />
          <div className="absolute inset-0 border border-[#ff00ff] translate-x-1 translate-y-1 -z-10" />
        </div>

        <div className="flex flex-col min-w-0">
          <h3 className="text-xl font-black text-[#00f2ff] uppercase leading-none truncate glitch">
            {currentSong.title}
          </h3>
          <p className="text-[#ff00ff] text-[10px] font-pixel tracking-tighter mt-1 opacity-80">
             &gt; ATTR: {currentSong.artist}
          </p>
          <div className="flex items-center gap-2 mt-3 font-mono text-[9px] text-zinc-500">
            <Zap className="w-3 h-3 text-[#ff00ff] animate-pulse" />
            BITRATE: 320KBPS_STABLE
          </div>
        </div>
      </div>

      {/* Visualizer Mockup */}
      <div className="h-10 flex items-end gap-[1px] overflow-hidden opacity-40">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: isPlaying ? [10, Math.random() * 40, 10] : 4 }}
            transition={{ repeat: Infinity, duration: 0.2 + Math.random() * 0.5 }}
            className="flex-1 bg-[#00f2ff]"
          />
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between font-mono text-[8px] text-zinc-600 mb-1">
          <span>PROGRESS_STREAM</span>
          <span>VAL: {Math.round(progress)}%</span>
        </div>
        <div className="relative h-2 w-full bg-zinc-900 border border-zinc-800 overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[#ff00ff]"
            style={{ width: `${progress}%` }}
          />
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          />
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <div className="flex gap-2">
          <button onClick={skipBackward} className="w-8 h-8 flex items-center justify-center border border-[#00f2ff] text-[#00f2ff] hover:bg-[#00f2ff] hover:text-black">
            <SkipBack className="w-4 h-4 fill-current" />
          </button>
          <button onClick={skipForward} className="w-8 h-8 flex items-center justify-center border border-[#00f2ff] text-[#00f2ff] hover:bg-[#00f2ff] hover:text-black">
            <SkipForward className="w-4 h-4 fill-current" />
          </button>
        </div>

        <button
          onClick={togglePlay}
          className="ui-button flex items-center gap-3 px-6"
        >
          {isPlaying ? (
             <><Pause className="w-4 h-4 fill-current" /> <span>PAUSE</span></>
          ) : (
             <><Play className="w-4 h-4 fill-current" /> <span>EXEC</span></>
          )}
        </button>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-zinc-900">
        <Activity className="w-4 h-4 text-[#ff00ff]" />
        <div className="flex-1 h-[2px] bg-zinc-800 flex items-center">
            <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#ff00ff] to-transparent opacity-20" />
        </div>
      </div>
    </div>
  );
};
