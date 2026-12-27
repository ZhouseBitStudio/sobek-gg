/**
 * Universal lightweight GPU-composited image fade-in controller.
 *
 * Unlike mount-only CSS @keyframes (which finish before async images download
 * and never re-run when an <img> swaps its `src`), this listens to capture-phase
 * `load`/`error` events and observes new `<img>` nodes / `src` changes so EVERY
 * image across the site (portraits, skill icons, items, runes, spells, teams,
 * modals, drawer, Sobek AI, lore) fades in softly the moment it is ready.
 */

const FADE_LOADING = 'loading';
const FADE_LOADED = 'loaded';

function shouldSkipFade(img: HTMLImageElement): boolean {
  const rawSrc = img.getAttribute('src');
  if (!rawSrc || rawSrc.startsWith('data:')) return true;
  if (img.getAttribute('fetchpriority') === 'high') return true;
  return false;
}

export function initImageFade(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const lastSrc = new WeakMap<HTMLImageElement, string>();

  const triggerFade = (img: HTMLImageElement, src: string) => {
    img.dataset.fadeState = FADE_LOADING;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (lastSrc.get(img) === src) {
          img.dataset.fadeState = FADE_LOADED;
        }
      });
    });
  };

  const reveal = (img: HTMLImageElement, src: string) => {
    if (img.dataset.fadeState === FADE_LOADING) {
      requestAnimationFrame(() => {
        if (lastSrc.get(img) === src) {
          img.dataset.fadeState = FADE_LOADED;
        }
      });
      return;
    }
    if (lastSrc.get(img) !== src) {
      lastSrc.set(img, src);
      triggerFade(img, src);
    }
  };

  const prepare = (img: HTMLImageElement) => {
    if (shouldSkipFade(img)) {
      if (img.dataset.fadeState) delete img.dataset.fadeState;
      return;
    }
    const currentSrc = img.getAttribute('src') || '';
    if (lastSrc.get(img) === currentSrc) return;
    lastSrc.set(img, currentSrc);

    if (!img.complete) {
      img.dataset.fadeState = FADE_LOADING;
      return;
    }

    if (img.naturalWidth > 0) {
      // Cached or already-decoded image (e.g. skill/champion swap):
      // fade cleanly 0 -> natural opacity on the next paint without reflow.
      triggerFade(img, currentSrc);
    } else if (img.dataset.fadeState) {
      img.dataset.fadeState = FADE_LOADED;
    }
  };

  document.addEventListener(
    'load',
    (ev) => {
      const target = ev.target;
      if (target instanceof HTMLImageElement && !shouldSkipFade(target)) {
        const src = target.getAttribute('src') || '';
        const prev = lastSrc.get(target);
        lastSrc.set(target, src);
        if (target.dataset.fadeState === FADE_LOADING) {
          reveal(target, src);
        } else if (prev !== src) {
          triggerFade(target, src);
        }
      }
    },
    true
  );

  document.addEventListener(
    'error',
    (ev) => {
      const target = ev.target;
      if (target instanceof HTMLImageElement) {
        target.dataset.fadeState = FADE_LOADED;
      }
    },
    true
  );

  const scanNode = (node: Node) => {
    if (node instanceof HTMLImageElement) {
      prepare(node);
      return;
    }
    if (node instanceof Element && node.firstChild) {
      const imgs = node.querySelectorAll('img');
      for (let i = 0; i < imgs.length; i++) {
        prepare(imgs[i]);
      }
    }
  };

  const start = () => {
    document.querySelectorAll('img').forEach((img) => prepare(img));
    const observer = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'attributes') {
          if (m.target instanceof HTMLImageElement) prepare(m.target);
        } else if (m.addedNodes.length > 0) {
          for (let j = 0; j < m.addedNodes.length; j++) {
            scanNode(m.addedNodes[j]);
          }
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}
