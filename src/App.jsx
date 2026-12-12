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
        {/* Vertical Spotlight Beam (Tailwind v4 canonical bg-linear-to-b) */}
        <div className="absolute -top-32 left-1/2 h-screen w-180 -translate-x-1/2 bg-linear-to-b from-white/20 via-white/8 to-transparent blur-3xl" />
        <div className="absolute top-0 left-1/2 h-160 w-52 -translate-x-1/2 bg-linear-to-b from-white/25 via-white/8 to-transparent blur-2xl" />
      </div>

      {/* CURSOR TRAIL EFFECT */}
      <CursorTrail />

      {/* FLOATING FROSTED-GLASS ASCII NAVBAR */}
      <nav className="fixed top-5 left-1/2 z-40 w-fit max-w-[94vw] -translate-x-1/2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 shadow-2xl backdrop-blur-2xl sm:px-12 sm:py-3.5">
        <ul className="mx-auto flex flex-wrap items-center justify-center gap-4 font-mono text-xs font-bold tracking-widest text-gray-300 sm:gap-8 md:gap-10 md:text-sm">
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
      <header className="relative z-10 mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-10 px-6 pt-32 pb-12 sm:px-10 md:pt-40 md:pb-16 lg:flex-row lg:gap-12 lg:px-16 xl:py-28">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-4 rounded-lg border border-white/15 bg-white/4 px-3.5 py-1.5 font-mono text-xs tracking-widest text-gray-300 shadow-lg backdrop-blur-xl">
            +---[ ROOT@JUMAWAN:~# ./INIT_PORTFOLIO.SH ]---+
          </div>

          <pre
            aria-hidden="true"
            className="mb-3 hidden overflow-x-auto font-mono text-[8px] leading-2.5 text-gray-400 select-none sm:block md:text-[10px] md:leading-3"
          >
{`     _   _    __  __ _____ ____    _____ __________ _  _______ _____ _     
    | | / \\  |  \\/  | ____/ ___|  | ____|__  / ____| |/ /_ _| ____| |    
 _  | |/ _ \\ | |\\/| |  _| \\___ \\  |  _|   / /|  _| | ' / | ||  _| | |    
| |_| / ___ \\| |  | | |___ ___) | | |___ / /_| |___| . \\ | || |___| |___ 
 \\___/_/   \\_\\_|  |_|_____|____/  |_____/____|_____|_|\\_\\___|_____|_____|`}
          </pre>

          <h1 className="mt-1 font-mono text-2xl font-extrabold tracking-tight text-gray-100 sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
            <span className="text-gray-500">&gt; </span>
            <AsciiText text="HELLO, WORLD! I'M JAMES EZEKIEL JUMAWAN" />
          </h1>

          <h2 className="mt-4 min-h-8 font-mono text-lg font-bold text-gray-400 sm:min-h-10 sm:text-xl md:text-2xl lg:text-3xl">
            <span className="mr-2 text-gray-500">$ role --current:</span>
            <TypingText />
            <span className="ml-1 inline-block h-5 w-2.5 animate-pulse bg-white align-middle sm:h-6"></span>
          </h2>

          {/* SOCIAL ICON BUTTONS */}
          <SocialLinks className="mt-6 justify-center lg:justify-start" />
        </div>

        {/* ENLARGED ASCII PORTRAIT WITH MAGNIFYING LENS */}
        <AsciiImage
          src="/my-photo.png"
          alt="James Ezekiel Jumawan"
          className="h-80 w-80 shrink-0 sm:h-104 sm:w-104 md:h-96 md:w-96 lg:h-120 lg:w-120 xl:h-140 xl:w-140"
        />
      </header>

      {/* ASCII DIVIDER */}
      <div className="relative z-10 mx-auto max-w-7xl overflow-hidden px-6 font-mono text-xs tracking-widest text-gray-700 select-none sm:px-10">
        +==================================================================================================+
      </div>

      {/* ABOUT SECTION (FROSTED GLASS PANEL) */}
      <section id="About" className="relative z-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 sm:px-10 md:py-16">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs tracking-widest text-gray-500">
              // SECTION_01 :: BIOGRAPHY.TXT
            </span>
            <h2 className="font-mono text-3xl font-extrabold tracking-tight text-gray-100 sm:text-5xl md:text-6xl">
              <AsciiText text="[ ABOUT_ME ]" />
            </h2>
          </div>

          <div className="mt-4 rounded-2xl border border-white/15 bg-white/4 p-6 font-mono shadow-2xl backdrop-blur-2xl sm:p-10">
            <p className="text-xs tracking-widest text-gray-400">
              /* CAT /HOME/JAMES/README.MD */
            </p>
            <p className="mt-4 text-lg leading-relaxed font-bold text-gray-200 sm:text-2xl md:text-3xl lg:text-4xl">
              <span className="text-gray-500">&gt; </span>
              I&apos;m a <span className="rounded border border-white/15 bg-white/10 px-2 py-0.5 text-white backdrop-blur-md">[Front-end]</span> developer that spends time building ideas into projects to bring them to life.
            </p>
            <p className="mt-6 text-lg leading-relaxed font-bold text-gray-200 sm:text-2xl md:text-3xl lg:text-4xl">
              <span className="text-gray-500">&gt; </span>
              I build <span className="rounded border border-white/15 bg-white/10 px-2 py-0.5 text-white backdrop-blur-md">[Systems]</span> and <span className="rounded border border-white/15 bg-white/10 px-2 py-0.5 text-white backdrop-blur-md">[Games]</span> as part of my creative process.
            </p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="Portfolio" className="relative z-10 mx-auto max-w-7xl px-6 py-12 sm:px-10 md:py-16">
        <p className="text-center font-mono text-xs tracking-widest text-gray-500">
          // SECTION_02 :: LS -LA /WORK/ARCHIVES
        </p>
        <h2 className="mt-2 text-center font-mono text-3xl font-extrabold tracking-tight text-gray-100 sm:text-5xl md:text-6xl">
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

        {/* PROJECTS 3x3 GRID */}
        {activeTab === "projects" && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

        {/* TECH STACK 3x4 GRID */}
        {activeTab === "techstack" && <TechStack />}
      </section>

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
