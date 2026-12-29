# Lyrics archive content

These Markdown files are the source material for the site's **Letras / Lyrics**
section. Each file is associated with a release and a track position.

Frontmatter:
- `release`: release collection ID in `src/content/releases/`
- `trackIndex`: zero-based index into that release's `tracks` array
- `title`: canonical track title from the release tracklist
- `instrumental`: `true` only when the source explicitly marks the track as instrumental

The body retains the uploaded Markdown. It is rendered on the track page without
automatic translation or rewriting. File numbering follows the release tracklist.
