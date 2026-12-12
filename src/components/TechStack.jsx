export function TechStack() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 font-mono sm:grid-cols-2 lg:grid-cols-3">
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
