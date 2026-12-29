// Photo gallery data. This is a small handwritten catalogue (not a content
// collection) because the gallery is a single bilingual page with no
// per-photo routes: each entry carries its own image files, dimensions
// (used for width/height attributes so the masonry doesn't jump while
// loading), alt text and caption in both languages. Images live in
// public/photos/ as two sized WebP variants: `<slug>-800.webp` for the
// grid and `<slug>-1600.webp` for the lightbox.

import type { Lang } from './i18n';
import { withBase } from './paths';

export type PhotoGroup = 'estudio' | 'palco';
export type PhotoSize = 800 | 1600;

export interface Photo {
  /** Filename stem under public/photos/ (e.g. "sessao-estudio"). */
  slug: string;
  /** Pixel dimensions of the largest (1600) variant. */
  width: number;
  height: number;
  alt: Record<Lang, string>;
  caption: Record<Lang, string>;
  group: PhotoGroup;
  /** Year the photo was taken, when known. */
  year?: number;
}

/**
 * Curated order: the studio series opens the gallery, live shots close it.
 * The first entries double as the homepage strip and the hero collage.
 */
export const photos: Photo[] = [
  {
    slug: 'sessao-estudio',
    width: 1600,
    height: 1067,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Sessão de estúdio', en: 'Studio session' },
    alt: {
      pt: 'Flautista em pé ao microfone e dois músicos sentados, um deles com violão, entre painéis acústicos de madeira.',
      en: 'A flute player standing at the microphone and two seated musicians, one with an acoustic guitar, among wooden acoustic panels.',
    },
  },
  {
    slug: 'bateria-estudio',
    width: 1600,
    height: 1067,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Bateria', en: 'Drums' },
    alt: {
      pt: 'Baterista de costas para a câmera, sentado à bateria durante uma gravação em estúdio.',
      en: 'Drummer seen from behind, seated at the kit during a studio recording.',
    },
  },
  {
    slug: 'mesa-de-som',
    width: 1600,
    height: 1067,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Mesa de som', en: 'Mixing console' },
    alt: {
      pt: 'Close da mesa de som com cabos, botões e faders em um estúdio de gravação.',
      en: 'Close-up of a mixing console with cables, knobs, and faders in a recording studio.',
    },
  },
  {
    slug: 'preamp-avalon',
    width: 1600,
    height: 1067,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Pré-amplificador valvulado', en: 'Tube preamp' },
    alt: {
      pt: 'Close de um pré-amplificador valvulado Avalon com o medidor VU em destaque.',
      en: 'Close-up of an Avalon tube preamp with its VU meter in focus.',
    },
  },
  {
    slug: 'perfil-estudio',
    width: 1600,
    height: 1067,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Perfil', en: 'Profile' },
    alt: {
      pt: 'Músico de camisa preta visto de perfil, diante de painéis acústicos de madeira.',
      en: 'Musician in a black shirt seen in profile, in front of wooden acoustic panels.',
    },
  },
  {
    slug: 'olhar-estudio',
    width: 1600,
    height: 1067,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Olhar', en: 'A look' },
    alt: {
      pt: 'Close do rosto de um músico de perfil, olhando para a esquerda, em estúdio.',
      en: 'Close-up of a musician’s face in profile, looking left, in the studio.',
    },
  },
  {
    slug: 'flauta-sessao',
    width: 1600,
    height: 1067,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Flauta e mesa de trabalho', en: 'Flute and workstation' },
    alt: {
      pt: 'Flautista tocando em pé ao lado de um músico sentado à mesa de trabalho do estúdio.',
      en: 'Flute player performing standing up beside a musician seated at the studio workstation.',
    },
  },
  {
    slug: 'flauta-mesa',
    width: 1600,
    height: 1067,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Flauta ao microfone', en: 'Flute at the mic' },
    alt: {
      pt: 'Flautista tocando em pé diante de um microfone, enquanto outro músico acompanha sentado em primeiro plano.',
      en: 'Flute player standing at a microphone while another musician follows along in the foreground.',
    },
  },
  {
    slug: 'flauta-microfone',
    width: 1600,
    height: 2400,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Flauta', en: 'Flute' },
    alt: {
      pt: 'Flautista de camisa estampada tocando em pé diante do microfone em estúdio.',
      en: 'Flute player in a patterned shirt performing standing at the microphone in the studio.',
    },
  },
  {
    slug: 'guitarra-sessao',
    width: 1600,
    height: 2400,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Guitarra', en: 'Guitar' },
    alt: {
      pt: 'Guitarrista sentado tocando guitarra elétrica em uma sala de estúdio com piso de madeira.',
      en: 'Guitarist seated playing electric guitar in a studio room with a wooden floor.',
    },
  },
  {
    slug: 'sala-de-controle',
    width: 1280,
    height: 853,
    group: 'estudio',
    year: 2023,
    caption: { pt: 'Sala de controle', en: 'Control room' },
    alt: {
      pt: 'Sala de controle na penumbra: um músico sentado diante dos monitores e da tela do computador com a sessão de áudio aberta.',
      en: 'Control room in low light: a musician seated in front of the monitors and a computer screen with the audio session open.',
    },
  },
  {
    slug: 'guitarra-luz-verde',
    width: 1600,
    height: 2133,
    group: 'palco',
    year: 2022,
    caption: { pt: 'Luz verde', en: 'Green light' },
    alt: {
      pt: 'Guitarrista tocando uma guitarra branca e roxa sob luz verde.',
      en: 'Guitarist playing a white and purple guitar under green light.',
    },
  },
  {
    slug: 'engenheiro-flauta',
    width: 1280,
    height: 720,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Engenheiro e flauta', en: 'Engineer and flute' },
    alt: {
      pt: 'Engenheiro de máscara branca na mesa de som e flautista em pé atrás dele, em uma sala com painéis verde-amarelos.',
      en: 'Engineer in a white mask at the mixing desk and a flute player standing behind them, in a room with green and yellow panels.',
    },
  },
  {
    slug: 'flauta-violao',
    width: 1280,
    height: 720,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Flauta e violão', en: 'Flute and acoustic guitar' },
    alt: {
      pt: 'Dois músicos em estúdio: um toca flauta diante do microfone e o outro acompanha com violão.',
      en: 'Two musicians in the studio: one plays flute at the microphone while the other accompanies on acoustic guitar.',
    },
  },
  {
    slug: 'estudio-2022',
    width: 1280,
    height: 720,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Estúdio', en: 'Studio' },
    alt: {
      pt: 'Vista ampla do estúdio com bateria ao fundo e guitarrista sentado, entre painéis acústicos azuis e amarelos.',
      en: 'Wide view of the studio with drums in the background and a guitarist seated, among blue and yellow acoustic panels.',
    },
  },
  {
    slug: 'bateria-2022',
    width: 1280,
    height: 720,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Bateria no estúdio', en: 'Drums in the studio' },
    alt: {
      pt: 'Baterista tocando em uma sala de estúdio com painéis acústicos azuis e amarelos.',
      en: 'Drummer playing in a studio room with blue and yellow acoustic panels.',
    },
  },
  {
    slug: 'guitarra-canto',
    width: 720,
    height: 1280,
    group: 'estudio',
    year: 2022,
    caption: { pt: 'Guitarra no canto', en: 'Guitar in the corner' },
    alt: {
      pt: 'Guitarrista sentado no canto de uma sala de estúdio com painéis azuis e amarelos.',
      en: 'Guitarist seated in the corner of a studio room with blue and yellow panels.',
    },
  },
  {
    slug: 'gnose-ao-vivo',
    width: 500,
    height: 376,
    group: 'palco',
    year: 2025,
    caption: { pt: 'Gnose !!! — ao vivo', en: 'Gnose !!! — live' },
    alt: {
      pt: 'Banda ao vivo no palco, com guitarrista de camisa estampada em primeiro plano e a inscrição “Gnose !!!” no canto.',
      en: 'Band performing live on stage, with a guitarist in a patterned shirt in the foreground and the words “Gnose !!!” in the corner.',
    },
  },
  {
    slug: 'ao-vivo',
    width: 800,
    height: 548,
    group: 'palco',
    caption: { pt: 'Ao vivo', en: 'Live' },
    alt: {
      pt: 'Registro antigo de show: músicos no palco sob luz baixa, com o público em primeiro plano.',
      en: 'An older live shot: musicians on stage under low light, with the audience in the foreground.',
    },
  },
  {
    slug: 'retrato',
    width: 756,
    height: 756,
    group: 'estudio',
    caption: { pt: 'Retrato', en: 'Portrait' },
    alt: {
      pt: 'Retrato do artista sorrindo, de camisa vinho, contra uma parede cinza.',
      en: 'Portrait of the artist smiling, in a maroon shirt, against a gray wall.',
    },
  },
];

export const photoGroups: PhotoGroup[] = ['estudio', 'palco'];

/** Base-relative URL for one sized variant of a photo. */
export function photoSrc(slug: string, size: PhotoSize = 800): string {
  return `/photos/${slug}-${size}.webp`;
}

/** Full `srcset` (already base-prefixed) for the grid image. */
export function photoSrcSet(slug: string): string {
  return `${withBase(photoSrc(slug, 800))} 800w, ${withBase(photoSrc(slug, 1600))} 1600w`;
}

export function getPhoto(slug: string): Photo {
  const photo = photos.find((p) => p.slug === slug);
  if (!photo) throw new Error(`Unknown photo "${slug}"`);
  return photo;
}

/** Pick a localized alt/caption, falling back to Portuguese. */
export function photoText(photo: Photo, field: 'alt' | 'caption', lang: Lang): string {
  return photo[field][lang] ?? photo[field].pt;
}
