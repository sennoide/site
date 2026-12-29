// Shared helpers for the Letras collection. Each lyric file is a Markdown
// file nested under a folder named after its release slug, with `release` +
// `track` in frontmatter; everything else in the body is the original lyric
// sheet (sections like Verso/Refrão/Instrumental, then a Ficha Técnica).
// Parsing happens here so the gallery and lyric pages can style the lyric
// text and the technical credits differently without the source files having
// to change shape.

import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';
import { withBase } from './paths';

export type LyricEntry = CollectionEntry<'lyrics'>;

/** All lyric entries, grouped by release slug and ordered by track number. */
export async function getLyricsByRelease(): Promise<Map<string, LyricEntry[]>> {
  const all = await getCollection('lyrics');
  const byRelease = new Map<string, LyricEntry[]>();

  for (const lyric of all) {
    const list = byRelease.get(lyric.data.release) ?? [];
    list.push(lyric);
    byRelease.set(lyric.data.release, list);
  }

  for (const list of byRelease.values()) {
    list.sort((a, b) => a.data.track - b.data.track || a.id.localeCompare(b.id));
  }

  return byRelease;
}

export async function getLyricsForRelease(releaseId: string): Promise<LyricEntry[]> {
  const byRelease = await getLyricsByRelease();
  return byRelease.get(releaseId) ?? [];
}

export function lyricsIndexHref(lang: Lang): string {
  return withBase(lang === 'en' ? '/en/letras' : '/letras');
}

/** Lyric pages live at /letras/<release-slug>/<track-file> (and /en/letras/...). */
export function lyricHref(lang: Lang, lyric: LyricEntry): string {
  const prefix = lang === 'en' ? '/en' : '';
  return withBase(`${prefix}/letras/${lyric.id}`);
}

export interface LyricStanza {
  lines: string[];
}

export interface LyricSection {
  label: string;
  stanzas: LyricStanza[];
}

export interface LyricCreditGroup {
  label: string;
  lines: string[];
}

export interface ParsedLyrics {
  /** True for tracks whose lyric sheet only says `#### Instrumental`. */
  instrumental: boolean;
  sections: LyricSection[];
  credits: LyricCreditGroup[];
}

function splitStanzas(lines: string[]): LyricStanza[] {
  const stanzas: LyricStanza[] = [];
  let current: string[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (line === '') {
      if (current.length > 0) {
        stanzas.push({ lines: current });
        current = [];
      }
    } else {
      current.push(line);
    }
  }

  if (current.length > 0) stanzas.push({ lines: current });
  return stanzas;
}

export function parseLyricBody(body: string): ParsedLyrics {
  const normalized = body.replace(/\r\n?/g, '\n').replace(/^\uFEFF/, '');
  const [main = '', creditsRaw = ''] = normalized.split(/\n---[ \t]*\n/, 2);

  const sections: LyricSection[] = [];
  // Some lyric sheets (e.g. "Metapráxis, Pt. 1") write their lines straight
  // under `### Letra` with no `#### Section` heading — collect those lines
  // as an untitled leading section so they aren't dropped on the floor.
  let preamble: string[] = [];
  let currentSection: { label: string; lines: string[] } | null = null;

  for (const raw of main.split('\n')) {
    const line = raw.trimEnd();
    const heading = line.match(/^####\s+(.+?)\s*$/);
    if (heading) {
      if (currentSection) {
        sections.push({
          label: currentSection.label,
          stanzas: splitStanzas(currentSection.lines),
        });
      }
      currentSection = { label: heading[1], lines: [] };
      continue;
    }
    // `## Song title` and `### Letra` are replaced by the page's own header.
    if (/^#{2,3}\s+/.test(line)) continue;
    if (currentSection) currentSection.lines.push(line);
    else preamble.push(line);
  }
  if (currentSection) {
    sections.push({
      label: currentSection.label,
      stanzas: splitStanzas(currentSection.lines),
    });
  }
  if (preamble.some((line) => line.trim() !== '')) {
    sections.unshift({ label: '', stanzas: splitStanzas(preamble) });
  }

  const credits: LyricCreditGroup[] = [];
  let currentCredit: { label: string; lines: string[] } | null = null;

  for (const raw of creditsRaw.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const heading = line.match(/^####\s+(.+?)\s*$/);
    if (heading) {
      if (currentCredit) credits.push(currentCredit);
      currentCredit = { label: heading[1], lines: [] };
      continue;
    }
    if (/^#{2,3}\s+/.test(line)) continue; // `### Ficha Técnica`
    if (currentCredit) currentCredit.lines.push(line);
  }
  if (currentCredit) credits.push(currentCredit);

  const instrumental =
    sections.length > 0 &&
    sections.every((section) => section.label === 'Instrumental' && section.stanzas.length === 0);

  return { instrumental, sections, credits };
}

export function isInstrumentalLyric(entry: LyricEntry): boolean {
  return parseLyricBody(entry.body ?? '').instrumental;
}

/** Splits `Name: Role` credit lines so name and role can be styled apart. */
export function splitCreditLine(line: string): { name: string; role: string } | null {
  const index = line.indexOf(':');
  if (index === -1) return null;
  return {
    name: line.slice(0, index).trim(),
    role: line.slice(index + 1).trim(),
  };
}

const enLabels: Record<string, string> = {
  Verso: 'Verse',
  Refrão: 'Chorus',
  Ponte: 'Bridge',
  'Ponte #1': 'Bridge #1',
  'Ponte #2': 'Bridge #2',
  'Pré-verso': 'Pre-chorus',
  'Pré-Verso': 'Pre-chorus',
  Coda: 'Coda',
  Instrumental: 'Instrumental',
  'Criação:': 'Creation:',
  'Instrumentos:': 'Instruments:',
};

/** Section / credits-group labels (Verso, Refrão, Criação…) in the UI language. */
export function lyricLabel(label: string, lang: Lang): string {
  if (lang === 'pt') return label;
  return enLabels[label] ?? label;
}

export function getLyricNeighbors(lyrics: LyricEntry[], lyricId: string) {
  const index = lyrics.findIndex((lyric) => lyric.id === lyricId);
  return {
    prev: index > 0 ? lyrics[index - 1] : null,
    next: index >= 0 && index < lyrics.length - 1 ? lyrics[index + 1] : null,
  };
}
