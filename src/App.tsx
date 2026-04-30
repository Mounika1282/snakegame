import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, Cpu, Database, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen relative bg-[#050505] flex flex-col overflow-x-hidden selection:bg-[#ff00ff] selection:text-black">
      <div className="noise-overlay" />
      
      {/* System Status Bar */}
      <header className="relative z-10 px-6 py-4 flex justify-between items-center border-b-2 border-[#00f2ff] bg-black/80 backdrop-blur-md">
        <div id="system-ident" className="flex items-center gap-4">
          <div className="w-12 h-12 border-2 border-[#ff00ff] flex items-center justify-center p-1">
            <div className="w-full h-full bg-[#ff00ff] flex items-center justify-center">
              <Cpu className="text-black w-6 h-6 animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-[0.4em] uppercase text-[#ff00ff] glitch">System.Arcade.v4</span>
            <span className="text-[10px] font-mono text-[#00f2ff]/60 uppercase tracking-widest">Core Status: OPERATIONAL // [0x3A2B]</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-12 text-[10px] font-pixel tracking-[0.2em] uppercase">
          <div className="flex items-center gap-2 text-[#00f2ff]">
            <Activity className="w-3 h-3" /> [ENCRYPTED_SIGNALS]
          </div>
          <div className="flex items-center gap-2 text-zinc-600">
            <Database className="w-3 h-3" /> [MEM_BUFFER_READY]
          </div>
        </div>
      </header>

      {/* Main Execution Grid */}
      <main className="relative z-10 flex-1 container mx-auto px-6 py-12 flex flex-col items-center justify-center gap-16 lg:flex-row lg:items-start lg:justify-between lg:py-20">
        
        {/* Module 01: Directive */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="lg:w-1/4 flex flex-col gap-10 order-2 lg:order-1"
        >
          <div className="flex flex-col gap-6">
            <div className="bg-[#ff00ff] text-black px-2 py-1 inline-block self-start font-pixel text-[10px]">DIRECTIVE_01</div>
            <h1 className="text-5xl font-black tracking-tighter leading-[0.8] uppercase text-[#00f2ff] glitch">
              EXECUTE <br />
              <span className="text-white">PROTO.GRID</span>
            </h1>
            <p className="text-[#00f2ff]/60 text-sm leading-tight font-mono border-l-2 border-[#ff00ff] pl-4">
              Accessing legacy neural network... <br/>
              Navigating fragmented memory pathways... <br/>
              Status: SYNTH_VIBE_ACTIVE.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-2 border-[#00f2ff]/20 p-4 bg-zinc-950/40 relative">
            <div className="absolute -top-3 -right-3 w-6 h-6 border-r-2 border-t-2 border-[#ff00ff]" />
            <span className="text-[10px] font-pixel text-[#ff00ff]">SYSTEM_METRICS</span>
            <div className="space-y-2">
              <div className="h-1 bg-[#00f2ff]/10 w-full overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                  className="h-full bg-[#00f2ff] w-1/3"
                />
              </div>
              <div className="flex justify-between font-mono text-[9px] text-[#00f2ff]/80">
                <span>BUFFERING...</span>
                <span>88.4%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Module 02: Core Process */}
        <motion.div 
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="order-1 lg:order-2 relative"
        >
          <div className="absolute -inset-4 border border-[#00f2ff]/30 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-4 py-1 border border-[#00f2ff] text-[10px] font-pixel mix-blend-difference">
            [CORE_FRAME_v2.0]
          </div>
          <SnakeGame />
        </motion.div>

        {/* Module 03: Audio Interface */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="lg:w-1/4 flex flex-col items-center lg:items-end gap-6 order-3"
        >
          <div className="w-full flex justify-end">
             <div className="bg-[#00f2ff] text-black px-2 py-1 inline-block self-end font-pixel text-[10px] mb-2">AUDIO_STREAM_0X</div>
          </div>
          <MusicPlayer />
          
          <div className="w-full max-w-sm mt-4 p-4 border border-zinc-800 bg-black/40 font-mono text-[10px] text-zinc-500 leading-none">
            <div className="flex items-center gap-2 mb-2">
              <Terminal className="w-3 h-3 text-[#ff00ff]" />
              <span className="text-[#ff00ff]">LOGD // AUD_OUT</span>
            </div>
            <p className="opacity-50">#Initializing driver...</p>
            <p className="opacity-50">#Frequency set: 44.1kHz</p>
            <p className="text-[#00f2ff]">#Vibe sync complete.</p>
          </div>
        </motion.div>
      </main>

      {/* Terminal Footer */}
      <footer className="relative z-10 h-10 flex items-center px-6 border-t border-[#00f2ff]/20 bg-black/90">
        <div className="flex items-center gap-8 w-full justify-between overflow-hidden whitespace-nowrap">
          <div className="text-[9px] font-mono text-zinc-500 flex gap-6 animate-marquee">
            <span>[SYS_CLK: 2026.04.30]</span>
            <span>[LOC: 0x7F221]</span>
            <span>[SIG_STR: MAX]</span>
            <span>[USR: MOUNIKAHC3]</span>
            <span>[ENCRYPT: TRUE]</span>
          </div>
          <div className="text-[10px] font-pixel text-[#ff00ff] glitch">UNAUTHORIZED ACCESS RESTRICTED</div>
        </div>
      </footer>
    </div>
  );
}
