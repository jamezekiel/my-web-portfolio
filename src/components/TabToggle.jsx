export function TabToggle({ tabs, activeTab, onChange }) {
  return (
    <div className="mx-auto mt-8 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/4 p-2 font-mono shadow-xl backdrop-blur-2xl">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold tracking-widest transition-all duration-300 sm:px-5 sm:text-sm ${
            activeTab === tab.id
              ? "bg-white text-black shadow-lg"
              : "text-gray-300 hover:bg-white/10 hover:text-white"
          }`}
        >
          [{tab.label}]
        </button>
      ))}
    </div>
  );
}
