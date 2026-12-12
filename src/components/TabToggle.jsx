export function TabToggle({ tabs, activeTab, onChange }) {
  return (
    <div className="mx-auto mt-8 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-gray-800 bg-black/80 p-2 font-mono backdrop-blur-md">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold tracking-widest transition-all duration-300 sm:px-5 sm:text-sm ${
            activeTab === tab.id
              ? "bg-white text-black shadow-md"
              : "text-gray-400 hover:bg-gray-900 hover:text-white"
          }`}
        >
          [{tab.label}]
        </button>
      ))}
    </div>
  );
}
