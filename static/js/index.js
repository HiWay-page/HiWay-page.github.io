// Do not load media below the fold. Play only visible demos and pause on tab hide.
(() => {
  const videos = [...document.querySelectorAll('.lazy-video')];
  const visible = new Set();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = video => {
    if (video.dataset.loaded) return;
    video.querySelectorAll('source[data-src]').forEach(source => { source.src = source.dataset.src; });
    video.dataset.loaded = 'true';
    video.load();
  };
  const play = video => {
    if (!document.hidden && !reducedMotion && !video.dataset.manualPause) {
      video.play().catch(() => {});
    }
  };
  videos.forEach(video => {
    video.addEventListener('pointerdown', () => { video.dataset.manualPause = 'true'; });
    video.addEventListener('keydown', () => { video.dataset.manualPause = 'true'; });
    // Native controls must remain usable if observers have not run yet.
    video.addEventListener('play', () => load(video), { once: true });
  });
  if (!('IntersectionObserver' in window)) {
    videos.forEach(load); // User-controlled playback only on older browsers.
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target: video, isIntersecting }) => {
      if (isIntersecting) { visible.add(video); load(video); play(video); }
      else { visible.delete(video); video.pause(); }
    });
  }, { threshold: 0.2 });
  videos.forEach(video => observer.observe(video));
  document.addEventListener('visibilitychange', () => {
    videos.forEach(video => { if (document.hidden || !visible.has(video)) video.pause(); });
    if (!document.hidden) visible.forEach(play);
  });
})();
