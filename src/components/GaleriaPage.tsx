import { useCallback, useState } from 'react';
import { ChevronLeft, ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS, shufflePhotos } from '@/data/gallery';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';
import { PhotoLightbox } from './PhotoLightbox';

/** Página independente para navegar pelas fotos sem alongar a home. */
export function GaleriaPage() {
  const [photos] = useState(() => shufflePhotos(GALLERY_PHOTOS));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length
    );
  }, [photos]);
  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % photos.length
    );
  }, [photos]);

  return (
    <div className="min-h-screen overflow-hidden bg-ink-900 text-cream">
      <header className="border-b border-white/10 bg-ink-950/80 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <a href="/" aria-label="Voltar ao início do site" className="shrink-0">
            <img
              src="/images/logo-horizontal-samba-cassin.png"
              alt="Samba do Cassin"
              width={328}
              height={89}
              className="h-9 w-auto max-w-[48vw] object-contain object-left md:h-12"
            />
          </a>
          <a href="/" className="btn-outline px-4 py-2 text-sm">
            <ChevronLeft className="size-4" />
            Voltar ao site
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-24 pt-14 md:px-8 md:pt-20">
        <SectionTitle title="Galeria" className="mb-10 md:mb-14" />

        <div className="columns-2 gap-3 sm:columns-3 xl:columns-4">
          {photos.map((photo, photoIndex) => (
            <Reveal
              key={photo.src}
              animation="zoomIn"
              delay={(photoIndex % 6) * 70}
              className="mb-3 break-inside-avoid md:mb-4"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(photoIndex)}
                aria-label={`Ampliar foto ${photoIndex + 1} da galeria`}
                className="group relative block h-auto w-full cursor-zoom-in overflow-hidden rounded-xl bg-ink-800 shadow-[0_12px_30px_rgba(0,0,0,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
              >
                <img
                  src={photo.src}
                  alt=""
                  aria-hidden="true"
                  loading={photoIndex < 6 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute inset-0 rounded-xl border border-white/10 transition-colors duration-500 group-hover:border-gold-500/70" />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink-950/45 text-gold-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="size-8" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a href="/" className="btn-outline">
            <ChevronLeft className="size-4" />
            Voltar ao site
          </a>
        </div>
      </main>

      <PhotoLightbox
        photos={photos}
        activeIndex={activeIndex}
        onClose={closeLightbox}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </div>
  );
}
