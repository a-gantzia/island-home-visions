// Small scroll effects: words that light up as the intro scrolls by, and figures that count up.
// Both are skipped when the visitor has asked for reduced motion.
export function startMotion(): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const paragraphs = Array.from(document.querySelectorAll<HTMLElement>("[data-words]"));
  paragraphs.forEach((p) => p.classList.add("motion-ok"));
  const update = () => {
    paragraphs.forEach((p) => {
      const rect = p.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.3)));
      const words = p.querySelectorAll(".reveal-w");
      const lit = Math.round(progress * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
    });
  };
  // Photos marked data-zoom ease from a slight zoom to full size as they scroll through view.
  const zooms = Array.from(document.querySelectorAll<HTMLElement>("[data-zoom]"));
  const zoom = () => {
    zooms.forEach((el) => {
      const rect = (el.parentElement ?? el).getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const seen = Math.min(1, Math.max(0, 1 - rect.bottom / (window.innerHeight + rect.height)));
      el.style.transform = `scale(${1.12 - seen * 0.12})`;
    });
  };
  const onScroll = () =>
    requestAnimationFrame(() => {
      update();
      zoom();
    });
  window.addEventListener("scroll", onScroll, { passive: true });
  update();
  zoom();

  const countUp = (el: HTMLElement) => {
    const raw = el.dataset["count"] ?? "";
    const match = raw.match(/[\d.,]+/);
    if (!match || match.index === undefined) return;
    const digits = match[0];
    const target = parseFloat(digits.replace(/[.,]/g, ""));
    const before = raw.slice(0, match.index);
    const after = raw.slice(match.index + digits.length);
    const sep = digits.includes(".") ? "." : digits.includes(",") ? "," : "";
    const format = (v: number) => {
      let s = String(Math.round(v));
      if (sep && s.length > 3) s = s.slice(0, -3) + sep + s.slice(-3);
      return before + s + after;
    };
    let start = 0;
    const step = (time: number) => {
      if (!start) start = time;
      const t = Math.min(1, (time - start) / 1400);
      el.textContent = format(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.6 },
  );
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => observer.observe(el));

  return () => {
    window.removeEventListener("scroll", onScroll);
    observer.disconnect();
  };
}
