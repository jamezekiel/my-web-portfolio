import { useState } from "react";
import { createPortal } from "react-dom";

export function PortfolioCard({ image, images, tag, title, description }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const rawList = images && images.length > 0 ? images : image ? [image] : [];
  const slideList = rawList.map((item) =>
    typeof item === "string"
      ? { src: item, description }
      : { src: item.src, description: item.description || description }
  );

  const hasMultiple = slideList.length > 1;
  const activeSlide = slideList[currentIndex] || slideList[0];

  const openModal = () => {
    setCurrentIndex(0);
    setIsOpen(true);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? slideList.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === slideList.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* FROSTED GLASS CARD */}
      <div
        onClick={openModal}
        className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/4 font-mono shadow-xl backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/7 hover:shadow-2xl"
      >
        <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-black/40">
          <img
            src={slideList[0].src}
            alt={title}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          {tag && (
            <span className="absolute top-2.5 left-2.5 rounded-md border border-white/20 bg-black/60 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-xl sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-xs">
              [{tag}]
            </span>
          )}

          {hasMultiple && (
            <span className="absolute right-2.5 bottom-2.5 rounded-md border border-white/20 bg-black/60 px-2 py-0.5 text-[10px] text-gray-200 backdrop-blur-xl sm:right-3 sm:bottom-3 sm:px-2.5 sm:text-xs">
              [01/{String(slideList.length).padStart(2, "0")}]
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
          <h3 className="text-base font-bold text-white sm:text-lg">
            <span className="text-gray-400">&gt; </span>
            {title}
          </h3>
          <p className="line-clamp-2 text-xs leading-relaxed text-gray-300/80">
            {description || slideList[0].description}
          </p>
          <span className="mt-auto pt-2 text-[11px] tracking-widest text-gray-400 transition group-hover:text-white sm:text-xs">
            [CLICK_TO_INSPECT -&gt;]
          </span>
        </div>
      </div>

      {/* PORTAL MODAL (Mobile Scroll-Safe) */}
      {isOpen &&
        createPortal(
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 font-mono backdrop-blur-xl sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/20 bg-neutral-900/95 shadow-2xl backdrop-blur-2xl sm:rounded-3xl"
            >
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-20 flex cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-black/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xl transition hover:bg-white hover:text-black sm:top-4 sm:right-4 sm:px-3 sm:py-1.5 sm:text-xs"
              >
                [X_CLOSE]
              </button>

              <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-black/50">
                <img
                  src={activeSlide.src}
                  alt={`${title} - ${currentIndex + 1}`}
                  className="h-full w-full object-cover object-center transition-all duration-300"
                />

                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous image"
                      className="absolute top-1/2 left-2.5 z-10 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-black/80 text-base font-bold text-white backdrop-blur-xl transition active:scale-95 hover:bg-white hover:text-black sm:left-4 sm:size-10 sm:text-lg"
                    >
                      &lt;
                    </button>

                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next image"
                      className="absolute top-1/2 right-2.5 z-10 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-black/80 text-base font-bold text-white backdrop-blur-xl transition active:scale-95 hover:bg-white hover:text-black sm:right-4 sm:size-10 sm:text-lg"
                    >
                      &gt;
                    </button>

                    <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/20 bg-black/80 px-2.5 py-1 backdrop-blur-xl sm:bottom-3 sm:gap-2 sm:px-3 sm:py-1.5">
                      {slideList.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCurrentIndex(idx)}
                          aria-label={`Go to slide ${idx + 1}`}
                          className={`h-1.5 cursor-pointer rounded-full transition-all sm:h-2 ${
                            idx === currentIndex
                              ? "w-4 bg-white sm:w-5"
                              : "w-1.5 bg-gray-500 hover:bg-gray-300 sm:w-2"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-2.5 p-4 sm:gap-3 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h3 className="text-lg font-bold text-white sm:text-2xl">
                      &gt; {title}
                    </h3>
                    {tag && (
                      <span className="rounded border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] font-semibold tracking-wider text-gray-200 uppercase sm:px-2.5 sm:py-1 sm:text-xs">
                        [{tag}]
                      </span>
                    )}
                  </div>

                  {hasMultiple && (
                    <span className="shrink-0 text-[11px] font-semibold text-gray-400 sm:text-xs">
                      [SLIDE_{currentIndex + 1}/{slideList.length}]
                    </span>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-gray-200 sm:text-base">
                  {activeSlide.description}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
