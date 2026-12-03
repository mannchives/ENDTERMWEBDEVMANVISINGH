import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/table33Data';
import { GalleryMediaItem } from '../types';
import { SafeImage } from './SafeImage';

const CATEGORIES: Array<'All' | GalleryMediaItem['category']> = [
  'All',
  'Plating & Prep',
  'The Table',
  'Reels & Motion',
  'Desserts',
];

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | GalleryMediaItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 border-b border-[#624837]/15 bg-[#A7C7E2]/18">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#1D4294] mb-2">
              PAST DINING EXPERIENCES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#24160E]">
              Scenes from Past Table 33 Evenings
            </h2>
            <p className="text-base text-[#624837] mt-2 max-w-[60ch]">
              Behind-the-pass plating clips, candlelit pours, marigold installations, and golden
              hour desserts captured at our Prayagraj table.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFDF4] border border-[#1D4294]/20 rounded-xl shrink-0">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1D4294] text-[#FFFDF4]'
                      : 'text-[#624837] hover:text-[#24160E]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative rounded-2xl overflow-hidden border border-[#624C3C]/15 bg-[#261911] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8431F] ${
                item.span === 'tall' ? 'sm:row-span-2 aspect-[3/4] sm:aspect-auto' : 'aspect-[4/5]'
              }`}
            >
              {item.type === 'video' ? (
                <>
                  <video
                    src={item.src}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#261911]/75 text-[#FDF7DC] flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                </>
              ) : (
                <SafeImage
                  src={item.src}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#261911]/90 via-[#261911]/45 to-transparent p-4 text-[#FFFDF4]">
                <p className="text-[11px] font-mono-tabular text-[#F6E394]">
                  {item.category} · {item.dateLabel}
                </p>
                <p className="font-display text-base font-semibold mt-0.5">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#1B120C]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#261911] border border-[#F6E394]/20 rounded-2xl overflow-hidden flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#261911]/85 text-[#FDF7DC] hover:bg-[#C8431F] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:w-3/5 bg-black flex items-center justify-center max-h-[75vh]">
              {activeItem.type === 'video' ? (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full max-h-[75vh] object-contain"
                />
              ) : (
                <SafeImage
                  src={activeItem.src}
                  alt={activeItem.title}
                  fallbackTitle={activeItem.title}
                  className="w-full h-full max-h-[75vh] object-contain"
                />
              )}
            </div>

            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between text-[#FDF7DC]">
              <div>
                <p className="font-mono-tabular text-xs text-[#F6E394]">
                  {activeItem.category} · {activeItem.dateLabel}
                </p>
                <h3 className="font-display text-2xl font-semibold mt-2">{activeItem.title}</h3>
                <p className="text-sm text-[#FDF7DC]/80 leading-relaxed mt-3">
                  {activeItem.caption}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#FDF7DC]/15 flex items-center justify-between">
                <span className="font-mono-tabular text-xs text-[#FDF7DC]/60">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous media"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="p-2.5 rounded-lg bg-[#FDF7DC]/10 hover:bg-[#FDF7DC]/20 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next media"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    className="p-2.5 rounded-lg bg-[#FDF7DC]/10 hover:bg-[#FDF7DC]/20 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
