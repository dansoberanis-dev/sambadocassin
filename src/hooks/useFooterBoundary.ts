import { useEffect, useState, type RefObject } from 'react';

type FooterBoundary = {
  bottom: number | null;
  hidden: boolean;
};

const NORMAL_BOTTOM = 20;
const FOOTER_GAP = 16;
const NORMAL_POSITION: FooterBoundary = { bottom: null, hidden: false };

/** Mantém um controle fixo acima do footer e o oculta quando não cabe no espaço seguro. */
export function useFooterBoundary<T extends HTMLElement>(elementRef: RefObject<T | null>): FooterBoundary {
  const [boundary, setBoundary] = useState<FooterBoundary>(NORMAL_POSITION);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const element = elementRef.current;
        const footer = document.querySelector<HTMLElement>('footer');

        if (!element || !footer) {
          setBoundary((current) =>
            current.bottom === null && !current.hidden ? current : NORMAL_POSITION
          );
          return;
        }

        const viewportHeight = window.innerHeight;
        const normalBottomEdge = viewportHeight - NORMAL_BOTTOM;
        const footerTop = footer.getBoundingClientRect().top;
        const allowedBottomEdge = Math.min(normalBottomEdge, footerTop - FOOTER_GAP);
        const elementTop = allowedBottomEdge - element.getBoundingClientRect().height;
        const nextBoundary: FooterBoundary = {
          bottom: allowedBottomEdge < normalBottomEdge
            ? Math.round(viewportHeight - allowedBottomEdge)
            : null,
          hidden: elementTop < 0,
        };

        setBoundary((current) =>
          current.bottom === nextBoundary.bottom && current.hidden === nextBoundary.hidden
            ? current
            : nextBoundary
        );
      });
    };

    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    const observeLayout = () => {
      const footer = document.querySelector<HTMLElement>('footer');
      const main = document.querySelector<HTMLElement>('main');
      if (footer) resizeObserver?.observe(footer);
      if (main) resizeObserver?.observe(main);
      if (elementRef.current) resizeObserver?.observe(elementRef.current);
    };

    observeLayout();
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [elementRef]);

  return boundary;
}
