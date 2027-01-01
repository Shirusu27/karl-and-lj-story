/** Scrolls to an element through Lenis when it is running, otherwise natively. */
export function scrollToElement(target: Element | null, offset = 0, duration = 1.1) {
  if (!target) return;

  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target as HTMLElement, { offset, duration });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
}
