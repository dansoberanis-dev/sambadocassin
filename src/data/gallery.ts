export interface GalleryPhoto {
  src: string;
  alt: string;
}

const PHOTO_NUMBERS = [
  12, 13, 14, 15, 17, 19, 20, 21, 23, 28,
  29, 30, 36, 40, 45, 64, 89, 98, 99, 101,
];

export const PREVIEW_COUNT = 6;

/** Pool original do preview: continua com 20 fotos; só 6 aparecem na home. */
export const HOME_PREVIEW_PHOTOS: GalleryPhoto[] = PHOTO_NUMBERS.map((number, index) => ({
  src: `/images/galeria/galeria-${String(number).padStart(3, '0')}.webp`,
  alt: `Foto ${index + 1} da galeria do Samba do Cassin`,
}));

/** Fotos adicionais exibidas apenas na página dedicada da galeria. */
const EXTRA_GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: '/images/galeria/galeria-extra-01.webp', alt: 'Roda de samba vista de cima, com o público ao redor' },
  { src: '/images/galeria/galeria-extra-02.webp', alt: 'Roda de samba cercada pelo público no salão' },
  { src: '/images/galeria/galeria-extra-03.webp', alt: 'Músicos e público reunidos em uma roda de samba' },
  { src: '/images/galeria/galeria-extra-04.webp', alt: 'Samba ao vivo em um bar, com músicos e público' },
  { src: '/images/galeria/galeria-extra-05.webp', alt: 'Vista superior dos músicos tocando para a roda' },
  { src: '/images/galeria/galeria-extra-06.webp', alt: 'Cassin cantando e tocando cavaquinho' },
  { src: '/images/galeria/galeria-extra-07.webp', alt: 'Cassin tocando cavaquinho visto de lado' },
  { src: '/images/galeria/galeria-extra-08.webp', alt: 'Cantor interagindo com o público durante o samba' },
  { src: '/images/galeria/galeria-extra-09.webp', alt: 'Músico de camisa azul cantando e tocando na roda de samba' },
  { src: '/images/galeria/galeria-extra-10.webp', alt: 'Artista de terno branco e chapéu durante a apresentação' },
  { src: '/images/galeria/galeria-extra-11.webp', alt: 'Mulheres dançando e aplaudindo durante o samba' },
  { src: '/images/galeria/galeria-extra-12.webp', alt: 'Roda de samba com músicos e público reunidos no bar' },
  { src: '/images/galeria/galeria-extra-13.webp', alt: 'Músicos tocando ao lado de artista de terno branco' },
  { src: '/images/galeria/galeria-extra-14.webp', alt: 'Vista elevada da roda de samba e dos músicos' },
  { src: '/images/galeria/galeria-extra-15.webp', alt: 'Cantor de perfil ao microfone durante o samba' },
  { src: '/images/galeria/galeria-extra-16.webp', alt: 'Músico visto de costas tocando na roda de samba' },
  { src: '/images/galeria/galeria-extra-17.webp', alt: 'Cantora convidada cantando ao microfone durante o samba' },
  { src: '/images/galeria/galeria-extra-18.webp', alt: 'Cantora se apresentando ao microfone diante do público' },
];

/** Página completa: 20 fotos originais + 18 fotos adicionadas. */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  ...HOME_PREVIEW_PHOTOS,
  ...EXTRA_GALLERY_PHOTOS,
];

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
