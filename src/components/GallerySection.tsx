import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../config/campaignConfig';
import { SafeImage } from './SafeImage';

const FILTER_CATEGORIES = ['All', 'Learning', 'Materials', 'Mentorship', 'Community'] as const;
type FilterCategory = (typeof FILTER_CATEGORIES)[number];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos: GalleryPhoto[] =
    activeFilter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeFilter);

  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, visiblePhotos.length]);

  function handleSelectFilter(category: FilterCategory) {
    setActiveFilter(category);
    setSelectedIndex(null);
  }

  return (
    <section id="gallery" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#5AA9E6] mb-3">
              Photo Gallery
            </p>
            <h2
              className="font-bold text-[#163A5F] tracking-[-0.02em] leading-[1.18]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Moments of Curiosity &amp; Community
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#526273] max-w-[58ch]">
              These images are illustrative, AI-generated visuals created to reflect the spirit of
              learning, mentorship, and shared joy. They are not photographs of actual beneficiaries
              or verified campaign events.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[#FFF9F0] border border-[#163A5F]/10 self-start md:self-auto"
            role="tablist"
            aria-label="Filter gallery images by theme"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(category)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A5F] ${
                    isActive
                      ? 'bg-[#163A5F] text-white shadow-sm'
                      : 'text-[#526273] hover:text-[#163A5F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group text-left rounded-[24px] overflow-hidden bg-[#FFF9F0] border border-[#163A5F]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A5F] ${
                activeFilter === 'All' && photo.spanClass ? photo.spanClass : ''
              }`}
              aria-label={`View larger image: ${photo.title}`}
            >
              <div className={`relative w-full overflow-hidden ${activeFilter === 'All' ? photo.aspectClass : 'aspect-[4/3]'}`}>
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2944]/65 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
                  aria-hidden="true"
                />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#163A5F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-[#F4C95D] mb-1">
                    {photo.category} · Illustrative
                  </p>
                  <p className="text-base sm:text-lg font-semibold leading-snug">
                    {photo.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0F2944]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-[28px] bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#0F2944] aspect-[16/10] sm:aspect-[16/9]">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className="w-full h-full object-contain bg-[#0F2944]"
              />
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 text-[#163A5F] flex items-center justify-center hover:bg-white transition-colors shadow-md"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#163A5F] flex items-center justify-center hover:bg-white transition-colors shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visiblePhotos.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#163A5F] flex items-center justify-center hover:bg-white transition-colors shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#526273]">
                  {activePhoto.category} · Illustrative visual ({selectedIndex + 1} of{' '}
                  {visiblePhotos.length})
                </p>
                <h3 className="mt-1 text-xl font-semibold text-[#163A5F]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#526273] max-w-2xl">
                  {activePhoto.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
