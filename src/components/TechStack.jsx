const TECH_ITEMS = [
  {
    name: "JAVASCRIPT",
    category: "Language",
    glow: "hover:border-yellow-400/60 hover:shadow-[0_0_25px_rgba(250,204,21,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" fill="none">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          d="M16.6 18.2c.4.7 1 1.2 2 1.2.8 0 1.4-.4 1.4-1 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.5-.6-2.4-1.4-2.4-3.1 0-1.5 1.2-2.7 3-2.7 1.3 0 2.2.5 2.9 1.6l-1.6 1c-.3-.6-.7-.9-1.3-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.5.2c1.7.7 2.7 1.5 2.7 3.2 0 1.8-1.4 2.8-3.4 2.8-1.9 0-3.1-.9-3.7-2.1l1.6-.9Zm-6.8.2c.3.5.6 1 1.3 1 .6 0 1-.3 1-1.3v-6.9h2v7c0 2.1-1.2 3.1-3 3.1-1.6 0-2.5-.8-3-1.8l1.7-1.1Z"
          fill="#000"
        />
      </svg>
    ),
  },
  {
    name: "REACT",
    category: "Frontend Library",
    glow: "hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#61DAFB]" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
    {
    name: "REACT NATIVE",
    category: "Mobile Framework",
    glow: "hover:border-sky-400/60 hover:shadow-[0_0_25px_rgba(56,189,248,0.18)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#38BDF8]" fill="none">
        <rect x="6.5" y="2" width="11" height="20" rx="2.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    ),
  },
  {
    name: "TAILWINDCSS",
    category: "CSS Framework",
    glow: "hover:border-sky-400/60 hover:shadow-[0_0_25px_rgba(56,189,248,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#38BDF8]" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
      </svg>
    ),
  },
  {
    name: "NODE.JS",
    category: "Runtime Environment",
    glow: "hover:border-green-500/60 hover:shadow-[0_0_25px_rgba(34,197,94,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#5FA04E]" fill="currentColor">
        <path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l7.44 4.3c.46.26 1.1.26 1.56 0l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3a1.54 1.54 0 0 0-.78-.2Zm0 2.05 6.95 4.02v8.04L12 19.98l-6.95-4.02V7.92L12 3.9Zm0 3.3c-2.32 0-3.8 1.1-3.8 2.66 0 1.62 1.25 2.18 3.26 2.38 2.42.24 2.6.6 2.6 1.08 0 .83-.67 1.18-2.24 1.18-1.98 0-2.4-.5-2.55-1.5H7.75c.18 2.1 1.55 2.9 4.07 2.9 2.35 0 3.85-.98 3.85-2.72 0-1.7-1.15-2.16-3.56-2.48-2.13-.28-2.3-.56-2.3-1.02 0-.62.53-1.08 2.19-1.08 1.48 0 2.02.32 2.25 1.34h1.52c-.23-1.85-1.45-2.74-3.77-2.74Z" />
      </svg>
    ),
  },
  {
    name: "NPM",
    category: "Package Manager",
    glow: "hover:border-red-500/60 hover:shadow-[0_0_25px_rgba(239,68,68,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" fill="none">
        <rect x="2" y="6" width="20" height="12" rx="2" fill="#CB3837" />
        <path
          d="M5 9v6h2.5v-4.5H9V15h1.5V9H5Zm7 0v7.5h2.5V15H17V9h-5Zm2.5 1.5h1v3h-1v-3ZM18 9v6h1.5v-4.5h.5V15H21V9h-3Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "VITE",
    category: "Frontend Build Tool",
    glow: "hover:border-purple-400/60 hover:shadow-[0_0_25px_rgba(192,132,252,0.18)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" fill="none">
        <defs>
          <linearGradient id="viteShield" x1="2" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#41D1FF" />
            <stop offset="100%" stopColor="#BD34FE" />
          </linearGradient>
          <linearGradient id="viteBolt" x1="10" y1="2" x2="15" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFEA83" />
            <stop offset="100%" stopColor="#FFA800" />
          </linearGradient>
        </defs>
        <path d="M21.5 4.8 12.4 21c-.2.3-.6.3-.8 0L2.5 4.8c-.2-.4.1-.8.5-.7l9 1.6c.1 0 .2 0 .3 0l8.7-1.6c.4-.1.7.3.5.7Z" fill="url(#viteShield)" />
        <path d="M16.2 2.5 9.8 3.8c-.2 0-.3.2-.3.4l-.4 6.6c0 .3.2.5.5.4l1.8-.4c.3-.1.6.2.5.5l-.5 2.7c-.1.3.2.6.5.5l1.1-.3c.3-.1.6.2.5.5l-.9 4.2c-.1.4.4.6.6.3l6.2-12.3c.2-.3-.1-.7-.4-.6l-1.9.4c-.3.1-.6-.2-.5-.5l1.2-4.2c.1-.3-.2-.6-.6-.5Z" fill="url(#viteBolt)" />
      </svg>
    ),
  },
    {
    name: "PYTHON",
    category: "Language",
    glow: "hover:border-blue-400/60 hover:shadow-[0_0_25px_rgba(96,165,250,0.18)]",
    svg: (
      <svg viewBox="0 0 128 128" className="size-10 shrink-0" fill="none">
        <defs>
          <linearGradient id="pyBlue" x1="12" y1="12" x2="78" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#387EB8" />
            <stop offset="100%" stopColor="#366994" />
          </linearGradient>
          <linearGradient id="pyYellow" x1="50" y1="50" x2="116" y2="116" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE052" />
            <stop offset="100%" stopColor="#FFC331" />
          </linearGradient>
        </defs>
        <path
          d="M63.4 9.5c-27.7 0-26 12-26 12v12.5h26.5v3.7H27s-17.8-2-17.8 25.9 15.5 26.9 15.5 26.9h9.3V77.5s-.5-15.5 15.3-15.5h26.3s14.8.2 14.8-14.3V24.1S92.6 9.5 63.4 9.5Zm-14.6 8.4c2.6 0 4.8 2.1 4.8 4.8s-2.1 4.8-4.8 4.8-4.8-2.1-4.8-4.8 2.1-4.8 4.8-4.8Z"
          fill="url(#pyBlue)"
        />
        <path
          d="M64.6 118.5c27.7 0 26-12 26-12V94H64.1v-3.7H101s17.8 2 17.8-25.9-15.5-26.9-15.5-26.9H94v13s.5 15.5-15.3 15.5H52.4s-14.8-.2-14.8 14.3v23.6s-2.2 14.6 27 14.6Zm14.6-8.4c-2.6 0-4.8-2.1-4.8-4.8s2.1-4.8 4.8-4.8 4.8 2.1 4.8 4.8-2.1 4.8-4.8 4.8Z"
          fill="url(#pyYellow)"
        />
      </svg>
    ),
  },
  {
    name: "FIREBASE",
    category: "Backend & Database",
    glow: "hover:border-amber-500/60 hover:shadow-[0_0_25px_rgba(245,158,11,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" fill="none">
        <path
          d="M4.5 17.5 7.4 3.2c.1-.6.9-.7 1.2-.2l2.6 4.9 3.1-5.8c.3-.5 1-.5 1.2.1l4 15.3-7.5 4.3-7.5-4.3Z"
          fill="#FFA000"
        />
        <path d="m4.5 17.5 7.5 4.3 7.5-4.3-2.5-9.6-12.5 9.6Z" fill="#FFCA28" />
        <path d="m12 21.8 7.5-4.3-2.5-9.6L12 12v9.8Z" fill="#F57C00" />
      </svg>
    ),
  },
  {
    name: "GITHUB",
    category: "Version Control",
    glow: "hover:border-white/60 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-white" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
        />
      </svg>
    ),
  },
  {
    name: "VERCEL",
    category: "Deployment & Hosting",
    glow: "hover:border-white/60 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-white" fill="currentColor">
        <path d="M12 3 22 20.5H2L12 3Z" />
      </svg>
    ),
  },
  {
    name: "CLAUDE",
    category: "AI Assistant",
    glow: "hover:border-orange-400/60 hover:shadow-[0_0_25px_rgba(217,119,87,0.2)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#D97757]" fill="currentColor">
        <path d="M12 2c.55 0 1 .45 1 1v5.17l3.66-3.66a1 1 0 1 1 1.41 1.41L14.41 9.59l5.01-1.34a1 1 0 1 1 .52 1.93L14.93 11.5l5.01 1.34a1 1 0 1 1-.52 1.93l-5.01-1.34 3.66 3.66a1 1 0 1 1-1.41 1.41L13 14.83V20a1 1 0 1 1-2 0v-5.17l-3.66 3.66a1 1 0 1 1-1.41-1.41l3.66-3.66-5.01 1.34a1 1 0 1 1-.52-1.93L9.07 11.5 4.06 10.16a1 1 0 1 1 .52-1.93l5.01 1.34-3.66-3.66a1 1 0 1 1 1.41-1.41L11 8.17V3c0-.55.45-1 1-1Z" />
      </svg>
    ),
  },
  {
    name: "GEMINI",
    category: "AI Assistant",
    glow: "hover:border-indigo-400/60 hover:shadow-[0_0_25px_rgba(129,140,248,0.2)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" fill="none">
        <defs>
          <linearGradient id="geminiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="50%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path
          d="M12 2C12.35 7.45 16.55 11.65 22 12C16.55 12.35 12.35 16.55 12 22C11.65 16.55 7.45 12.35 2 12C7.45 11.65 11.65 7.45 12 2Z"
          fill="url(#geminiGrad)"
        />
      </svg>
    ),
  },
];

export function TechStack() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 font-[Aldrich] sm:grid-cols-2 lg:grid-cols-3">
      {TECH_ITEMS.map((tech) => (
        <div
          key={tech.name}
          className={`flex items-center gap-4 rounded-2xl border border-white/15 bg-white/4 p-5 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 ${tech.glow}`}
        >
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5">
            {tech.svg}
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-wider text-white">
              {tech.name}
            </h3>
            <p className="text-xs text-gray-400">// {tech.category}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
