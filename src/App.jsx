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

function App() {
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <div id="Home" className="relative min-h-screen overflow-x-hidden bg-[#050505] text-gray-200 selection:bg-white selection:text-black">
      {/* DARK BACKGROUND + VERTICAL CASTING LIGHT BEAM + ASCII DOT MATRIX */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {/* Subtle ASCII / Terminal Dot Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#6b7280 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        {/* Vertical Spotlight Beam Casting Downward */}
        <div className="absolute -top-32 left-1/2 h-[85vh] w-170 -translate-x-1/2 bg-linear-to-b from-white/15 via-white/5 to-transparent blur-3xl" />
        <div className="absolute top-0 left-1/2 h-[60vh] w-45 -translate-x-1/2 bg-linear-to-b from-white/20 via-white/5 to-transparent blur-2xl" />
      </div>

      {/* CURSOR TRAIL EFFECT */}
      <CursorTrail />

      {/* FLOATING NAVBAR */}
      <nav className="fixed top-5 left-1/2 z-40 w-fit max-w-[92vw] -translate-x-1/2 rounded-full border border-gray-700/80 bg-black/70 px-8 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-14 sm:py-4">
        <ul className="mx-auto flex flex-wrap items-center justify-center gap-5 font-mono text-[11px] font-bold tracking-widest text-gray-400 sm:gap-10 md:gap-12 md:text-sm">
          <li>
            <a href="#Home" className="transition hover:text-white">
              [HOME]
            </a>
          </li>
          <li>
            <a href="#About" className="transition hover:text-white">
              [ABOUT]
            </a>
          </li>
          <li>
            <a href="#Portfolio" className="transition hover:text-white">
              [PORTFOLIO]
            </a>
          </li>
          <li>
            <a href="#Contact" className="transition hover:text-white">
              [CONTACT]
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO SECTION (Extra top padding for floating navbar) */}
      <header className="relative z-10 mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-10 px-6 pt-32 pb-12 sm:px-10 md:pt-40 md:pb-16 lg:flex-row lg:gap-12 lg:px-16 xl:py-28">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-3 rounded-full border border-gray-800 bg-black/70 px-3.5 py-1 font-mono text-xs tracking-widest text-gray-400">
            &gt;_ SYSTEM.ONLINE // PORTFOLIO_V2
          </span>

          <h1 className="mt-0 font-['Gasoek_One'] text-2xl leading-tight text-gray-100 sm:text-4xl md:text-6xl lg:text-6xl xl:text-7xl">
            Hello, World! <br /> I'm JAMES EZEKIEL JUMAWAN
          </h1>

          <h2 className="mt-4 min-h-8 font-mono text-xl font-bold text-gray-400 sm:min-h-10 sm:text-2xl md:text-3xl lg:text-4xl">
            <span className="mr-2 text-gray-500">$</span>
            <TypingText />
            <span className="ml-1 inline-block h-5 w-2 animate-pulse bg-white align-middle sm:h-6 md:h-7"></span>
          </h2>

          {/* SOCIAL ICON BUTTONS */}
          <SocialLinks className="mt-6 justify-center lg:justify-start" />
        </div>

        {/* ASCII PORTRAIT WITH MAGNIFYING GLASS HOVER REVEAL */}
        <AsciiImage
          src="/my-photo.png"
          alt="James Ezekiel Jumawan"
          className="h-72 w-72 shrink-0 sm:h-96 sm:w-96 md:h-80 md:w-80 lg:h-105 lg:w-105 xl:h-125 xl:w-125"
        />
      </header>

      {/* ASCII DIVIDER */}
      <div className="relative z-10 mx-auto max-w-7xl overflow-hidden px-6 font-mono text-xs tracking-widest text-gray-700 select-none sm:px-10">
        ====================================================================================================
      </div>

      {/* ABOUT SECTION */}
      <div id="About" className="relative z-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 sm:px-10 md:py-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-gray-500">// 01</span>
            <h1 className="font-['Gasoek_One'] text-4xl font-normal text-gray-200 sm:text-5xl md:text-6xl xl:text-8xl">
              ABOUT ME
            </h1>
          </div>
          <p className="mt-6 text-justify text-2xl font-extrabold text-gray-400 sm:text-4xl md:mt-12 md:text-5xl lg:text-6xl">
            I'm a <span className="text-gray-200">Front-end</span> developer that spends time building ideas into projects to bring them to life.
          </p>
          <p className="mt-4 text-justify text-2xl font-extrabold text-gray-400 sm:text-4xl md:mt-8 md:text-5xl lg:text-6xl">
            I build <span className="text-gray-200">Systems</span> and <span className="text-gray-200">Games</span> as part of my creative process.
          </p>
        </div>
      </div>

      {/* PORTFOLIO SECTION */}
      <div id="Portfolio" className="relative z-10 mx-auto max-w-7xl px-6 py-12 sm:px-10 md:py-16">
        <p className="text-center font-mono text-xs tracking-widest text-gray-500">
          [ DIRECTORY // WORK_&_EXPERIENCE ]
        </p>
        <h1 className="mt-2 text-center font-['Gasoek_One'] text-4xl font-normal text-gray-200 sm:text-5xl md:text-6xl xl:text-8xl">
          PORTFOLIO
        </h1>

        {/* PROJECTS, ACHIEVEMENTS & TECH STACK TOGGLE */}
        <TabToggle
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: "projects", label: "PROJECTS" },
            { id: "achievements", label: "ACHIEVEMENTS" },
            { id: "techstack", label: "TECH STACK" },
          ]}
        />

        {/* PROJECTS 3x3 GRID */}
        {activeTab === "projects" && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <PortfolioCard
              image="/img-pos.png"
              tag="School Project"
              title="Project Management System"
              description="Project Management System is a school-based project using HTML5, CSS3, JavaScript (Back-end library, JS Modules). This project serves as the last activity in my school-year in Senior High School, it includes back-end library where we must create our own modules to function the website, Me and my partner developed this project in just 3-Days."
            />

            <PortfolioCard
              image="/web-custom.png"
              tag="Side Project"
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
                  description: "The initial version of the horror map, created using Blender. This stage focused on building the environment layout, including the placement of houses, barriers, fences, trees, and other structural elements. It served as the foundation for the map's overall design before being developed into the final environment.",
                },
                {
                  src: "/eskinita-map.jpg",
                  description: "The final version of the horror map, developed in Unity. The environment features a dark nighttime setting with dim street lighting, surrounding buildings, and a vehicle to create an eerie and unsettling atmosphere. The map transforms the initial 3D layout into an immersive horror environment, with a focus on lighting, environmental design, and atmosphere.",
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
                  description: "The initial map layout, modeled in Blender, featuring a compact urban environment filled with multiple buildings arranged throughout the area. This stage focused on designing the map's structure, building placement, and overall environment layout, serving as the foundation for the shooter game's level design.",
                },
                {
                  src: "/rep-map-2.jpg",
                  description: "The final map, developed in Unity, featuring a large outdoor environment with mountainous terrain, a coastal area, trees, and scattered structures. The initial urban layout was transformed into a more open 3D environment, designed for shooter gameplay and exploration.",
                },
              ]}
            />
          </div>
        )}

        {/* ACHIEVEMENTS 3x3 GRID */}
        {activeTab === "achievements" && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <PortfolioCard
              image="/coding-foundations.png"
              title="Coding Foundations"
              description="Obtained the 'Coding Foundations' course — September 12, 2024."
            />

            <PortfolioCard
              image="/front-end.png"
              title="Front-end for Beginners"
              description="Obtained the 'Front-end for Beginners' course — September 11, 2024."
            />

            <PortfolioCard
              image="/web-devt.png"
              title="Web Development"
              description="Obtained the 'Web Development' course — August 29, 2024."
            />

            <PortfolioCard
              image="/intro-to-html.png"
              title="Introduction to HTML"
              description="Obtained the 'Introduction to HTML' course — September 01, 2024."
            />

            <PortfolioCard
              image="/intro-to-css.png"
              title="Introduction to CSS"
              description="Obtained the 'Introduction to CSS' course — September 03, 2024."
            />

            <PortfolioCard
              image="/intro-to-js.png"
              title="Introduction to JavaScript"
              description="Obtained the 'Introduction to JavaScript' course — September 01, 2024."
            />

            <PortfolioCard
              image="/js-inter.png"
              title="JavaScript Intermediate"
              description="Obtained the 'JavaScript Intermediate' course — September 04, 2024."
            />
          </div>
        )}

        {/* TECH STACK 3x3 GRID */}
        {activeTab === "techstack" && <TechStack />}
      </div>

      {/* CONTACT & LIVE WALL SECTION */}
      <div className="relative z-10">
        <ContactSection />
      </div>

      {/* FOOTER */}
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default App;
