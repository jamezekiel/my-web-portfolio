import { useEffect, useRef, useState } from "react";

const ASCII_CHARS = "@%#*+=-:. ";

export function AsciiImage({ src, alt, className = "" }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -999, y: -999 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    const renderAscii = () => {
      if (isCancelled) return;
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container || !img.complete || !img.naturalWidth) return;

      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));

      canvas.width = width;
      canvas.height = height;

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");

      const scale = Math.max(
        width / img.naturalWidth,
        height / img.naturalHeight
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) / 2;

      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const pixels = offCtx.getImageData(0, 0, width, height).data;

      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, width, height);

      const fontSize = width < 300 ? 7 : 8;
      const lineHeight = width < 300 ? 7 : 8;
      ctx.font = `bold ${fontSize}px monospace`;
      ctx.textBaseline = "top";
      const charWidth = ctx.measureText("M").width || fontSize * 0.6;

      for (let y = 0; y < height; y += lineHeight) {
        for (let x = 0; x < width; x += charWidth) {
          const px = Math.min(width - 1, Math.floor(x + charWidth / 2));
          const py = Math.min(height - 1, Math.floor(y + lineHeight / 2));
          const i = (py * width + px) * 4;

          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const alpha = pixels[i + 3];

          if (alpha < 40) continue;

          const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const charIndex = Math.floor(
            (1 - brightness) * (ASCII_CHARS.length - 1)
          );
          const char = ASCII_CHARS[charIndex] || ".";

          ctx.fillStyle = `rgba(229, 231, 235, ${Math.max(0.25, brightness)})`;
          ctx.fillText(char, x, y);
        }
      }
    };

    img.onload = renderAscii;
    window.addEventListener("resize", renderAscii);

    return () => {
      isCancelled = true;
      window.removeEventListener("resize", renderAscii);
    };
  }, [src]);

  const updatePointer = (clientX, clientY) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  const handleMouseMove = (e) => {
    updatePointer(e.clientX, e.clientY);
  };

  const handleTouchStart = (e) => {
    setIsHovered(true);
    if (e.touches[0]) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches[0]) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => setIsHovered(false)}
      className={`group relative aspect-square touch-none overflow-hidden select-none ${className}`}
    >
      {/* Default ASCII Canvas Layer */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Circular Magnifying Glass Reveal Layer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-150"
        style={{
          opacity: isHovered ? 1 : 0,
          clipPath: `circle(85px at ${mousePos.x}px ${mousePos.y}px)`,
        }}
      >
        <img
          src={src}
          alt={alt}
          className="block h-full w-full object-cover object-center"
        />
      </div>

      {/* Magnifying Glass Ring */}
      {isHovered && (
        <div
          className="pointer-events-none absolute size-42.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80 shadow-lg"
          style={{ left: mousePos.x, top: mousePos.y }}
        />
      )}
    </div>
  );
}
