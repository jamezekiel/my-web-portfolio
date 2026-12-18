import { useState } from "react";

const EDUCATION_ITEMS = [
  {
    school: "Universidad De Manila",
    program: "CCS-BSIT",
    year: "2026",
    status: "TERTIARY",
    image: "/udm-logo.png",
    initials: "UDM",
    glow: "hover:border-blue-400/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.18)]",
  },
  {
    school: "National University",
    program: "BSIT-MAA",
    year: "2025",
    status: "TERTIARY",
    image: "/nu-logo.png",
    initials: "NU",
    glow: "hover:border-blue-400/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.18)]",
  },
  {
    school: "Manila Cathedral School",
    program: "ICT",
    year: "2023",
    status: "SENIOR HIGH",
    image: "/mcs-logo.png",
    initials: "MCS",
    glow: "hover:border-indigo-400/60 hover:shadow-[0_0_25px_rgba(99,102,241,0.18)]",
  },
  {
    school: "Perpetual Help College",
    program: "Vocation",
    year: "2018",
    status: "VOCATIONAL",
    image: "/uphc-logo.png",
    initials: "PHC",
    glow: "hover:border-amber-400/60 hover:shadow-[0_0_25px_rgba(251,191,36,0.18)]",
  },
];

function SchoolPicture({ src, alt, initials }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/5 shadow-lg sm:size-20">
      {!hasError ? (
        <img
          src={src}
          alt={alt}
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

export function Education() {
  return (
    <div className="mt-8 flex flex-col gap-5 font-[Aldrich] sm:mt-12 sm:gap-6">
      {EDUCATION_ITEMS.map((edu, index) => (
        <div
          key={edu.school}
          className={`group flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-white/4 p-5 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:shadow-2xl sm:flex-row sm:items-center sm:p-7 ${edu.glow}`}
        >
          {/* Left: School Logo Image + Text Details */}
          <div className="flex items-center gap-4 sm:gap-6">
            <SchoolPicture
              src={edu.image}
              alt={edu.school}
              initials={edu.initials}
            />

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

              <p className="text-xs text-gray-300/80 sm:text-sm">
                Course / Track:{" "}
                <span className="font-bold text-white">{edu.program}</span>
              </p>
            </div>
          </div>

          {/* Right: Year Badge */}
          <div className="shrink-0 self-start rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold tracking-widest text-white sm:self-center sm:text-sm">
            {edu.year}
          </div>
        </div>
      ))}
    </div>
  );
}
