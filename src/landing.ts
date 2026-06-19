/**
 * Comportamento da landing Machine-Pro (porte do antigo js/main.js).
 *  1. Reveal on scroll (IntersectionObserver).
 *  2. Tracking de clique no WhatsApp -> window.dataLayer.
 *  3. Galeria de vídeos: clique pra tocar, um por vez.
 *  4. Flutuação dos cards do catálogo só enquanto visíveis (perf no mobile).
 *
 * Devolve uma função de limpeza (remove observers/listeners) para o useEffect.
 */
export function initLanding(): () => void {
  const cleanups: Array<() => void> = [];

  const prefersReduce =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Reveal on scroll ---------------------------------------------------- */
  const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('.rv'));

  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('in'));
  } else {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealTargets.forEach((el) => revealObserver.observe(el));
    cleanups.push(() => revealObserver.disconnect());
  }

  /* 2. Tracking de clique no WhatsApp -------------------------------------- */
  type DataLayerWindow = Window & { dataLayer?: Array<Record<string, unknown>> };
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];

  const waLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"]'));
  waLinks.forEach((link) => {
    const handler = () => {
      w.dataLayer!.push({
        event: 'whatsapp_click',
        cta_id: link.getAttribute('data-cta') || 'generic',
        cta_text: (link.textContent || '').trim().slice(0, 60),
      });
    };
    link.addEventListener('click', handler);
    cleanups.push(() => link.removeEventListener('click', handler));
  });

  /* 3. Galeria de vídeos: clique pra tocar, um por vez --------------------- */
  const videoCards = Array.from(document.querySelectorAll<HTMLButtonElement>('.vcard'));
  videoCards.forEach((card) => {
    const video = card.querySelector<HTMLVideoElement>('.vcard-video');
    if (!video) return;

    const onCardClick = () => {
      if (video.paused) {
        videoCards.forEach((other) => {
          const ov = other.querySelector<HTMLVideoElement>('.vcard-video');
          if (ov && ov !== video) ov.pause();
        });
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        video.pause();
      }
    };
    const onPlay = () => card.classList.add('playing');
    const onPause = () => card.classList.remove('playing');

    card.addEventListener('click', onCardClick);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    cleanups.push(() => {
      card.removeEventListener('click', onCardClick);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    });
  });

  /* 4. Flutuação dos cards do catálogo (só visíveis) ----------------------- */
  const catCards = Array.from(document.querySelectorAll<HTMLElement>('.cat-card'));
  if (catCards.length && !prefersReduce && 'IntersectionObserver' in window) {
    const floatObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('cf-on', entry.isIntersecting);
      });
    }, { rootMargin: '100px 0px' });

    catCards.forEach((c) => floatObserver.observe(c));
    cleanups.push(() => floatObserver.disconnect());
  }

  return () => cleanups.forEach((fn) => fn());
}
