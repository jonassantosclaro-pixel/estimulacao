import React, { useEffect, useRef, useState } from "react";
import { Play, SkipForward, Volume2, VolumeX, RefreshCw } from "lucide-react";

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [phase, setPhase] = useState<"tracing" | "neurons" | "stabilize" | "fadeout">("tracing");
  const [elapsed, setElapsed] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [hasStarted, setHasStarted] = useState(true);
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{ osc: OscillatorNode; gain: GainNode }[]>([]);

  // Timer for phases
  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const currentElapsed = (Date.now() - startTime) / 1000;
      setElapsed(currentElapsed);

      if (currentElapsed < 2) {
        setPhase("tracing");
      } else if (currentElapsed < 4) {
        setPhase("neurons");
      } else if (currentElapsed < 6) {
        setPhase("stabilize");
      } else {
        setPhase("fadeout");
        clearInterval(interval);
        // Automatically complete slightly after fadeout triggers
        setTimeout(() => {
          onComplete();
        }, 1200);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Audio synthesis: Synthesize premium high-tech sound effects!
  // 1. [0-2s]: A rising pitch sub-drop & swoosh tracing sound.
  // 2. [2-4s]: Ambient tech pulses/neuron fire sound (subtle high-freq blips).
  // 3. [4-6s]: A warm corporate major chord stabilization drone.
  useEffect(() => {
    if (isMuted) {
      // Clean up existing synth nodes
      synthNodesRef.current.forEach((n) => {
        try { n.osc.stop(); } catch (e) {}
      });
      synthNodesRef.current = [];
      return;
    }

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.25, ctx.currentTime);
      masterGain.connect(ctx.destination);

      // Swoosh Oscillator
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(60, ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 2);
      
      gain1.gain.setValueAtTime(0, ctx.currentTime);
      gain1.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.5);
      gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2);

      osc1.connect(gain1);
      gain1.connect(masterGain);
      osc1.start();
      synthNodesRef.current.push({ osc: osc1, gain: gain1 });

      // Neuron Pulse Blips (2s to 4s)
      const blipTimer = setTimeout(() => {
        if (ctx.state === "closed") return;
        const playBlip = (time: number, freq: number) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, time);
          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(0.08, time + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(time);
          osc.stop(time + 0.4);
        };

        // Trigger a sequence of micro-neurons blips
        playBlip(ctx.currentTime, 880);
        playBlip(ctx.currentTime + 0.3, 1200);
        playBlip(ctx.currentTime + 0.6, 950);
        playBlip(ctx.currentTime + 1.0, 1500);
        playBlip(ctx.currentTime + 1.4, 1100);
      }, 2000);

      // Warm stabilization pad chord (4s to 6s)
      const padTimer = setTimeout(() => {
        if (ctx.state === "closed") return;
        const freqs = [130.81, 196.00, 261.63, 329.63, 392.00]; // C Major add9 feel
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(f, ctx.currentTime);
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.0);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
          osc.stop(ctx.currentTime + 3);
          synthNodesRef.current.push({ osc, gain });
        });
      }, 3800);

      return () => {
        clearTimeout(blipTimer);
        clearTimeout(padTimer);
        synthNodesRef.current.forEach((n) => {
          try { n.osc.stop(); } catch (e) {}
        });
        if (audioCtxRef.current) {
          audioCtxRef.current.close();
        }
      };
    } catch (err) {
      console.warn("Web Audio API not supported or blocked by browser:", err);
    }
  }, [isMuted]);

  // Canvas high-tech glowing energy particles background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      decay: number;
      targetX?: number;
      targetY?: number;
      speedFactor: number;

      constructor(x: number, y: number, angle?: number, speed?: number) {
        this.x = x;
        this.y = y;
        const a = angle !== undefined ? angle : Math.random() * Math.PI * 2;
        const s = speed !== undefined ? speed : Math.random() * 4 + 2;
        this.vx = Math.cos(a) * s;
        this.vy = Math.sin(a) * s;
        this.size = Math.random() * 2.5 + 1;
        this.color = Math.random() > 0.4 ? "#3b82f6" : "#67e8f9";
        this.alpha = Math.random() * 0.7 + 0.3;
        this.decay = Math.random() * 0.015 + 0.005;
        this.speedFactor = Math.random() * 0.05 + 0.02;
      }

      update(currentPhase: string) {
        if (currentPhase === "tracing") {
          // Trace the outer eye contours (elliptical orbits)
          const centerX = width / 2;
          const centerY = height / 2 - 20;
          const radiusX = 140;
          const radiusY = 75;

          // Pull particles toward the eye path contour
          const angle = Math.atan2(this.y - centerY, this.x - centerX);
          const destX = centerX + Math.cos(angle) * radiusX;
          const destY = centerY + Math.sin(angle) * radiusY;

          this.vx += (destX - this.x) * this.speedFactor;
          this.vy += (destY - this.y) * this.speedFactor;
          this.vx *= 0.85;
          this.vy *= 0.85;
        } else if (currentPhase === "neurons") {
          // Brain network mode - float around and snap to neural nodes
          this.vx += (Math.random() - 0.5) * 0.3;
          this.vy += (Math.random() - 0.5) * 0.3;
          this.vx *= 0.95;
          this.vy *= 0.95;
        } else {
          // Stabilization mode, slowly float outwards
          this.vx *= 0.9;
          this.vy *= 0.9;
          this.alpha -= 0.01;
        }

        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay * 0.2;
      }

      draw(c: CanvasRenderingContext2D) {
        if (this.alpha <= 0) return;
        c.save();
        c.globalAlpha = this.alpha;
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = this.color;
        c.shadowBlur = 10;
        c.shadowColor = this.color;
        c.fill();
        c.restore();
      }
    }

    const particles: Particle[] = [];

    // Neural nodes structure for Phase 2
    const brainNodes: { x: number; y: number; pulse: number; speed: number }[] = [];
    for (let i = 0; i < 24; i++) {
      // Circle points with random offset inside the central brain radius (around 60px)
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 55;
      brainNodes.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius - 10,
        pulse: Math.random(),
        speed: Math.random() * 0.08 + 0.04,
      });
    }

    // Window resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Initial burst
    const centerX = width / 2;
    const centerY = height / 2 - 20;
    for (let i = 0; i < 150; i++) {
      particles.push(new Particle(centerX, centerY));
    }

    let frameCount = 0;

    const render = () => {
      frameCount++;
      ctx.fillStyle = "rgba(7, 10, 19, 0.25)"; // Trails
      ctx.fillRect(0, 0, width, height);

      const currentCenterX = width / 2;
      const currentCenterY = height / 2 - 20;

      // Phase 1 Tracing: Add continuous trail tracing the eye contours
      if (elapsed < 2 && frameCount % 2 === 0) {
        // Trace eye contour
        const angle = (frameCount * 0.06) % (Math.PI * 2);
        const ex1 = currentCenterX + Math.cos(angle) * 140;
        const ey1 = currentCenterY + Math.sin(angle) * 75;
        const ex2 = currentCenterX - Math.cos(angle) * 140;
        const ey2 = currentCenterY - Math.sin(angle) * 75;
        particles.push(new Particle(ex1, ey1, angle + Math.PI / 2, 1));
        particles.push(new Particle(ex2, ey2, -angle - Math.PI / 2, 1));
      }

      // Phase 2 Neurons: Pulsing neural node lines in background
      if (elapsed >= 1.5 && elapsed < 4.2) {
        ctx.save();
        ctx.translate(currentCenterX, currentCenterY);

        // Update nodes pulsing
        brainNodes.forEach((node) => {
          node.pulse += node.speed;
          if (node.pulse > Math.PI * 2) node.pulse = 0;
        });

        // Draw connections between nearby nodes
        ctx.strokeStyle = "rgba(59, 130, 246, 0.12)";
        ctx.lineWidth = 1;
        for (let i = 0; i < brainNodes.length; i++) {
          for (let j = i + 1; j < brainNodes.length; j++) {
            const dx = brainNodes[i].x - brainNodes[j].x;
            const dy = brainNodes[i].y - brainNodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 50) {
              ctx.beginPath();
              ctx.moveTo(brainNodes[i].x, brainNodes[i].y);
              ctx.lineTo(brainNodes[j].x, brainNodes[j].y);
              ctx.stroke();
            }
          }
        }

        // Draw node circles
        brainNodes.forEach((node) => {
          const intensity = Math.sin(node.pulse) * 0.5 + 0.5;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 2 + intensity * 2, 0, Math.PI * 2);
          ctx.fillStyle = intensity > 0.7 ? "#67e8f9" : "#3b82f6";
          ctx.shadowBlur = 6 + intensity * 6;
          ctx.shadowColor = "#3b82f6";
          ctx.fill();
        });

        ctx.restore();

        // Emit small sparks inside brain area
        if (frameCount % 4 === 0) {
          const randomNode = brainNodes[Math.floor(Math.random() * brainNodes.length)];
          particles.push(new Particle(
            currentCenterX + randomNode.x,
            currentCenterY + randomNode.y,
            Math.random() * Math.PI * 2,
            Math.random() * 1.5 + 0.5
          ));
        }
      }

      // Update and draw particles
      let currentPhaseStr: string = "tracing";
      if (elapsed < 2) currentPhaseStr = "tracing";
      else if (elapsed < 4) currentPhaseStr = "neurons";
      else currentPhaseStr = "stabilize";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update(currentPhaseStr);
        p.draw(ctx);
        if (p.alpha <= 0 || p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [elapsed]);

  // Clean-up synths when component unmounts
  useEffect(() => {
    return () => {
      synthNodesRef.current.forEach((n) => {
        try { n.osc.stop(); } catch (e) {}
      });
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#070A13] select-none overflow-hidden transition-all duration-1000 ${
        phase === "fadeout" ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* High-tech Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Cyber Grid Lines Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Interactive Controls Overlay */}
      <div className="absolute top-6 left-6 right-6 flex justify-end items-center z-10 pointer-events-auto">
        {/* Audio and Skip Controls */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMuted(!isMuted)} 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-semibold font-mono tracking-wider transition cursor-pointer"
            title={isMuted ? "Ativar Áudio da Intro" : "Mudar para Mudo"}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#67E8F9]" />
                <span>Ativar Som</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#3b82f6] animate-bounce" />
                <span>Com Áudio</span>
              </>
            )}
          </button>

          <button 
            onClick={onComplete}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold font-mono tracking-wider transition cursor-pointer shadow-lg shadow-blue-500/20"
          >
            <span>Pular Intro</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* CENTERPIECE ANIMATION ELEMENT */}
      <div 
        className={`relative flex flex-col items-center justify-center text-center transition-all duration-1000 transform ${
          phase === "tracing" 
            ? "scale-105" 
            : phase === "neurons"
            ? "scale-110"
            : "scale-100" // Subtle elegant micro-zoom out in Phase 3
        }`}
      >
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
          
          {/* Neon Circular Radar Ring */}
          <div className={`absolute inset-0 border border-blue-500/10 rounded-full transition-transform duration-[4000ms] ease-out ${
            phase === "tracing" ? "scale-50 rotate-0" : "scale-100 rotate-180"
          }`} />

          {/* Golden/Blue Lens Flare Aura behind the logo in stabilization phase */}
          <div className={`absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 transition-all duration-1000 blur-3xl ${
            phase === "stabilize" ? "opacity-30 scale-100" : "opacity-5"
          }`} />

          {/* SVG Outline Tracing the Eye Outer Contour - Kept visible and glowing in all phases */}
          <svg 
            className="absolute inset-0 w-full h-full transition-opacity duration-1000 opacity-100"
            viewBox="0 0 300 300"
          >
            <defs>
              <linearGradient id="eyeGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#67E8F9" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
              <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Glowing Eye contour path */}
            <path 
              d="M 30,150 C 90,75 210,75 270,150 C 210,225 90,225 30,150 Z" 
              fill="none" 
              stroke="url(#eyeGlowGrad)" 
              strokeWidth="2.5"
              filter="url(#glow-filter)"
              className={`transition-all duration-1000 ${
                phase === "tracing" ? "stroke-[3px]" : "stroke-[2px] opacity-100"
              }`}
              style={{
                strokeDasharray: "800",
                strokeDashoffset: phase === "tracing" ? "800" : "0",
                transition: "stroke-dashoffset 2s cubic-bezier(0.25, 1, 0.5, 1), stroke 1s, opacity 1s"
              }}
            />

            {/* Glowing Inner Pupil ring */}
            <circle 
              cx="150" 
              cy="150" 
              r="45" 
              fill="none" 
              stroke="#67E8F9" 
              strokeWidth="2"
              filter="url(#glow-filter)"
              style={{
                strokeDasharray: "300",
                strokeDashoffset: phase === "tracing" ? "300" : "0",
                transition: "stroke-dashoffset 2s cubic-bezier(0.25, 1, 0.5, 1) 0.5s"
              }}
            />
          </svg>



          {/* Central Pulsing Brain Indicator during Phase 2 */}
          <div 
            className={`absolute w-28 h-28 bg-blue-500/10 rounded-full border border-blue-400/20 flex items-center justify-center transition-all duration-700 blur-sm pointer-events-none ${
              phase === "neurons" ? "opacity-70 scale-110" : "opacity-0 scale-50"
            }`}
          />
        </div>

        {/* METALLIC CHROME GLEAM TEXT AT THE BOTTOM */}
        <div className="mt-8 space-y-2">
          <h1 
            className={`text-2xl sm:text-3xl font-extrabold font-display uppercase tracking-[0.18em] transition-all duration-1000 ${
              phase === "tracing" 
                ? "opacity-40 translate-y-3 scale-95" 
                : "opacity-100 translate-y-0 scale-100"
            }`}
            style={{
              background: "linear-gradient(135deg, #e2e8f0 0%, #ffffff 25%, #94a3b8 50%, #ffffff 75%, #e2e8f0 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "chromeGleam 4s linear infinite",
              textShadow: "0 0 20px rgba(99,102,241,0.15)"
            }}
          >
            Estimulação Visual
          </h1>
          <p 
            className={`text-xs sm:text-sm font-semibold tracking-[0.35em] text-[#67E8F9] uppercase font-mono transition-all duration-1000 ${
              phase === "tracing"
                ? "opacity-0 translate-y-2"
                : "opacity-90 translate-y-0"
            }`}
          >
            Darlene Kloster
          </p>
        </div>
      </div>

      {/* Progress timeline indicator line at the very bottom */}
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 transition-all duration-100" style={{ width: `${Math.min((elapsed / 6) * 100, 100)}%` }} />

      {/* CSS Animation Overrides for metallic chrome text sheen */}
      <style>{`
        @keyframes chromeGleam {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
}
