// Client-side controller for the simplified one-song player on lyric pages.
// Mirrors the transport/waveform wiring in releasePlayer.client.ts, minus
// the queue controls (prev/next, shuffle, repeat, tracklist).

import { AudioEngine } from '../../lib/player/engine';
import { WaveformView } from '../../lib/player/waveform';
import { bindMediaSession } from '../../lib/player/mediaSession';

interface LyricTrackData {
  title: string;
  src: string;
  duration?: number;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${m}:${s}`;
}

function setupPlayer(root: HTMLElement) {
  let parsed: LyricTrackData | null = null;
  try {
    parsed = JSON.parse(root.dataset.track || 'null');
  } catch {
    parsed = null;
  }
  if (!parsed) return;
  const track: LyricTrackData = parsed;

  const releaseTitle = root.dataset.releaseTitle || '';
  const coverSrc = root.dataset.cover || '';

  const engine = new AudioEngine();
  engine.setQueue([track]);

  const canvas = root.querySelector<HTMLCanvasElement>('[data-waveform-canvas]');
  const waveformWrap = root.querySelector<HTMLElement>('[data-waveform]');
  const playPauseBtn = root.querySelector<HTMLButtonElement>('[data-playpause]');
  const nowTime = root.querySelector<HTMLElement>('[data-now-time]');
  const waveform = canvas ? new WaveformView(canvas) : null;

  engine.on('waveform', (e) => {
    const { index, buffer } = (e as CustomEvent).detail;
    if (index === 0) waveform?.setBuffer(buffer);
  });

  engine.on('error', (e) => console.error('[lyric-player] track failed to load', (e as CustomEvent).detail));

  engine.on('play', () => {
    playPauseBtn?.setAttribute('data-playing', 'true');
    playPauseBtn?.setAttribute('aria-label', playPauseBtn.dataset.labelPause || 'Pause');
  });

  engine.on('pause', () => {
    playPauseBtn?.setAttribute('data-playing', 'false');
    playPauseBtn?.setAttribute('aria-label', playPauseBtn.dataset.labelPlay || 'Play');
  });

  engine.on('loading', (e) => {
    const { loading } = (e as CustomEvent).detail;
    playPauseBtn?.setAttribute('data-loading', String(loading));
  });

  engine.on('timeupdate', (e) => {
    const { currentTime, duration } = (e as CustomEvent).detail;
    if (nowTime) nowTime.textContent = `${formatTime(currentTime)} / ${formatTime(duration)}`;
    const fraction = duration > 0 ? currentTime / duration : 0;
    waveform?.setProgress(fraction);
    if (waveformWrap) {
      waveformWrap.setAttribute('aria-valuemax', String(Math.round(duration)));
      waveformWrap.setAttribute('aria-valuenow', String(Math.round(currentTime)));
    }
  });

  engine.on('ended', () => {
    playPauseBtn?.setAttribute('data-playing', 'false');
    playPauseBtn?.setAttribute('aria-label', playPauseBtn.dataset.labelPlay || 'Play');
  });

  playPauseBtn?.addEventListener('click', () => {
    if (engine.getState().currentIndex == null) engine.play(0, 0);
    else engine.toggle();
  });

  waveformWrap?.addEventListener('click', (e) => {
    if (!waveform) return;
    const fraction = waveform.fractionAtClientX((e as MouseEvent).clientX);
    if (engine.getState().currentIndex == null) engine.play(0, 0);
    const duration = engine.getDuration();
    if (duration > 0) engine.seek(fraction * duration);
  });

  waveformWrap?.addEventListener('keydown', (e) => {
    const key = (e as KeyboardEvent).key;
    if (key === 'ArrowRight') {
      e.preventDefault();
      engine.seekBy(5);
    } else if (key === 'ArrowLeft') {
      e.preventDefault();
      engine.seekBy(-5);
    } else if (key === 'Home') {
      e.preventDefault();
      engine.seek(0);
    } else if (key === 'End') {
      e.preventDefault();
      engine.seek(engine.getDuration());
    } else if (key === ' ' || key === 'Enter') {
      e.preventDefault();
      playPauseBtn?.click();
    }
  });

  bindMediaSession(engine, (index) => {
    if (index !== 0) return null;
    return { title: track.title, releaseTitle, artworkSrc: coverSrc };
  });
}

export function initLyricPlayers() {
  document.querySelectorAll<HTMLElement>('[data-lyric-player]').forEach(setupPlayer);
}
