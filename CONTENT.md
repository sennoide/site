# Replacing placeholder content

Everything under `public/artwork/`, `public/audio/placeholder/`, and
`public/video/placeholder/` is generated placeholder — sine-tone audio,
generated SVG covers, a generated waveform video. This is a walkthrough for
swapping it for the real thing, and for rewriting the placeholder prose.
No terminal skills beyond editing a text file and running `npm run build`
are assumed.

Every release/journal/video is one Markdown file with a frontmatter block
(the `---`-fenced part at the top) — that's the only part you ever need to
edit. The blank body below the second `---` is unused; leave it empty.

## Replacing a release's artwork

1. Get your artwork file — a square image (e.g. `1400x1400`), `.jpg` or
   `.png`, works best. Put it in `public/artwork/`, e.g.
   `public/artwork/padroes-invisiveis.jpg`.
2. Open the release's file in `src/content/releases/` (e.g.
   `padroes-invisiveis.md`) and change the `cover:` line to point at it:
   ```yaml
   cover: /artwork/padroes-invisiveis.jpg
   ```
   (Path starts with `/artwork/...` — everything in `public/` is served
   from the site root, so `public/artwork/x.jpg` is `/artwork/x.jpg`.)
3. Update `coverAlt` (both `pt` and `en`) to actually describe the new
   image — it's read aloud by screen readers, so it should describe what's
   *in* the photo, not repeat the title.
4. You can now delete the old placeholder SVG for that release from
   `public/artwork/` if you like — nothing else references it.

## Replacing a release's audio

Each track has an `audio.src` — the file the player streams — and an
optional `audio.downloads` list for direct download links.

```yaml
tracks:
  - title: "Abertura"
    duration: 195              # real duration in seconds — update this
    audio:
      src: https://your-bunny-pull-zone.b-cdn.net/padroes-invisiveis/abertura.mp3
      downloads:
        - label: "FLAC"
          href: https://your-bunny-pull-zone.b-cdn.net/padroes-invisiveis/abertura.flac
        - label: "MP3 320"
          href: https://your-bunny-pull-zone.b-cdn.net/padroes-invisiveis/abertura.mp3
```

- `audio.src` can be a full `https://` URL (your Bunny.net pull zone) or a
  local path under `public/audio/` — either works, the player doesn't
  care. A real Bunny URL is the point of self-hosting, so that's the
  expected end state.
- `duration` is just what's shown in the tracklist *before* the file
  loads — the player always uses the real decoded length once it starts
  playing, so an approximate number here is fine, but exact is nicer.
- `downloads` is a plain list — add as many or as few as you want, and
  the `label` is whatever text you want on the button (it doesn't have to
  say "FLAC"/"MP3"; say what the file actually is).
- Once every track for a release points at real files, delete that
  release's folder under `public/audio/placeholder/`.

## Replacing or adding a video

Video files in `src/content/videos/` have a `source` field with three
possible shapes — pick one:

```yaml
# A file you host yourself (Bunny.net or public/video/):
source:
  type: self-hosted
  src: https://your-pull-zone.b-cdn.net/videos/live-session.mp4

# A YouTube video (the ID is the part after ?v= in the URL):
source:
  type: youtube
  id: dQw4w9WgXcQ

# A Vimeo video (the ID is the number in the URL):
source:
  type: vimeo
  id: 123456789
```

Also set `thumbnail` (a `.jpg`/`.png`/`.svg` under `public/video/` or a
full URL), `kind` (`visualizer`, `diy`, or `live`), `year`, `runtime` (in
seconds), and `description` (`pt` + `en`). To link a video to the release
it belongs to, add its filename (without `.md`) to that release's
`relatedVideos` list — the release page picks up the reverse link
automatically, you don't need to edit anything on the video's side.

To add a **new** video rather than replace one: copy an existing file in
`src/content/videos/`, rename it (the filename becomes the URL slug, e.g.
`my-video.md` → `/videos/my-video`), and fill in its frontmatter.

Once you have real `diy`/`live` videos, the two placeholder visualizers in
`src/content/videos/` and their files in `public/video/placeholder/` can
be deleted (or kept — they're harmless, just clearly generated).

## Publishing a fan comment

The `/comments` page is a moderated static guestbook, not a live comment
system — there's no submission backend. When a fan emails a comment in
(via the mailto link on the page), publishing it means adding a file
yourself to `src/content/comments/`:

```yaml
# src/content/comments/2026-03-01-maria.md
---
name: "Maria"
date: 2026-03-01
message: "Amei o rearranjo de Rotina! A versão nova tem outra atmosfera."
---
```

The filename can be anything (it's never shown or linked to) — a
date-plus-name pattern like the example just keeps the folder sorted and
readable. To reply publicly, add a `reply`:

```yaml
---
name: "Maria"
date: 2026-03-01
message: "Amei o rearranjo de Rotina! A versão nova tem outra atmosfera."
reply:
  date: 2026-03-02
  message: "Obrigado! Foi o que eu mais queria explorar nessa versão."
---
```

`message` and `reply.message` are single strings, not `pt`/`en` pairs —
write them in whichever language the fan (or you) actually used; they
show up as-is on both language versions of the page. Set `draft: true` if
you want to stage a comment in the repo without publishing it yet.

## Adding a new release or journal entry

Copy the closest existing file in `src/content/releases/` or
`src/content/journal/`, rename it, and edit the frontmatter — every field
is documented with an example in the README's **Content model** section.
A release's filename becomes its URL slug and its position in
`relatedReleases`/`relatedVideos` elsewhere, so pick it once and avoid
renaming later (it'd break any links pointing at it).

## Adding or editing a lyric

Lyric sheets live in `src/content/lyrics/<release-slug>/` — one Markdown
file per track, prefixed with its two-digit track number (e.g.
`let-there-be-brog/01-anne.md`). The frontmatter only needs the release
slug and 1-based track position:

```md
---
release: let-there-be-brog
track: 1
---

## Anne
### Letra
#### Verso
...lyric lines, blank line between stanzas...

---
### Ficha Técnica
#### Criação:
Ayrton Farias: Composição e arranjo
#### Instrumentos:
Ayrton Farias: Vozes, Guitarra
```

- The `####` heading under `### Letra` is the section label shown above
  the stanza (`Verso`, `Refrão`, `Ponte`, `Pré-verso`, `Coda`, …) — the
  page translates common labels on the English route automatically.
- For an instrumental track, keep just `#### Instrumental` under
  `### Letra` (no lines) — the page shows an instrumental notice instead
  of lyrics.
- Anything after the `---` goes into the **Ficha Técnica** block; each
  `####` heading there is a credit group, and `Name: Role` lines are
  styled as name + role.
- Lyric text is never translated — both language routes show the same
  words, only the surrounding chrome changes.
- A release only shows up in the `/letras` gallery if at least one lyric
  file points at its slug; track titles and audio/artwork always come
  from the release's own frontmatter, so there's no need to duplicate
  them here.

## Adding or replacing a photo

The gallery on `/fotos` (and `/en/fotos`) is not a content collection — the
catalogue is the `photos` array in `src/lib/photos.ts`. Each photo needs
two WebP files in `public/photos/`:

- `<slug>-800.webp` — shown in the masonry grid (about 800 px on the long edge)
- `<slug>-1600.webp` — shown in the lightbox (about 1600 px on the long edge)

Pick a lowercase, hyphenated `slug` once (it is also the filename stem).
Convert the original with any tool that can export WebP, applying the EXIF
orientation first — e.g. with `sharp`:

```js
import sharp from 'sharp';
await sharp('original.jpg').rotate().resize({ width: 1600, withoutEnlargement: true })
  .webp({ quality: 82 }).toFile('public/photos/my-photo-1600.webp');
await sharp('original.jpg').rotate().resize({ width: 800, withoutEnlargement: true })
  .webp({ quality: 80 }).toFile('public/photos/my-photo-800.webp');
```

Then add an entry to `photos` in `src/lib/photos.ts`:

```ts
{
  slug: 'my-photo',
  width: 1600,        // pixel width of the -1600 file (after rotation)
  height: 1067,       // pixel height of the -1600 file (after rotation)
  group: 'estudio',   // 'estudio' (filter chip: Estúdio / Studio) or 'palco' (Palco / Live)
  year: 2024,         // optional — omit the key if unknown
  caption: { pt: 'Ensaio', en: 'Rehearsal' },
  alt: {
    pt: 'Descrição do que aparece na foto.',
    en: 'Description of what is in the photo.',
  },
},
```

The order of the array is the order the photos appear (in a CSS-columns
masonry). `alt` is read by screen readers, so describe what is actually in
the photo rather than repeating the caption. The homepage hero collage and
Fotos strip in `src/components/HomePage.astro` reference photos by slug
(`getPhoto('sessao-estudio')`, `stripPhotos`, `heroMain`/`heroWide`/
`heroSmall` near the top of the frontmatter) — keep those slugs around, or
point them at new photos if you remove one.

## Rewriting the About page

`src/pages/about.astro` (Portuguese) and `src/pages/en/about.astro`
(English). The five sections (Project, Music, DIY Production, AI
Experiments, Current Work) are the `sections` array near the top of each
file's frontmatter block — edit the `heading`/`body` text directly there.
The two files are independent (About is one of the few pages *not* pulled
into a shared component), so **remember to update both languages**.

## Rewriting the homepage

Homepage copy lives in `src/components/HomePage.astro` (shared by both
`src/pages/index.astro` and `src/pages/en/index.astro` — edit this one
file and both languages update):

- **Hero tagline / CTA / AI note** — these are `t('home.lead')`,
  `t('home.cta')`, `t('home.aiNote')` etc.; the actual text lives in
  `src/lib/i18n.ts` under the matching keys (`'home.lead'`, `'home.cta'`,
  ...) — one for `pt`, one for `en`.
- **About teaser paragraph** — the `aboutTeaser` variable near the top of
  `HomePage.astro`'s frontmatter, already split `pt`/`en`.
- **Hero collage photos and section strip** — `heroMain`, `heroWide`,
  `heroSmall` and `stripPhotos` near the bottom of that frontmatter; they
  take slugs from `src/lib/photos.ts` (see **Adding or replacing a photo**).

Most short, repeated UI strings (nav labels, button text, empty-state
messages) live the same way in `src/lib/i18n.ts` — search for the English
text you want to change, and edit the `pt`/`en` pair together.

## After you're done

- Run `npm run build` — it'll fail loudly (with a file/line number) if
  any frontmatter is malformed, so it doubles as a check that you didn't
  typo a YAML field.
- Run `npm run dev` and click through the changed pages before shipping.
- See the README's **Before this goes live** section for the remaining
  non-content items (production domain, etc.).
