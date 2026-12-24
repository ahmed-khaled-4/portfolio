import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
export const canAnimate = () => window.matchMedia(MOTION_OK).matches;

let lenis = null;
let openSlide = null;
let travelling = false;

// The slideshow registers how to bring one of its slides into view, because a
// slide's position on the page isn't where a normal anchor link would look.
export const registerSlides = (fn) => {
  openSlide = fn;
};

export const scrollTo = (target, options = {}) => {
  if (!lenis) return;
  travelling = true;
  lenis.scrollTo(target, {
    duration: 1.2,
    ...options,
    onComplete: () => {
      travelling = false;
    },
  });
};

// True while the page is on its way somewhere it was told to go.
export const isTravelling = () => travelling;

export const scrollBy = (delta) => {
  travelling = false;
  if (lenis) lenis.scrollTo(lenis.targetScroll + delta, { lerp: 0.12 });
};

const goTo = (id) => {
  const target = document.getElementById(id);
  if (!target) return false;
  if (!openSlide?.(id)) scrollTo(target);
  target.focus?.({ preventScroll: true });
  return true;
};

const onAnchorClick = (event) => {
  const link = event.target.closest?.('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
  const id = link.getAttribute('href').slice(1);
  if (!goTo(id)) return;
  event.preventDefault();
  window.history.pushState(null, '', `#${id}`);
};

export const startScroll = () => {
  lenis = new Lenis({ autoRaf: false, lerp: 0.09 });
  const raf = (time) => lenis?.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  // Touching the wheel or the screen takes over from any journey in progress.
  lenis.on('virtual-scroll', () => {
    travelling = false;
  });
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('click', onAnchorClick);
  document.fonts?.ready.then(() => {
    ScrollTrigger.refresh();
    // The sections didn't exist yet when the browser looked for the #hash.
    if (window.location.hash) goTo(window.location.hash.slice(1));
  });

  return () => {
    document.removeEventListener('click', onAnchorClick);
    gsap.ticker.remove(raf);
    lenis.destroy();
    lenis = null;
  };
};

export { gsap, ScrollTrigger };
