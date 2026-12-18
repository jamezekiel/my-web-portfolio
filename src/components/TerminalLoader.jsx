import { useEffect, useState } from "react";

const COMMANDS = [
  '>_ Terminal',
  '// ls',
  '// cd "/My Portfolio"',
  "// code .",
];

export function TerminalLoader({ onComplete }) {
  const [hasStarted, setHasStarted] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  // 1. Wait 3 seconds after page reload before starting the typing animation
  useEffect(() => {
    const startDelay = setTimeout(() => {
      setHasStarted(true);
    }, 900);

    return () => clearTimeout(startDelay);
  }, []);

  // 2. Type commands and wait 3 seconds before closing into the portfolio
  useEffect(() => {
    if (!hasStarted) return;

    // Wait 3 seconds after all commands finish typing, then fade out
    if (lineIndex >= COMMANDS.length) {
      let fadeTimer;
      const closeDelay = setTimeout(() => {
        setIsExiting(true);
        fadeTimer = setTimeout(() => {
          onComplete?.();
        }, 3000);
      }, 1000);

      return () => {
        clearTimeout(closeDelay);
        clearTimeout(fadeTimer);
      };
    }

    const currentCmd = COMMANDS[lineIndex];

    // Type one character at a time
    if (charIndex < currentCmd.length) {
      const typeTimer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 65);
      return () => clearTimeout(typeTimer);
    }

    // Brief pause before moving to the next command line
    const nextLineTimer = setTimeout(() => {
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, 350);

    return () => clearTimeout(nextLineTimer);
  }, [hasStarted, lineIndex, charIndex, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex bg-[#050505] p-6 font-[Aldrich] text-green-400 transition-opacity duration-500 ${
        isExiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-2xl space-y-4 text-2xl sm:text-6xl">
        {/* Initial blinking green prompt during the 3s opening delay */}
        {!hasStarted && (
          <p className="tracking-wide">
            //
            <span className="ml-2 inline-block h-5 w-2.5 animate-pulse bg-green-400 align-middle" />
          </p>
        )}

        {/* Completed command lines */}
        {hasStarted &&
          COMMANDS.slice(0, lineIndex).map((cmd, idx) => (
            <p key={idx} className="tracking-wide">
              {cmd}
            </p>
          ))}

        {/* Currently typing command line + blinking green block cursor */}
        {hasStarted && lineIndex < COMMANDS.length && (
          <p className="tracking-wide">
            {COMMANDS[lineIndex].slice(0, charIndex)}
            <span className="ml-2 inline-block h-10 w-2.5 animate-pulse bg-green-400 align-middle" />
          </p>
        )}

        {/* Status message shown during the 3s closing delay */}
        {hasStarted && lineIndex >= COMMANDS.length && (
          <p className="pt-1 text-sm text-green-500/80 sm:text-base">
            Opening workspace
            <span className="ml-1.5 inline-block h-4 w-2 animate-pulse bg-green-400 align-middle" />
          </p>
        )}
      </div>
    </div>
  );
}
