import { useEffect, useState } from "react";

const BOOT_SEQUENCE = [
  { type: "cmd", text: "root@jumawan:~$ cd ~/workspaces/my-portfolio" },
  { type: "cmd", text: "root@jumawan:~/workspaces/my-portfolio$ ls -la" },
  { type: "output", text: "drwxr-xr-x  5 james  staff   160B  ./" },
  { type: "folder", text: "├── [DIR]  01_about_me/" },
  { type: "folder", text: "├── [DIR]  02_portfolio_projects/" },
  { type: "folder", text: "├── [DIR]  03_tech_stack/" },
  { type: "folder", text: "└── [DIR]  04_contact_&_feed/" },
  { type: "cmd", text: "root@jumawan:~/workspaces/my-portfolio$ ./open_portfolio.sh --ascii" },
  { type: "output", text: "[OK] Mounting AsciiImage & VerticalLightBeam..." },
];

export function TerminalLoader({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let lineTimer;
    let progressTimer;
    let exitTimer;

    // Step through terminal lines one by one
    lineTimer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev < BOOT_SEQUENCE.length) {
          return prev + 1;
        }
        clearInterval(lineTimer);
        return prev;
      });
    }, 220);

    // Fill the ASCII folder-unpacking progress bar
    progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          exitTimer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              onComplete?.();
            }, 450);
          }, 300);
          return 100;
        }
        return Math.min(100, prev + 5);
      });
    }, 105);

    return () => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => {
      onComplete?.();
    }, 250);
  };

  // Build 20-block ASCII progress bar
  const filledBlocks = Math.round((progress / 100) * 20);
  const emptyBlocks = 20 - filledBlocks;
  const asciiBar = `${"█".repeat(filledBlocks)}${"░".repeat(emptyBlocks)}`;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#050505] p-4 font-mono text-gray-200 transition-all duration-500 ${
        isExiting ? "pointer-events-none scale-105 opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle ASCII Dot Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#6b7280 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Terminal Window Box */}
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-gray-700 bg-black/90 shadow-[0_0_50px_rgba(255,255,255,0.08)]">
        {/* Terminal Top Title Bar */}
        <div className="flex items-center justify-between border-b border-gray-800 bg-gray-900/80 px-4 py-2.5 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-gray-600"></span>
            <span className="size-2.5 rounded-full bg-gray-500"></span>
            <span className="size-2.5 rounded-full bg-white"></span>
            <span className="ml-2 tracking-wider text-gray-300">
              bash — james@portfolio: ~
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="cursor-pointer border border-gray-700 bg-black px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-gray-400 transition hover:border-white hover:text-white"
          >
            [SKIP_BOOT]
          </button>
        </div>

        {/* Terminal Body Output */}
        <div className="flex min-h-72 flex-col justify-between p-5 text-xs leading-relaxed sm:p-7 sm:text-sm">
          <div className="flex flex-col gap-1.5">
            {BOOT_SEQUENCE.slice(0, visibleLines).map((line, index) => {
              if (line.type === "cmd") {
                return (
                  <p key={index} className="font-bold text-white">
                    {line.text}
                  </p>
                );
              }
              if (line.type === "folder") {
                return (
                  <p key={index} className="pl-2 text-gray-300">
                    {line.text}
                  </p>
                );
              }
              return (
                <p key={index} className="text-gray-500">
                  {line.text}
                </p>
              );
            })}

            {/* Blinking Terminal Cursor */}
            {visibleLines < BOOT_SEQUENCE.length && (
              <span className="mt-1 inline-block h-4 w-2 animate-pulse bg-white" />
            )}
          </div>

          {/* Bottom Folder Opening Progress Bar */}
          <div className="mt-6 border-t border-gray-800 pt-4">
            <div className="flex items-center justify-between text-[11px] tracking-widest text-gray-400">
              <span>
                {progress < 100
                  ? "[OPENING_DIRECTORY: MY-PORTFOLIO...]"
                  : "[ACCESS_GRANTED :: LAUNCHING_UI]"}
              </span>
              <span className="font-bold text-white">{progress}%</span>
            </div>
            <p className="mt-2 overflow-hidden text-xs tracking-tighter text-gray-200 sm:text-sm">
              [{asciiBar}]
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
