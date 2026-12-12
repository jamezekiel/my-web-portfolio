import { useEffect, useRef, useState } from "react";

const ASCII_CHARS = "@%#*+=-:. ";

export function AsciiImage({ src, alt, className = "" }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -999, y: -999 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const ctx = canvas.getContext("2d");
      const width = container.clientWidth || 420;
      const height = container.clientHeight || 420;

      canvas.width = width;
      canvas.height = height;

      // Sample image onto a small offscreen grid
      const cols = Math.floor(width / 7);
      const rows = Math.floor(height / 9);
      const offscreen = document.createElement("canvas");
      offscreen.width = cols;
      offscreen.height = rows;
      const offCtx = offscreen.getContext("2d");

      // Center-crop image to match container aspect ratio (object-cover)
      const scale = Math.max(cols / img.width, rows / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const offsetX = (cols - drawW) / 2;
      const offsetY = (rows - drawH) / 2;

      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const pixels = offCtx.getImageData(0, 0, cols, rows).data;

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, width, height);
      ctx.font = "bold 9px monospace";
      ctx.textBaseline = "top";

      const cellW = width / cols;
      const cellH = height / rows;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const alpha = pixels[i + 3];

          if (alpha < 40) continue;

          const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const charIndex = Math.floor((1 - brightness) * (ASCII_CHARS.length - 1));
          const char = ASCII_CHARS[charIndex] || ".";

          ctx.fillStyle = `rgba(229, 231, 235, ${Math.max(0.25, brightness)})`;
          ctx.fillText(char, x * cellW, y * cellH);
        }
      }
    };
  }, [src]);

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-3xl border border-gray-800 bg-[#050505] shadow-[0_0_40px_rgba(255,255,255,0.05)] select-none ${className}`}
    >
      {/* Default ASCII Layer */}
      <canvas ref={canvasRef} className="h-full w-full object-cover" />

      {/* Circular Magnifying Glass Reveal Layer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: isHovered ? 1 : 0,
          clipPath: `circle(95px at ${mousePos.x}px ${mousePos.y}px)`,
        }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full scale-105 object-cover"
        />
      </div>

      {/* Magnifying Glass Ring Border */}
      {isHovered && (
        <div
          className="pointer-events-none absolute size-47.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80 shadow-[0_0_25px_rgba(255,255,255,0.35)]"
          style={{ left: mousePos.x, top: mousePos.y }}
        />
      )}

      {/* Subtle ASCII Corner Tag */}
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-gray-800 bg-black/80 px-2.5 py-1 font-mono text-[10px] tracking-widest text-gray-400">
        [ASCII_MODE // HOVER_TO_SCAN]
      </span>
    </div>
  );
}
