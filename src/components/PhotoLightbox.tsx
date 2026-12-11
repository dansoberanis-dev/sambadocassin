import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '@/data/gallery';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function PhotoLightbox({ photos, activeIndex, onClose, onPrevious, onNext }: PhotoLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const currentPhoto = activeIndex === null ? null : photos[activeIndex] ?? null;

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrevious();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, onClose, onNext, onPrevious]);

  if (!currentPhoto || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de fotos"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/95 px-3 py-16 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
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
          onPrevious();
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
          if (distance > 0) onPrevious();
          else onNext();
        }}
      >
        <img
          src={currentPhoto.src}
          alt={currentPhoto.alt}
          className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
        />
      </figure>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label="Próxima foto"
        className="absolute right-2 z-20 flex size-12 items-center justify-center rounded-full border border-white/20 bg-ink-900/70 text-cream transition hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 md:right-6"
      >
        <ChevronRight className="size-6" />
      </button>
    </div>
  );
}
