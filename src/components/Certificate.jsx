import { useState } from "react";

const EDUCATION_ITEMS = [
  {
    school: "For future development.",
    status: "NO CERTIFICATES",
  },
];

function SchoolPicture({ src, alt, initials }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/5 shadow-lg sm:size-20">
      {!hasError ? (
        <img
          src={src}
          onError={() => setHasError(true)}
          className="h-full w-full object-fill transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="font-[Aldrich] text-sm font-extrabold tracking-widest text-gray-300 sm:text-base">
          {initials}
        </span>
      )}
    </div>
  );
}

export function Certificate() {
  return (
    <div className="mt-8 flex flex-col gap-5 font-[Aldrich] sm:mt-12 sm:gap-6">
      {EDUCATION_ITEMS.map((edu, index) => (
        <div
          key={edu.school}
          className={`group flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-white/4 p-5 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:shadow-2xl sm:flex-row sm:items-center sm:p-7 ${edu.glow}`}
        >
          {/* Left: School Logo Image + Text Details */}
          <div className="flex items-center gap-4 sm:gap-6">

            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-gray-200 uppercase sm:text-xs">
                  {edu.status}
                </span>
              </div>

              <h3 className="mt-0.5 text-lg font-bold text-white sm:text-2xl">
                <span className="text-gray-400"></span>
                {edu.school}
              </h3>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
