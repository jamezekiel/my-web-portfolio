import { useState } from "react";
import { TypingText } from "./components/TypingText.jsx";
import { TabToggle } from "./components/TabToggle.jsx";
import { PortfolioCard } from "./components/PortfolioCard.jsx";
import { TechStack } from "./components/TechStack.jsx";
import { SocialLinks } from "./components/SocialLinks.jsx";
import { ContactSection } from "./components/ContactSection.jsx";
import { Footer } from "./components/Footer.jsx";
import { CursorTrail } from "./components/CursorTrail.jsx";
import { AsciiImage } from "./components/AsciiImage.jsx";
import { AsciiText } from "./components/AsciiText.jsx";
import { TerminalLoader } from "./components/TerminalLoader.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("projects");
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div
      id="Home"
      className="relative min-h-screen overflow-x-hidden bg-[#050505] font-mono text-gray-200 selection:bg-white selection:text-black"
    >
      {/* TERMINAL BOOT & FOLDER OPENING LOADER */}
      {isLoading && <TerminalLoader onComplete={() => setIsLoading(false)} />}

      {/* DARK BACKGROUND + VERTICAL CASTING LIGHT BEAM + ASCII DOT MATRIX */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#6b7280 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
        <div className="absolute -top-32 left-1/2 h-screen w-96 -translate-x-1/2 bg-linear-to-b from-white/20 via-white/8 to-transparent blur-3xl sm:w-180" />
        <div className="absolute top-0 left-1/2 h-120 w-36 -translate-x-1/2 bg-linear-to-b from-white/25 via-white/8 to-transparent blur-2xl sm:h-160 sm:w-52" />
      </div>

      {/* CURSOR TRAIL EFFECT */}
      <CursorTrail />

      {/* FLOATING FROSTED-GLASS ASCII NAVBAR (Single-Row Fit on Mobile) */}
      <nav className="fixed top-4 left-1/2 z-40 w-max max-w-[95vw] -translate-x-1/2 rounded-2xl border border-white/15 bg-white/5 px-3.5 py-2.5 shadow-2xl backdrop-blur-2xl sm:top-5 sm:px-12 sm:py-3.5">
        <ul className="mx-auto flex items-center justify-center gap-2.5 font-mono text-[10px] font-bold tracking-wider text-gray-300 sm:gap-8 sm:text-xs sm:tracking-widest md:gap-10 md:text-sm">
          <li>
            <a href="#Home" className="transition hover:text-white">
              [01_HOME]
            </a>
          </li>
          <li>
            <a href="#About" className="transition hover:text-white">
              [02_ABOUT]
            </a>
          </li>
          <li>
            <a href="#Portfolio" className="transition hover:text-white">
              [03_PORTFOLIO]
            </a>
          </li>
          <li>
            <a href="#Contact" className="transition hover:text-white">
              [04_CONTACT]
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <header className="relative z-10 mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-8 px-4 pt-24 pb-10 sm:gap-10 sm:px-10 sm:pt-32 sm:pb-12 md:pt-40 md:pb-16 lg:flex-row lg:gap-12 lg:px-16 xl:py-28">
        <div className="flex w-full flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-4 max-w-full rounded-lg border border-white/15 bg-white/4 px-3 py-1.5 font-mono text-[10px] tracking-wider text-gray-300 shadow-lg backdrop-blur-xl sm:px-3.5 sm:text-xs sm:tracking-widest">
            +--[ ROOT@JUMAWAN:~# ./INIT.SH ]--+
          </div>

          <h1 className="mt-1 font-mono text-xl leading-snug font-extrabold tracking-tight text-gray-100 sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
            <span className="text-gray-500">&gt; </span>
            <AsciiText text="HELLO, WORLD! I'M JAMES EZEKIEL JUMAWAN" />
          </h1>

          <h2 className="mt-3 min-h-7 font-mono text-sm font-bold text-gray-400 sm:mt-4 sm:min-h-10 sm:text-xl md:text-2xl lg:text-3xl">
            <span className="mr-1.5 text-gray-500 sm:mr-2">$ role:</span>
            <TypingText />
            <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-white align-middle sm:h-6 sm:w-2.5"></span>
          </h2>

          {/* SOCIAL ICON BUTTONS */}
          <SocialLinks className="mt-5 justify-center sm:mt-6 lg:justify-start" />
        </div>

        {/* RESPONSIVE ASCII PORTRAIT WITH TOUCH & HOVER MAGNIFYING LENS */}
        <AsciiImage
          src="/my-photo.png"
          alt="James Ezekiel Jumawan"
          className="h-64 w-64 shrink-0 sm:h-96 sm:w-96 md:h-96 md:w-96 lg:h-120 lg:w-120 xl:h-140 xl:w-140"
        />
      </header>

      {/* ASCII DIVIDER */}
      <div className="relative z-10 mx-auto max-w-7xl overflow-hidden px-4 font-mono text-[10px] tracking-widest text-gray-700 select-none sm:px-10 sm:text-xs">
        +==================================================================================================+
      </div>

      {/* ABOUT SECTION */}
      <section id="About" className="relative z-10 block h-auto w-full">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:gap-6 sm:px-10 sm:py-12 md:py-16">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] tracking-widest text-gray-500 sm:text-xs">
              // SECTION_01 :: BIOGRAPHY.TXT
            </span>
            <h2 className="font-mono text-2xl font-extrabold tracking-tight text-gray-100 sm:text-5xl md:text-6xl">
              <AsciiText text="[ ABOUT_ME ]" />
            </h2>
          </div>

          <div className="mt-2 rounded-2xl border border-white/15 bg-white/4 p-5 font-mono shadow-2xl backdrop-blur-2xl sm:mt-4 sm:p-10">
            <p className="text-[11px] tracking-widest text-gray-400 sm:text-xs">
              /* CAT /HOME/JAMES/README.MD */
            </p>
            <p className="mt-4 text-base leading-relaxed font-bold text-gray-200 sm:text-2xl md:text-3xl lg:text-4xl">
              <span className="text-gray-500">&gt; </span>
              I&apos;m a{" "}
              <span className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 text-white backdrop-blur-md sm:px-2">
                [Front-end]
              </span>{" "}
              developer that spends time building ideas into projects to bring them to life.
            </p>
            <p className="mt-5 text-base leading-relaxed font-bold text-gray-200 sm:mt-6 sm:text-2xl md:text-3xl lg:text-4xl">
              <span className="text-gray-500">&gt; </span>
              I build{" "}
              <span className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 text-white backdrop-blur-md sm:px-2">
                [Systems]
              </span>{" "}
              and{" "}
              <span className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 text-white backdrop-blur-md sm:px-2">
                [Games]
              </span>{" "}
              as part of my creative process.
            </p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section
        id="Portfolio"
        className="relative z-10 mx-auto mb-12 block h-auto w-full max-w-7xl px-4 py-10 sm:mb-16 sm:px-10 sm:py-12 md:py-16"
      >
        <p className="text-center font-mono text-[11px] tracking-widest text-gray-500 sm:text-xs">
          // SECTION_02 :: LS -LA /WORK/ARCHIVES
        </p>
        <h2 className="mt-2 text-center font-mono text-2xl font-extrabold tracking-tight text-gray-100 sm:text-5xl md:text-6xl">
          <AsciiText text="[ PORTFOLIO_DIRECTORY ]" />
        </h2>

        {/* PROJECTS, ACHIEVEMENTS & TECH STACK TOGGLE */}
        <TabToggle
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: "projects", label: "PROJECTS" },
            { id: "achievements", label: "ACHIEVEMENTS" },
            { id: "techstack", label: "TECH_STACK" },
          ]}
        />

        {/* PROJECTS GRID */}
        {activeTab === "projects" && (
          <div className="mt-8 grid h-auto grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            <PortfolioCard
              image="/img-pos.png"
              tag="School_Project"
              title="Project Management System"
              description="Project Management System is a school-based project using HTML5, CSS3, JavaScript (Back-end library, JS Modules). This project serves as the last activity in my school-year in Senior High School, it includes back-end library where we must create our own modules to function the website, Me and my partner developed this project in just 3-Days."
            />

            <PortfolioCard
              image="/web-custom.png"
              tag="Side_Project"
              title="Custom Web Development Project"
              description="A web development project focused on exploring and implementing web architecture solutions, applying modern development practices, and building functional, structured, and maintainable web applications."
            />

            <PortfolioCard
              image="/utls-first-game.avif"
              tag="Game"
              title="First Game Project"
              description="`Until the Last Sunset` is my first game development project, a slice-of-life visual novel focused on everyday experiences, storytelling, and the little moments that make life meaningful. Currently in Beta 0.1."
            />

            <PortfolioCard
              image="/godot-first-prot.avif"
              tag="Game"
              title="First Game Prototype"
              description="A simple 2D platformer prototype developed using Godot Engine. This project serves as an introduction to game development, focusing on scene creation, sprites, environments, and basic platformer mechanics."
            />

            <PortfolioCard
              tag="Game"
              title="Eskinita"
              description=""
              images={[
                {
                  src: "/eskinita-first-map.avif",
                  description:
                    "The initial version of the horror map, created using Blender. This stage focused on building the environment layout, including the placement of houses, barriers, fences, trees, and other structural elements. It served as the foundation for the map's overall design before being developed into the final environment.",
                },
                {
                  src: "/eskinita-map.jpg",
                  description:
                    "The final version of the horror map, developed in Unity. The environment features a dark nighttime setting with dim street lighting, surrounding buildings, and a vehicle to create an eerie and unsettling atmosphere. The map transforms the initial 3D layout into an immersive horror environment, with a focus on lighting, environmental design, and atmosphere.",
                },
              ]}
            />

            <PortfolioCard
              tag="Game"
              title="Republika: Bayan Naming Mahal"
              description=""
              images={[
                {
                  src: "/rep-map.jpg",
                  description:
                    "The initial map layout, modeled in Blender, featuring a compact urban environment filled with multiple buildings arranged throughout the area. This stage focused on designing the map's structure, building placement, and overall environment layout, serving as the foundation for the shooter game's level design.",
                },
                {
                  src: "/rep-map-2.jpg",
                  description:
                    "The final map, developed in Unity, featuring a large outdoor environment with mountainous terrain, a coastal area, trees, and scattered structures. The initial urban layout was transformed into a more open 3D environment, designed for shooter gameplay and exploration.",
                },
              ]}
            />
          </div>
        )}

        {/* ACHIEVEMENTS GRID */}
        {activeTab === "achievements" && (
          <div className="mt-8 grid h-auto grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            <PortfolioCard
              image="/coding-foundations.png"
              tag="Cert"
              title="Coding Foundations"
              description="Obtained the 'Coding Foundations' course — September 12, 2024."
            />

            <PortfolioCard
              image="/front-end.png"
              tag="Cert"
              title="Front-end for Beginners"
              description="Obtained the 'Front-end for Beginners' course — September 11, 2024."
            />

            <PortfolioCard
              image="/web-devt.png"
              tag="Cert"
              title="Web Development"
              description="Obtained the 'Web Development' course — August 29, 2024."
            />

            <PortfolioCard
              image="/intro-to-html.png"
              tag="Cert"
              title="Introduction to HTML"
              description="Obtained the 'Introduction to HTML' course — September 01, 2024."
            />

            <PortfolioCard
              image="/intro-to-css.png"
              tag="Cert"
              title="Introduction to CSS"
              description="Obtained the 'Introduction to CSS' course — September 03, 2024."
            />

            <PortfolioCard
              image="/intro-to-js.png"
              tag="Cert"
              title="Introduction to JavaScript"
              description="Obtained the 'Introduction to JavaScript' course — September 01, 2024."
            />

            <PortfolioCard
              image="/js-inter.png"
              tag="Cert"
              title="JavaScript Intermediate"
              description="Obtained the 'JavaScript Intermediate' course — September 04, 2024."
            />
          </div>
        )}

        {/* TECH STACK GRID */}
        {activeTab === "techstack" && <TechStack />}
      </section>

      {/* CONTACT & LIVE WALL SECTION */}
      <div className="relative z-10 clear-both block h-auto w-full pt-4 sm:pt-8">
        <ContactSection />
      </div>

      {/* FOOTER */}
      <div className="relative z-10 block h-auto w-full">
        <Footer />
      </div>
    </div>
  );
}

export default App;
