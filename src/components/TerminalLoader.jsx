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

    lineTimer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev < BOOT_SEQUENCE.length) {
          return prev + 1;
        }
        clearInterval(lineTimer);
        return prev;
      });
    }, 220);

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

  // 16-block bar fits cleanly on narrow 320px mobile screens
  const totalBlocks = 16;
  const filledBlocks = Math.round((progress / 100) * totalBlocks);
  const emptyBlocks = totalBlocks - filledBlocks;
  const asciiBar = `${"█".repeat(filledBlocks)}${"░".repeat(emptyBlocks)}`;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#050505] p-3 font-mono text-gray-200 transition-all duration-500 sm:p-4 ${
        isExiting ? "pointer-events-none scale-105 opacity-0" : "opacity-100"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#6b7280 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-gray-700 bg-black/90 shadow-2xl">
        <div className="flex items-center justify-between gap-2 border-b border-gray-800 bg-gray-900/80 px-3 py-2 text-[11px] text-gray-400 sm:px-4 sm:py-2.5 sm:text-xs">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <span className="size-2 shrink-0 rounded-full bg-gray-600 sm:size-2.5"></span>
            <span className="size-2 shrink-0 rounded-full bg-gray-500 sm:size-2.5"></span>
            <span className="size-2 shrink-0 rounded-full bg-white sm:size-2.5"></span>
            <span className="ml-1 truncate tracking-wider text-gray-300 sm:ml-2">
              bash — james@portfolio
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="shrink-0 cursor-pointer border border-gray-700 bg-black px-2 py-0.5 text-[10px] font-bold tracking-widest text-gray-400 transition hover:border-white hover:text-white sm:px-2.5"
          >
            [SKIP]
          </button>
        </div>

        <div className="flex min-h-64 flex-col justify-between p-4 text-[11px] leading-relaxed sm:min-h-72 sm:p-7 sm:text-sm">
          <div className="flex flex-col gap-1.5 wrap-break-word">
            {BOOT_SEQUENCE.slice(0, visibleLines).map((line, index) => {
              if (line.type === "cmd") {
                return (
                  <p key={index} className="font-bold break-all text-white sm:break-normal">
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

            {visibleLines < BOOT_SEQUENCE.length && (
              <span className="mt-1 inline-block h-3.5 w-2 animate-pulse bg-white sm:h-4" />
            )}
          </div>

          <div className="mt-5 border-t border-gray-800 pt-3.5 sm:mt-6 sm:pt-4">
            <div className="flex items-center justify-between gap-2 text-[10px] tracking-wider text-gray-400 sm:text-[11px] sm:tracking-widest">
              <span className="truncate">
                {progress < 100
                  ? "[OPENING: MY-PORTFOLIO...]"
                  : "[ACCESS_GRANTED :: READY]"}
              </span>
              <span className="shrink-0 font-bold text-white">{progress}%</span>
            </div>
            <p className="mt-2 overflow-hidden text-xs tracking-tight text-gray-200 sm:text-sm">
              [{asciiBar}]
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
