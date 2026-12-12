import { useState } from "react";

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
      {/* NORMAL CARD IN THE GRID */}
      <div
        onClick={openModal}
        className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-800 bg-black/75 font-mono backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gray-400 hover:shadow-[0_0_25px_rgba(255,255,255,0.12)]"
      >
        {/* Cover Image (Zero black borders) */}
        <div className="relative aspect-video w-full overflow-hidden border-b border-gray-800 bg-gray-950">
          <img
            src={slideList[0].src}
            alt={title}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          {tag && (
            <span className="absolute top-3 left-3 border border-gray-700 bg-black/85 px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
              [{tag}]
            </span>
          )}

          {hasMultiple && (
            <span className="absolute right-3 bottom-3 border border-gray-700 bg-black/85 px-2.5 py-0.5 text-xs text-gray-200 backdrop-blur-md">
              [01/{String(slideList.length).padStart(2, "0")}]
            </span>
          )}
        </div>

        {/* ASCII Card Title & Description */}
        <div className="flex flex-1 flex-col gap-2 p-5">
          <h3 className="text-lg font-bold text-white">
            <span className="text-gray-500">&gt; </span>
            {title}
          </h3>
          <p className="line-clamp-2 text-xs leading-relaxed text-gray-400">
            {description || slideList[0].description}
          </p>
          <span className="mt-auto pt-2 text-[11px] tracking-widest text-gray-500 transition group-hover:text-white">
            [CLICK_TO_INSPECT -&gt;]
          </span>
        </div>
      </div>

      {/* ZOOMED-IN CAROUSEL MODAL */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex animate-[fadeIn_0.2s_ease-out_forwards] items-center justify-center bg-black/85 p-4 font-mono backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl animate-[zoomIn_0.25s_cubic-bezier(0.16,1,0.3,1)_forwards] overflow-hidden rounded-2xl border border-gray-700 bg-[#080808] shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 flex cursor-pointer items-center justify-center border border-gray-700 bg-black/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-black"
            >
              [X_CLOSE]
            </button>

            {/* Enlarged Carousel Image Area */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-gray-800 bg-gray-950">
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
                    className="absolute top-1/2 left-3 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-gray-700 bg-black/80 text-lg font-bold text-white backdrop-blur-md transition active:scale-95 hover:bg-white hover:text-black sm:left-4"
                  >
                    &lt;
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-gray-700 bg-black/80 text-lg font-bold text-white backdrop-blur-md transition active:scale-95 hover:bg-white hover:text-black sm:right-4"
                  >
                    &gt;
                  </button>

                  <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 border border-gray-800 bg-black/80 px-3 py-1.5 backdrop-blur-md">
                    {slideList.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-2 cursor-pointer transition-all ${
                          idx === currentIndex
                            ? "w-5 bg-white"
                            : "w-2 bg-gray-600 hover:bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Enlarged Title, Tag & Description */}
            <div className="flex flex-col gap-3 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    &gt; {title}
                  </h3>
                  {tag && (
                    <span className="border border-gray-700 bg-black/60 px-2.5 py-1 text-xs font-semibold tracking-wider text-gray-300 uppercase">
                      [{tag}]
                    </span>
                  )}
                </div>

                {hasMultiple && (
                  <span className="shrink-0 text-xs font-semibold text-gray-400">
                    [SLIDE_{currentIndex + 1}/{slideList.length}]
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                {activeSlide.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
