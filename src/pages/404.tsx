import React, { useEffect, useRef } from "react";

export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const letters = "01";
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(0,0,0,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#9ca7ef";
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
          drops[i] = 0;
        }

        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-white font-mono flex items-center justify-center relative overflow-hidden">

      {/* MATRIX */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-50 pointer-events-none"
      />

      {/* CONTENT */}
      <div className="text-center z-10">

        <h1 className="text-[120px] font-black glitch select-none">
          404
        </h1>

        <p className="text-xl opacity-70 mt-4">
          You shouldn't be here
        </p>

        <a
          href="/"
          className="inline-block mt-8 px-6 py-3 border border-[#a4a9ed] hover:bg-[#a4a9ed] hover:text-black transition-all uppercase text-sm tracking-widest"
        >
          Zurück zur Arena
        </a>

      </div>

      {/* GLITCH STYLE */}
      <style>{`
        .glitch {
          text-shadow:
            0 0 10px #00ffcc,
            2px 2px #ff00c8,
            -2px -2px #00ffff;
          animation: glitch 1s infinite;
        }

        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-3px, 3px); }
          40% { transform: translate(3px, -3px); }
          60% { transform: translate(-2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
      `}</style>
    </div>
  );
}