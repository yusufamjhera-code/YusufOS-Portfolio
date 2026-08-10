export function scrollToSection(id: string, offset = 0) {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement, opts?: Record<string, unknown>) => void } }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.2, offset });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}
