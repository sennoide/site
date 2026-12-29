// Client-side wiring for the Fotos gallery: category filter chips and a
// native <dialog> lightbox with keyboard navigation (←/→/Home/End/Esc),
// neighbour preloading, and a small touch swipe. No framework — same
// vanilla approach as the audio players.

export function initPhotoGallery() {
  const root = document.querySelector<HTMLElement>('[data-photo-gallery]');
  if (!root) return;

  const dialog = root.querySelector<HTMLDialogElement>('[data-photo-lightbox]');
  const cards = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-photo-open]'));
  const filterButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-photo-filter]'));
  if (!dialog || cards.length === 0) return;

  const fullImg = dialog.querySelector<HTMLImageElement>('[data-photo-full]');
  const captionEl = dialog.querySelector<HTMLElement>('[data-photo-caption]');
  const counterEl = dialog.querySelector<HTMLElement>('[data-photo-counter]');
  const stage = dialog.querySelector<HTMLElement>('[data-photo-stage]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-photo-close]');
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-photo-prev]');
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-photo-next]');
  if (!fullImg || !captionEl || !counterEl || !stage) return;

  let current = -1;
  let lastFocus: HTMLElement | null = null;

  const itemOf = (card: HTMLElement) => card.closest<HTMLElement>('[data-photo-group]');
  const visibleCards = () => cards.filter((card) => !itemOf(card)?.hidden);

  const preload = (card: HTMLButtonElement | undefined) => {
    const src = card?.dataset.full;
    if (!src) return;
    const img = new Image();
    img.src = src;
  };

  function render(index: number) {
    const list = visibleCards();
    if (list.length === 0) return;

    current = ((index % list.length) + list.length) % list.length;
    const card = list[current];
    const full = card.dataset.full ?? '';

    stage!.classList.add('is-loading');
    fullImg!.classList.remove('is-ready');
    const onLoad = () => {
      fullImg!.classList.add('is-ready');
      stage!.classList.remove('is-loading');
    };
    fullImg!.addEventListener('load', onLoad, { once: true });
    fullImg!.src = full;
    fullImg!.alt = card.dataset.alt ?? '';
    if (fullImg!.complete && fullImg!.naturalWidth > 0) onLoad();

    captionEl!.textContent = card.dataset.caption ?? '';
    counterEl!.textContent = `${String(current + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;

    preload(list[(current + 1) % list.length]);
    preload(list[(current - 1 + list.length) % list.length]);
  }

  function close() {
    if (dialog!.open) dialog!.close();
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const list = visibleCards();
      const index = list.indexOf(card);
      if (index === -1) return;
      lastFocus = card;
      render(index);
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add('lightbox-open');
    });
  });

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('lightbox-open');
    lastFocus?.focus();
  });

  // Clicking the empty area around the image closes the viewer.
  stage.addEventListener('click', (event) => {
    if (event.target === stage) close();
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => render(current - 1));
  nextBtn?.addEventListener('click', () => render(current + 1));

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      render(current - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      render(current + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      render(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      render(-1);
    }
  });

  // Touch swipe on the stage (horizontal drags only).
  let pointerStart: { x: number; y: number } | null = null;
  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch') return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });
  stage.addEventListener('pointerup', (event) => {
    if (!pointerStart || event.pointerType !== 'touch') return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      render(dx < 0 ? current + 1 : current - 1);
    }
  });
  stage.addEventListener('pointercancel', () => {
    pointerStart = null;
  });

  // Category filters — hide items outside the selected group.
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.photoFilter ?? 'all';
      filterButtons.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === button));
      });
      cards.forEach((card) => {
        const item = itemOf(card);
        if (!item) return;
        item.hidden = value !== 'all' && item.dataset.photoGroup !== value;
      });
      if (dialog.open) close();
    });
  });
}
