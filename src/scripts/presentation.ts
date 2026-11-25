const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const candidates = document.querySelectorAll<HTMLElement>(
  "main .card, main .capability-panel, main .detail-sections > section, main .case-study-header, main .chapter-heading, main .academic-projects article, main .curriculum-grid > div",
);
// Content always stays visible. Motion decorates arrival; it never gates access.
if (!motion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("presentation-arrived");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );
  for (const element of candidates) observer.observe(element);
  motion.addEventListener("change", (event) => {
    if (event.matches) observer.disconnect();
  });
}
const progress = document.querySelector<HTMLElement>(".reading-progress-fill");
if (progress) {
  let scheduled = false;
  const update = () => {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    const amount =
      range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
    progress.style.transform = `scaleX(${amount})`;
    scheduled = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", update, { passive: true });
  update();
}
