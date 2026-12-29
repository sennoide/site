# Letras / Lyrics implementation

This project archive includes the new bilingual lyrics archive.

## What was added
- `Letras` in the Portuguese navigation and `Lyrics` in the English navigation.
- Release archive pages at `/letras` and `/en/lyrics`.
- Album tracklists and individual track pages, both localized.
- The 109 Markdown source documents from the latest `Ouvre(1).zip` (including its six revised Markdown documents), associated with their release and track index.
- Each song page reuses the existing audio engine but receives a one-track queue, so playback is limited to the song whose lyrics are open. The compact player sits below the release cover.
- Song pages use a two-column layout: release artwork and compact player on the left; the song title and larger, left-aligned lyrics in the main reading column. Track-note/archive headings were removed from the lyrics presentation.
- Language switching preserves the corresponding lyrics page URL.

## Source organization
Lyrics live under `src/content/lyrics/<release-id>/`. Each file has a small frontmatter block:
`release`, `trackIndex` (zero-based), `title`, and `instrumental`.
The Markdown body is preserved from the uploaded archive. Track order follows the release tracklists in `src/content/releases/`.

All 22 release folders in the lyrics archive were mapped to the corresponding website releases. The website's `Suno Remixes, Vol. 1` release has no matching folder in the supplied lyrics archive, so it is not shown in the lyrics index.

## Build
Run `npm ci` and then `npm run build` from the project root. A build could not be completed in the preparation environment because dependency installation timed out while contacting the npm registry; the source files and archive-to-release associations were checked separately.

## GitHub Pages deployment target

Configured for the `sennoide/site` repository at `https://sennoide.github.io/site/`, using Astro `site: https://sennoide.github.io/site` and `base: /site`.
