import React, { useState, useEffect, useRef } from 'react';

const ITEMS = [
  { id: 1, name: 'Feather', cost: 5, sound: 5, weight: 'light', icon: '🪶', color: '#e2e8f0' },
  { id: 2, name: 'Tomato', cost: 10, sound: 15, weight: 'medium', icon: '🍅', color: '#ef4444' },
  { id: 3, name: 'Shoe', cost: 15, sound: 20, weight: 'medium', icon: '👞', color: '#b45309' },
  { id: 4, name: 'Book', cost: 20, sound: 30, weight: 'medium', icon: '📘', color: '#3b82f6' },
  { id: 5, name: 'Rock', cost: 25, sound: 40, weight: 'heavy', icon: '🪨', color: '#6b7280' },
  { id: 6, name: 'Anvil', cost: 40, sound: 65, weight: 'extreme', icon: '⚙️', color: '#374151' }
];

// --- PROCEDURAL WEB AUDIO ENGINE ---
let audioCtx = null;
const getAudioContext = () => {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
};

const playSynthSound = (type) => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    if (type.startsWith('piano_note_')) {
      const keyIndex = parseInt(type.split('_')[2]) - 1;
      const frequencies = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00];
      const freq = frequencies[keyIndex] || 261.63;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    }
    if (type === 'broken_plink') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(85 + Math.random() * 10, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }
    if (type.startsWith('throw_')) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.4);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.1);
      gain.gain.linearRampToValueAtTime(0, now + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    }
    if (type === 'impact_light') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    }
    if (type === 'impact_medium') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(60, now + 0.15);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    }
    if (type === 'impact_heavy') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.linearRampToValueAtTime(40, now + 0.3);
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }
    if (type === 'impact_extreme') { 
      const metallicFrequencies = [440, 560, 880, 1200];
      metallicFrequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(idx === 0 ? 0.3 : 0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
      });
    }
    if (type === 'piano_crash') {
      for (let i = 0; i < 10; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(80 + Math.random() * 400, now);
        osc.frequency.linearRampToValueAtTime(30, now + 0.8);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.8);
      }
    }
    if (type === 'tada_win') {
      const notes = [261.63, 329.63, 392.00, 523.25];
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + index * 0.1);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.2, now + index * 0.1 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.1 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + index * 0.1);
        osc.stop(now + index * 0.1 + 0.5);
      });
    }
  } catch (e) { console.error("Audio failed", e); }
};

export default function PianoThrowGame() {
  const [points, setPoints] = useState(100);
  const [soundMeter, setSoundMeter] = useState(0);
  const [status, setStatus] = useState('playing'); 
  const [activeThrow, setActiveThrow] = useState(null);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const TARGET_SOUND = 100;

  class Particle {
    constructor(x, y, color, weight) {
      this.x = x; this.y = y; this.color = color; this.weight = weight; this.alpha = 1;
      if (weight === 'light') { this.size = Math.random() * 4 + 2; this.vx = (Math.random() - 0.5) * 3; this.vy = -(Math.random() * 2 + 1); this.gravity = -0.02; this.decay = Math.random() * 0.01 + 0.01; }
      else if (weight === 'medium') { this.size = Math.random() * 6 + 3; this.vx = (Math.random() - 0.5) * 8; this.vy = -(Math.random() * 6 + 4); this.gravity = 0.2; this.decay = Math.random() * 0.02 + 0.015; }
      else { this.size = Math.random() * 10 + 5; this.vx = (Math.random() - 0.5) * 12; this.vy = -(Math.random() * 8 + 6); this.gravity = 0.4; this.decay = Math.random() * 0.03 + 0.02; }
    }
    update() { this.x += this.vx; this.y += this.vy; this.vy += this.gravity; this.alpha -= this.decay; }
    draw(ctx) { ctx.save(); ctx.globalAlpha = Math.max(0, this.alpha); ctx.fillStyle = this.color; ctx.beginPath(); if (this.weight === 'heavy' || this.weight === 'extreme') ctx.rect(this.x, this.y, this.size, this.size); else ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  }

  const createExplosion = (color, weight) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const startX = canvas.width / 2; const startY = canvas.height - 40; 
    const count = weight === 'extreme' ? 60 : weight === 'heavy' ? 45 : 25;
    for (let i = 0; i < count; i++) particlesRef.current.push(new Particle(startX, startY, color, weight));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => { canvas.width = canvas.parentElement.clientWidth; canvas.height = canvas.parentElement.clientHeight; };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.update(); p.draw(ctx);
        if (p.alpha <= 0) particlesRef.current.splice(i, 1);
      }
      animationFrameRef.current = requestAnimationFrame(render);
    };
    render();
    return () => { window.removeEventListener('resize', resizeCanvas); cancelAnimationFrame(animationFrameRef.current); };
  }, []);

  const handleThrow = (item) => {
    if (status !== 'playing' || points < item.cost || activeThrow) return;
    setPoints((prev) => prev - item.cost);
    playSynthSound(`throw_${item.name.toLowerCase()}`);
    setActiveThrow(item);
    setTimeout(() => {
      playSynthSound(`impact_${item.weight}`);
      createExplosion(item.color, item.weight);
      setActiveThrow(null);
      setSoundMeter((prev) => {
        const newSound = prev + item.sound;
        if (newSound > TARGET_SOUND) {
          setStatus('broken');
          playSynthSound('piano_crash');
        } else if (newSound === TARGET_SOUND) {
          setStatus('won');
          playSynthSound('tada_win');
        } else if (points - item.cost <= 0) {
           setStatus('broken');
           playSynthSound('piano_crash');
        }
        return newSound;
      });
    }, 800);
  };

  const handlePianoKey = (index) => {
    if (status === 'broken') { playSynthSound('broken_plink'); return; }
    playSynthSound(`piano_note_${index + 1}`);
  };

  const resetGame = () => {
    setPoints(100); setSoundMeter(0); setStatus('playing'); setActiveThrow(null); particlesRef.current = [];
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-8 font-sans overflow-hidden relative">
      <style>{`
        @keyframes floatThrow { 0% { transform: translate(0, 0) rotate(0deg); opacity: 1; } 50% { transform: translate(0, -150px) rotate(180deg); } 100% { transform: translate(0, -300px) rotate(360deg); opacity: 0; } }
        @keyframes arcThrow { 0% { transform: translate(0, 0) scale(1); opacity: 1; } 50% { transform: translate(0, -200px) scale(1.2); } 100% { transform: translate(0, -300px) scale(1); opacity: 0; } }
        @keyframes heavyThrow { 0% { transform: translate(0, 0) scale(1); opacity: 1; } 40% { transform: translate(0, -100px) scale(1.1); } 100% { transform: translate(0, -300px) scale(0.9); opacity: 0; } }
        @keyframes extremeThrow { 0% { transform: translate(0, -500px) scale(2); opacity: 0; } 20% { opacity: 1; } 100% { transform: translate(0, -300px) scale(1); opacity: 0; } }
        @keyframes pianoShake { 0%, 100% { transform: translateX(0) rotate(0deg); } 25% { transform: translateX(-10px) rotate(-2deg); } 50% { transform: translateX(10px) rotate(2deg); } 75% { transform: translateX(-10px) rotate(-1deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        
        .anim-light { animation: floatThrow 0.8s ease-in-out forwards; }
        .anim-medium { animation: arcThrow 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards; }
        .anim-heavy { animation: heavyThrow 0.8s ease-in forwards; }
        .anim-extreme { animation: extremeThrow 0.8s cubic-bezier(0.7, 0, 1, 1) forwards; }
        .anim-shake { animation: pianoShake 0.4s ease-in-out; }
        
        .pdf-overlay {
          position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
          background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(10px);
          z-index: 9999; display: flex; flex-direction: column;
          align-items: center; justify-content: center; padding: 20px;
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>

      {/* PDF OVERLAY ON WIN */}
      {status === 'won' && (
        <div className="pdf-overlay">
          <div className="w-full max-w-5xl flex justify-between items-center mb-4 px-2">
            <h2 className="text-3xl font-black text-green-400 tracking-tighter">PORTFOLIO UNLOCKED</h2>
            <button 
              onClick={resetGame} 
              className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition-colors shadow-lg"
            >
              CLOSE [X]
            </button>
          </div>
          <div className="w-full max-w-5xl flex-1 bg-white rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-800">
            <object 
              data="/port.pdf" 
              type="application/pdf" 
              className="w-full h-full"
            >
              <div className="flex flex-col items-center justify-center h-full text-black p-10 text-center">
                 <p className="text-xl font-bold mb-4">PDF Viewer not supported by your browser.</p>
                 <a href="/port.pdf" target="_blank" className="bg-blue-600 text-white px-6 py-2 rounded-lg">Download Portfolio Directly</a>
              </div>
            </object>
          </div>
          <p className="mt-4 text-gray-400 text-sm font-mono">Mission Accomplished: 100/100 Harmony Reached</p>
        </div>
      )}

      {/* HUD Panel */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-12">
        <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-lg">
          <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Points</p>
          <p className="text-3xl font-mono text-blue-400">{points}</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-lg flex-1 mx-6">
          <div className="flex justify-between mb-2">
            <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Sound Meter</p>
            <p className="text-sm text-gray-400 font-bold">{Math.min(soundMeter, TARGET_SOUND)} / {TARGET_SOUND}</p>
          </div>
          <div className="w-full bg-gray-900 rounded-full h-6 border border-gray-600 overflow-hidden relative">
            <div className={`h-full transition-all duration-500 ${status === 'broken' ? 'bg-red-500' : 'bg-yellow-400'}`} style={{ width: `${Math.min((soundMeter / TARGET_SOUND) * 100, 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Stage Area */}
      <div className="relative mb-24 mt-12 flex justify-center w-full max-w-xl h-64">
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-30" />
        {activeThrow && (
          <div className="absolute bottom-0 z-20 pointer-events-none flex justify-center w-full">
            <div className={`text-6xl anim-${activeThrow.weight}`}>{activeThrow.name === 'Anvil' ? '🗜️' : activeThrow.icon}</div>
          </div>
        )}

        <div className={`absolute bottom-0 bg-black p-4 rounded-t-xl shadow-2xl border-b-8 border-gray-800 transition-all ${status === 'broken' ? 'anim-shake opacity-70 grayscale' : ''}`}>
          <div className="flex bg-white p-1 rounded-sm">
            {[0, 1, 2, 3, 4, 5].map((keyIndex) => (
              <button key={keyIndex} onClick={() => handlePianoKey(keyIndex)} className="w-16 h-48 bg-white border-2 border-gray-300 rounded-b-md mx-[1px] shadow-sm hover:bg-gray-100 active:bg-gray-200 active:h-46 transform origin-top transition-all">
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gray-200" />
              </button>
            ))}
          </div>
          
          {/* Failure Overlay (Broken Piano) */}
          {status === 'broken' && (
            <div className="absolute inset-0 bg-black/60 rounded-t-xl flex flex-col items-center justify-center z-40 backdrop-blur-sm">
              <h2 className="text-4xl font-bold mb-4 text-red-500">PIANO BROKE!</h2>
              <button onClick={resetGame} className="px-6 py-2 bg-white text-black font-bold rounded-full hover:bg-gray-200 active:scale-95 transition-transform">Try Again</button>
            </div>
          )}
        </div>
      </div>

      {/* Control Deck */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 w-full max-w-4xl">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => handleThrow(item)}
            disabled={status !== 'playing' || points < item.cost || activeThrow !== null}
            className="flex flex-col items-center p-4 bg-gray-800 rounded-xl border-2 border-transparent hover:border-blue-400 hover:bg-gray-700 disabled:opacity-50 transition-all active:scale-95 group relative"
          >
            <span className="text-4xl mb-3 group-hover:-translate-y-2 transition-transform duration-300">{item.name === 'Anvil' ? '🗜️' : item.icon}</span>
            <span className="font-bold text-sm">{item.name}</span>
            <div className="flex gap-2 mt-2 text-xs">
              <span className="text-blue-400 bg-blue-900/30 px-2 py-1 rounded">-{item.cost}P</span>
              <span className="text-yellow-400 bg-yellow-900/30 px-2 py-1 rounded">+{item.sound}S</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}