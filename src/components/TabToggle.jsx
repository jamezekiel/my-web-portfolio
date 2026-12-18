export function TabToggle({ tabs, activeTab, onChange }) {
  return (
    <div className="mx-auto mt-6 flex w-fit max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/4 p-1.5 font-[Aldrich] shadow-xl backdrop-blur-2xl sm:mt-8 sm:gap-2 sm:p-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`cursor-pointer rounded-xl px-3 py-1.5 text-[11px] font-bold tracking-wider transition-all duration-300 sm:px-5 sm:py-2 sm:text-sm sm:tracking-widest ${
            activeTab === tab.id
              ? "bg-white text-black shadow-lg"
              : "text-gray-300 hover:bg-white/10 hover:text-white"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
