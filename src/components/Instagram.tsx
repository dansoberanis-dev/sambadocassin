import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X, ZoomIn } from 'lucide-react';
import { config } from '@/data/config';
import { Reveal } from './Reveal';
import { InstagramIcon } from './BrandIcons';

const PHOTO_NUMBERS = [
  12, 13, 14, 15, 17, 19, 20, 21, 23, 28,
  29, 30, 36, 40, 45, 64, 89, 98, 99, 101,
];
const PREVIEW_COUNT = 6;

const galleryPhotos = PHOTO_NUMBERS.map((number, index) => ({
  src: `/images/galeria/galeria-${String(number).padStart(3, '0')}.webp`,
  alt: `Foto ${index + 1} da galeria do Samba do Cassin`,
}));

function shufflePhotos<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

/** Galeria local que ocupa a antiga seção do Instagram. */
export function Instagram() {
  const { instagram, instagramHandle } = config.social;
  const [photos] = useState(() => shufflePhotos(galleryPhotos));
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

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

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  const visiblePhotos = expanded ? photos : photos.slice(0, PREVIEW_COUNT);

  return (
    <section id="instagram" className="relative overflow-hidden bg-ink-900 py-24">
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal animation="fadeInUp">
          <header className="mb-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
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
                <p className="font-display text-sm tracking-[0.35em] text-gold-400">SIGA NO INSTAGRAM</p>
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

        {/* Mosaico masonry: cada foto preserva sua proporcao e se encaixa em colunas. */}
        <div className="columns-2 gap-2 sm:columns-3 md:gap-3">
          {visiblePhotos.map((photo, photoIndex) => (
            <Reveal
              key={photo.src}
              animation="zoomIn"
              delay={(photoIndex % 6) * 90}
              className="mb-2 break-inside-avoid sm:mb-3"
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
                  loading={photoIndex < PREVIEW_COUNT ? 'eager' : 'lazy'}
                  decoding="async"
                  className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute inset-0 rounded-xl border border-white/10 transition-colors duration-500 group-hover:border-gold-500/70" />
                <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-ink-950/50 p-1.5 text-white/85 opacity-90 transition group-hover:bg-gold-500 group-hover:text-ink-950">
                  <InstagramIcon className="size-4" />
                </span>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink-950/45 text-gold-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="size-8" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal animation="fadeInUp" className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
            className="btn-outline"
          >
            {expanded ? 'Mostrar menos' : 'Ver a galeria completa'}
            {expanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>
        </Reveal>
      </div>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galeria de fotos"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/95 px-3 py-16 backdrop-blur-md"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              closeLightbox();
            }}
            aria-label="Fechar galeria"
            className="absolute right-4 top-4 z-20 flex size-12 items-center justify-center rounded-full border border-white/15 text-cream transition hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
          >
            <X className="size-6" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Foto anterior"
            className="absolute left-2 z-20 flex size-12 items-center justify-center rounded-full border border-white/20 bg-ink-900/70 text-cream transition hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 md:left-6"
          >
            <ChevronLeft className="size-6" />
          </button>

          <figure
            className="animate-lightbox mx-auto flex max-w-[calc(100vw-8rem)] items-center justify-center sm:max-w-[82vw] xl:max-w-6xl"
            style={{ touchAction: 'pan-y' }}
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const startX = touchStartX.current;
              const endX = event.changedTouches[0]?.clientX;
              touchStartX.current = null;
              if (startX === null || endX === undefined) return;

              const distance = endX - startX;
              if (Math.abs(distance) < 45) return;
              if (distance > 0) showPrevious();
              else showNext();
            }}
          >
            <img
              src={photos[activeIndex].src}
              alt={photos[activeIndex].alt}
              className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
          </figure>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Próxima foto"
            className="absolute right-2 z-20 flex size-12 items-center justify-center rounded-full border border-white/20 bg-ink-900/70 text-cream transition hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 md:right-6"
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      )}
    </section>
  );
}
