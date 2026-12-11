export interface GalleryPhoto {
  src: string;
  alt: string;
}

const PHOTO_NUMBERS = [
  12, 13, 14, 15, 17, 19, 20, 21, 23, 28,
  29, 30, 36, 40, 45, 64, 89, 98, 99, 101,
];

export const PREVIEW_COUNT = 6;

export const GALLERY_PHOTOS: GalleryPhoto[] = PHOTO_NUMBERS.map((number, index) => ({
  src: `/images/galeria/galeria-${String(number).padStart(3, '0')}.webp`,
  alt: `Foto ${index + 1} da galeria do Samba do Cassin`,
}));

/** Embaralha sem modificar a lista original; a ordem fica estável durante a visita. */
export function shufflePhotos<T>(items: readonly T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

/** Seis posições do mosaico aprovado: 4 colunas x 6 linhas, com cartões de tamanhos distintos. */
export const PREVIEW_MOSAIC_SLOTS = [
  { gridColumn: '1 / 2', gridRow: '1 / 3' },
  { gridColumn: '2 / 3', gridRow: '1 / 3' },
  { gridColumn: '3 / 5', gridRow: '1 / 4' },
  { gridColumn: '1 / 3', gridRow: '3 / 5' },
  { gridColumn: '1 / 3', gridRow: '5 / 7' },
  { gridColumn: '3 / 5', gridRow: '4 / 7' },
] as const;
