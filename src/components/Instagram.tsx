import { useCallback, useState } from 'react';
import { ChevronRight, ZoomIn } from 'lucide-react';
import { config } from '@/data/config';
import { HOME_PREVIEW_PHOTOS, PREVIEW_COUNT, PREVIEW_MOSAIC_SLOTS, shufflePhotos } from '@/data/gallery';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';
import { InstagramIcon } from './BrandIcons';
import { PhotoLightbox } from './PhotoLightbox';

/** Preview compacto da galeria na home; a pagina completa fica em /galeria. */
export function Instagram() {
  const { instagram, instagramHandle } = config.social;
  const [photos] = useState(() => shufflePhotos(HOME_PREVIEW_PHOTOS));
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

  const previewPhotos = photos.slice(0, PREVIEW_COUNT);

  return (
    <section id="instagram" className="relative overflow-hidden bg-ink-900 py-24">
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle title="Galeria" className="mb-8 md:mb-10" />

        <Reveal animation="fadeInUp">
          <header className="mb-8 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div className="flex flex-col items-center gap-4 md:flex-row">
              <div className="rounded-full bg-[conic-gradient(from_180deg,#f9ce34,#ee2a7b,#6228d7,#f9ce34)] p-[3px]">
                <img
                  src="/images/logo-samba-cassin.png"
                  alt="Logo oficial do Samba do Cassin"
                  width={64}
                  height={64}
                  className="size-16 rounded-full border-4 border-ink-900 bg-ink-800 object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-3xl tracking-wide text-cream md:text-4xl">{instagramHandle}</h2>
                <p className="text-sm text-white/50">{config.instagramStats}</p>
              </div>
            </div>
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <InstagramIcon className="size-5" />
              Seguir
            </a>
          </header>
        </Reveal>

        {/* Mosaico de 6 fotos seguindo a composição aprovada no anexo. */}
        <div
          className="mx-auto grid aspect-square w-full max-w-xl grid-cols-4 gap-1.5 sm:gap-2"
          style={{ gridTemplateRows: 'repeat(6, minmax(0, 1fr))' }}
        >
          {previewPhotos.map((photo, photoIndex) => (
            <Reveal
              key={photo.src}
              animation="zoomIn"
              delay={(photoIndex % PREVIEW_COUNT) * 90}
              className="min-h-0 min-w-0 overflow-hidden rounded-xl"
              style={PREVIEW_MOSAIC_SLOTS[photoIndex]}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(photoIndex)}
                aria-label={`Ampliar foto ${photoIndex + 1} da galeria`}
                className="group relative block size-full cursor-zoom-in overflow-hidden rounded-xl bg-ink-800 shadow-[0_12px_30px_rgba(0,0,0,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
              >
                <img
                  src={photo.src}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="pointer-events-none absolute inset-0 rounded-xl border border-white/10 transition-colors duration-500 group-hover:border-gold-500/70" />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink-950/45 text-gold-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="size-8" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal animation="fadeInUp" className="mt-9 flex justify-center">
          <a href="/galeria" className="btn-outline">
            Ver a galeria completa <ChevronRight className="size-4" />
          </a>
        </Reveal>
      </div>

      <PhotoLightbox
        photos={photos}
        activeIndex={activeIndex}
        onClose={closeLightbox}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </section>
  );
}
