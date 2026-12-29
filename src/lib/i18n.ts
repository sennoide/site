// Central translation dictionary for the site's UI chrome (nav, footer,
// buttons, empty states, metadata). Page *content* — release notes, journal
// entries, the About text — lives in its own files; this file is only for
// strings that repeat across the site or wrap around that content.
//
// Portuguese (pt) is the default/primary language and lives at "/".
// English (en) lives under "/en/". See astro.config.mjs for the routing.

import { stripBase, withBase } from './paths';

export const defaultLang = 'pt' as const;

export const languages = {
  pt: 'Português',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const ui = {
  pt: {
    'site.name': 'Sennóide',
    'site.tagline': 'Projeto musical independente',
    'site.description':
      'Sennóide é um projeto musical solo e independente, ativo desde 2021. Álbuns, EPs, singles, vídeos e rearranjos com IA, todos autogeridos.',

    'nav.music': 'Música',
    'nav.lyrics': 'Letras',
    'nav.photos': 'Fotos',
    'nav.videos': 'Vídeos',
    'nav.journal': 'Diário',
    'nav.about': 'Sobre',
    'nav.comments': 'Comentários',
    'nav.menu.open': 'Abrir menu',
    'nav.menu.close': 'Fechar menu',
    'nav.skip': 'Pular para o conteúdo',
    'nav.language.switchTo': 'EN',
    'nav.language.current': 'Português',

    'common.viewAll': 'Ver tudo',

    'home.kicker': 'Brasil · Desde 2021',
    'home.lead':
      'Composições, arranjos e vídeos feitos por conta própria, hospedados por conta própria.',
    'home.cta': 'Ouvir os novos arranjos',
    'home.ctaPhotos': 'Ver fotos',
    'home.aiNote':
      'Novas versões de músicas antigas, reimaginadas com ferramentas de IA.',
    'home.stat.releases': 'lançamentos',
    'home.stat.photos': 'fotos',
    'home.stat.videos': 'vídeos',
    'home.collageLabel': 'Estúdio · 2022',

    'section.releases.label': 'Últimos lançamentos',
    'section.releases.empty':
      'O arquivo está sendo montado. Os primeiros lançamentos aparecem aqui em breve.',
    'section.photos.label': 'Fotos',
    'section.photos.cta': 'Ver todas as fotos',
    'section.videos.label': 'Vídeos em destaque',
    'section.videos.empty':
      'Os vídeos — ao vivo, caseiros e visualizers — vão aparecer aqui em breve.',
    'section.journal.label': 'Diário',
    'journal.intro':
      'Atualizações curtas sobre o que está sendo feito, à medida que acontece.',
    'section.journal.empty':
      'Atualizações curtas sobre o que está sendo feito vão aparecer aqui.',
    'section.about.label': 'Sobre',
    'section.about.cta': 'Ler mais',

    'about.title': 'Sobre',
    'about.intro':
      'Sennóide é um projeto musical solo, independente desde 2021, com sede em Recife, Brasil.',

    'comments.title': 'Comentários',
    'comments.intro':
      'Deixe seu comentário por e-mail. Leio e respondo aqui no mural.',
    'comments.cta': 'Enviar comentário',
    'comments.replyLabel': 'Sennóide respondeu',
    'comments.empty': 'Nenhum comentário publicado ainda.',

    'stub.badge': 'Em construção',
    'stub.body':
      'Esta seção ainda está sendo montada. Volte em breve para ver o conteúdo completo.',
    'stub.back': 'Voltar para a página inicial',

    'player.play': 'Tocar',
    'player.pause': 'Pausar',
    'player.previous': 'Faixa anterior',
    'player.next': 'Próxima faixa',
    'player.shuffle': 'Aleatório',
    'player.repeat.off': 'Repetição desligada — clique para repetir o álbum',
    'player.repeat.all': 'Repetindo o álbum — clique para repetir só a faixa',
    'player.repeat.one': 'Repetindo a faixa — clique para desligar',
    'player.seek': 'Progresso da faixa',
    'player.tracklist': 'Faixas',
    'player.downloads': 'Baixar',
    'player.shortcuts':
      'Atalhos: espaço tocar/pausar · ← → avançar/voltar 5s · [ ] faixa anterior/seguinte',
    'player.credits': 'Créditos',
    'player.relatedArrangement': 'Rearranjo de',
    'player.relatedOriginal': 'Composição original de',

    'release.back': 'Voltar para Música',
    'release.referencedBy': 'Rearranjo disponível',
    'release.prev': 'Trabalho anterior',
    'release.next': 'Trabalho seguinte',
    'release.type.album': 'Álbum',
    'release.type.ep': 'EP',
    'release.type.single': 'Single',
    'release.type.compilation': 'Coletânea',
    'release.type.ai-arrangement': 'Rearranjo com IA',
    'release.type.live': 'Ao vivo',
    'release.type.collaboration': 'Colaboração',
    'release.relatedVideos': 'Vídeos relacionados',

    'music.title': 'Música',
    'music.intro':
      'Todos os lançamentos, dos primeiros singles aos rearranjos mais recentes.',
    'music.aiSection': 'Rearranjos com IA',
    'music.aiSectionNote':
      'Composições anteriores de Sennóide, reimaginadas com ferramentas de orquestração e arranjo assistidas por IA. As composições originais continuam inteiramente autorais.',
    'music.empty': 'Nenhum lançamento por aqui ainda.',

    'lyrics.title': 'Letras',
    'lyrics.intro': 'Todas as letras do acervo, álbum por álbum.',
    'lyrics.summary.albums': 'álbuns',
    'lyrics.summary.tracks': 'faixas',
    'lyrics.empty': 'Nenhuma letra por aqui ainda.',
    'lyrics.back': 'Voltar para Letras',
    'lyrics.short': 'Letra',
    'lyrics.view': 'Ver letra',
    'lyrics.track': 'Faixa',
    'lyrics.album': 'Álbum',
    'lyrics.albumLink': 'Letras deste álbum',
    'lyrics.credits': 'Ficha Técnica',
    'lyrics.instrumental': 'Instrumental',
    'lyrics.instrumentalNotice': 'Faixa instrumental — sem letra.',
    'lyrics.prev': 'Faixa anterior',
    'lyrics.next': 'Próxima faixa',

    'photos.title': 'Fotos',
    'photos.intro': 'Registros do estúdio e do palco — sessões de gravação, ensaios e shows.',
    'photos.summary': 'fotos',
    'photos.empty': 'Nenhuma foto por aqui ainda.',
    'photos.filter.label': 'Filtrar fotos',
    'photos.filter.all': 'Todas',
    'photos.filter.estudio': 'Estúdio',
    'photos.filter.palco': 'Palco',
    'photos.open': 'Ampliar foto',
    'photos.dialog': 'Visualizador de fotos',
    'photos.close': 'Fechar',
    'photos.prev': 'Foto anterior',
    'photos.next': 'Próxima foto',

    'videos.title': 'Vídeos',
    'videos.intro':
      'Videoclipes, registros ao vivo e visualizers — tudo feito em casa.',
    'videos.empty': 'Nenhum vídeo por aqui ainda.',
    'video.watch': 'Assistir',
    'video.back': 'Voltar para Vídeos',
    'video.appearsOn': 'Faz parte de',
    'video.kind.visualizer': 'Visualizer',
    'video.kind.diy': 'Caseiro',
    'video.kind.live': 'Ao vivo',
    'video.kind.music-video': 'Videoclipe',
    'video.kind.other': 'Outros',

    'footer.selfHosted': 'Música original. Sem streaming, sem anúncios, sem rastreamento.',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.nav': 'Navegação do rodapé',

    'about.portraitAlt': 'Retrato do artista sorrindo, de camisa vinho, contra uma parede cinza.',

    '404.title': 'Página não encontrada',
    '404.body': 'Essa página não existe, ou ainda não foi construída.',
  },
  en: {
    'site.name': 'Sennóide',
    'site.tagline': 'Independent music project',
    'site.description':
      'Sennóide is an independent solo music project, active since 2021. Albums, EPs, singles, videos, and AI arrangements, entirely self-hosted.',

    'nav.music': 'Music',
    'nav.lyrics': 'Lyrics',
    'nav.photos': 'Photos',
    'nav.videos': 'Videos',
    'nav.journal': 'Journal',
    'nav.about': 'About',
    'nav.comments': 'Comments',
    'nav.menu.open': 'Open menu',
    'nav.menu.close': 'Close menu',
    'nav.skip': 'Skip to content',
    'nav.language.switchTo': 'PT',
    'nav.language.current': 'English',

    'common.viewAll': 'View all',

    'home.kicker': 'Brazil · Since 2021',
    'home.lead':
      'Self-written, self-recorded, self-hosted — songs, arrangements, and video.',
    'home.cta': 'Listen to the new arrangements',
    'home.ctaPhotos': 'See photos',
    'home.aiNote':
      'New versions of older songs, reinterpreted with AI-assisted tools.',
    'home.stat.releases': 'releases',
    'home.stat.photos': 'photos',
    'home.stat.videos': 'videos',
    'home.collageLabel': 'Studio · 2022',

    'section.releases.label': 'Latest releases',
    'section.releases.empty':
      'The archive is still being built. The first releases will land here soon.',
    'section.photos.label': 'Photos',
    'section.photos.cta': 'View all photos',
    'section.videos.label': 'Featured videos',
    'section.videos.empty':
      'Live footage, DIY videos, and visualizers will show up here soon.',
    'section.journal.label': 'Journal',
    'journal.intro':
      'Short updates on what\u2019s being worked on, as it happens.',
    'section.journal.empty':
      'Short updates on what\u2019s being worked on will appear here.',
    'section.about.label': 'About',
    'section.about.cta': 'Read more',

    'about.title': 'About',
    'about.intro':
      'Sennóide is an independent solo music project, based in Recife – Brazil, active since 2021.',

    'comments.title': 'Comments',
    'comments.intro':
      "Leave your comment by email — I will read and reply here.",
    'comments.cta': 'Send a comment',
    'comments.replyLabel': 'Sennóide replied',
    'comments.empty': 'No comments published yet.',

    'stub.badge': 'Under construction',
    'stub.body':
      'This section is still being built. Check back soon for the full content.',
    'stub.back': 'Back to the homepage',

    'player.play': 'Play',
    'player.pause': 'Pause',
    'player.previous': 'Previous track',
    'player.next': 'Next track',
    'player.shuffle': 'Shuffle',
    'player.repeat.off': 'Repeat off — click to repeat the album',
    'player.repeat.all': 'Repeating the album — click to repeat just this track',
    'player.repeat.one': 'Repeating this track — click to turn off',
    'player.seek': 'Track progress',
    'player.tracklist': 'Tracklist',
    'player.downloads': 'Download',
    'player.shortcuts':
      'Shortcuts: space play/pause · ← → seek 5s · [ ] previous/next track',
    'player.credits': 'Credits',
    'player.relatedArrangement': 'Arrangement of',
    'player.relatedOriginal': 'Original composition by',

    'release.back': 'Back to Music',
    'release.referencedBy': 'Arrangement available',
    'release.prev': 'Earlier work',
    'release.next': 'Later work',
    'release.type.album': 'Album',
    'release.type.ep': 'EP',
    'release.type.single': 'Single',
    'release.type.compilation': 'Compilation',
    'release.type.ai-arrangement': 'AI Arrangement',
    'release.type.live': 'Live',
    'release.type.collaboration': 'Collaboration',
    'release.relatedVideos': 'Related videos',

    'music.title': 'Music',
    'music.intro':
      'Every release, from the first singles to the latest arrangements.',
    'music.aiSection': 'AI Arrangements',
    'music.aiSectionNote':
      'Earlier Sennóide compositions, reimagined with AI-assisted orchestration and arrangement tools. The original compositions remain entirely mine.',
    'music.empty': 'Nothing released here yet.',

    'lyrics.title': 'Lyrics',
    'lyrics.intro': 'Every lyric in the archive, album by album.',
    'lyrics.summary.albums': 'albums',
    'lyrics.summary.tracks': 'tracks',
    'lyrics.empty': 'No lyrics here yet.',
    'lyrics.back': 'Back to Lyrics',
    'lyrics.short': 'Lyrics',
    'lyrics.view': 'View lyrics',
    'lyrics.track': 'Track',
    'lyrics.album': 'Album',
    'lyrics.albumLink': 'Lyrics for this album',
    'lyrics.credits': 'Credits',
    'lyrics.instrumental': 'Instrumental',
    'lyrics.instrumentalNotice': 'Instrumental track — no lyrics.',
    'lyrics.prev': 'Previous track',
    'lyrics.next': 'Next track',

    'photos.title': 'Photos',
    'photos.intro': 'Records from the studio and the stage — recording sessions, rehearsals, and shows.',
    'photos.summary': 'photos',
    'photos.empty': 'No photos here yet.',
    'photos.filter.label': 'Filter photos',
    'photos.filter.all': 'All',
    'photos.filter.estudio': 'Studio',
    'photos.filter.palco': 'Stage',
    'photos.open': 'Enlarge photo',
    'photos.dialog': 'Photo viewer',
    'photos.close': 'Close',
    'photos.prev': 'Previous photo',
    'photos.next': 'Next photo',

    'videos.title': 'Videos',
    'videos.intro':
      'Music videos, live footage, and visualizers — all made at home.',
    'videos.empty': 'Nothing here yet.',
    'video.watch': 'Watch',
    'video.back': 'Back to Videos',
    'video.appearsOn': 'Appears on',
    'video.kind.visualizer': 'Visualizer',
    'video.kind.diy': 'DIY',
    'video.kind.live': 'Live',
    'video.kind.music-video': 'Music Video',
    'video.kind.other': 'Other',

    'footer.selfHosted': 'Original music. No streaming, no ads, no tracking.',
    'footer.rights': 'All rights reserved.',
    'footer.nav': 'Footer navigation',

    'about.portraitAlt': 'Portrait of the artist smiling, in a maroon shirt, against a gray wall.',

    '404.title': 'Page not found',
    '404.body': 'This page doesn\u2019t exist yet, or hasn\u2019t been built.',
  },
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

/** Reads the active language from an Astro URL, e.g. new URL(Astro.url).
 *  Strips `base` first — url.pathname includes it (e.g.
 *  "/site/en/about"), and without stripping it, the "en" segment
 *  would never land in the right position to be detected. */
export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = stripBase(url.pathname).split('/');
  if (maybeLang === 'en') return 'en';
  return defaultLang;
}

/** Returns a t() function bound to the given language. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Given the current pathname and a target language, returns the equivalent
 * path in that language. Both languages use the same slugs (e.g. "/about"
 * and "/en/about"), so switching is a pure prefix swap — no lookup table
 * to maintain as pages get added. `pathname` is expected in the form
 * Astro.url.pathname gives it (includes `base`); strip it before doing
 * prefix logic, then re-add it via withBase() on the way out.
 */
export function getLocalizedPath(pathname: string, targetLang: Lang): string {
  const withoutBase = stripBase(pathname);
  const withoutEnPrefix = withoutBase.replace(/^\/en(\/|$)/, '/');

  const result =
    targetLang === 'en'
      ? withoutEnPrefix === '/'
        ? '/en/'
        : `/en${withoutEnPrefix}`
      : withoutEnPrefix;

  return withBase(result);
}
