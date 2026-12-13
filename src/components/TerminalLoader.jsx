import { useEffect, useState } from "react";

const COMMANDS = [
  '> cd "My Portfolio"',
  "> code .",
];

export function TerminalLoader({ onComplete }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Finish after all commands have been typed
    if (lineIndex >= COMMANDS.length) {
      const exitTimer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => {
          onComplete?.();
        }, 400);
      }, 450);

      return () => clearTimeout(exitTimer);
    }

    const currentCmd = COMMANDS[lineIndex];

    // Type one character at a time
    if (charIndex < currentCmd.length) {
      const typeTimer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 45);
      return () => clearTimeout(typeTimer);
    }

    // Brief pause before moving to the next command line
    const nextLineTimer = setTimeout(() => {
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, 300);

    return () => clearTimeout(nextLineTimer);
  }, [lineIndex, charIndex, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#050505] p-6 font-mono text-green-400 transition-opacity duration-500 ${
        isExiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-md space-y-2 text-base sm:text-xl">
        {/* Completed lines */}
        {COMMANDS.slice(0, lineIndex).map((cmd, idx) => (
          <p key={idx} className="tracking-wide">
            {cmd}
          </p>
        ))}

        {/* Currently typing line + blinking green block cursor */}
        {lineIndex < COMMANDS.length && (
          <p className="tracking-wide">
            {COMMANDS[lineIndex].slice(0, charIndex)}
            <span className="ml-1 inline-block h-5 w-2.5 animate-pulse bg-green-400 align-middle" />
          </p>
        )}

        {/* Brief confirmation message right before opening */}
        {lineIndex >= COMMANDS.length && (
          <p className="pt-1 text-sm text-green-500/80 sm:text-base">
            Opening workspace...
          </p>
        )}
      </div>
    </div>
  );
}
