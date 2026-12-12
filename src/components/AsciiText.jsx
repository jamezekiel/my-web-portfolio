import { useEffect, useState, useCallback } from "react";

const GLYPHS = "@#$%&*+=-:/\\|<>[]{}~^01";

export function AsciiText({ text, className = "", scrambleOnHover = true }) {
  const [display, setDisplay] = useState(text);

  const runScramble = useCallback(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "\n") return char;
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 1 / 2;
      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, 22);

    return () => clearInterval(interval);
  }, [text]);

  useEffect(() => {
    const cleanup = runScramble();
    return cleanup;
  }, [runScramble]);

  return (
    <span
      onMouseEnter={scrambleOnHover ? runScramble : undefined}
      className={`font-mono ${className}`}
    >
      {display}
    </span>
  );
}
