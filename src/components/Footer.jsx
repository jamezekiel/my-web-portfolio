import { SocialLinks } from "./SocialLinks.jsx";
import { AsciiText } from "./AsciiText.jsx";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="mt-16 border-t border-white/15 bg-white/4 font-mono backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-12 sm:px-10 lg:flex-row">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <a
            href="#Home"
            className="text-lg font-extrabold tracking-wider text-white transition hover:text-gray-300 sm:text-xl"
          >
            &gt; <AsciiText text="JAMES_EZEKIEL_JUMAWAN" />
          </a>
          <p className="mt-2 text-xs text-gray-400">
            // © {new Date().getFullYear()} All rights reserved. Built with React + TailwindCSS.
          </p>
        </div>

        <div className="flex flex-col items-center gap-5">
          <ul className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold tracking-wider text-gray-400 sm:gap-6">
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

          <SocialLinks className="justify-center" />
        </div>

        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="cursor-pointer rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold tracking-widest text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black"
        >
          [CD_TOP ^]
        </button>
      </div>
    </footer>
  );
}
