import '@testing-library/jest-dom';

// jsdom has no layout, canvas or observers. Tests run as a visitor who asked
// for reduced motion, which is also the version of the page without pinning.
window.matchMedia = (query) => ({
  matches: query.startsWith('not all') || query.includes('reduce)'),
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
});
window.scrollTo = () => {};
HTMLCanvasElement.prototype.getContext = () => null;
class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver = Observer;
window.IntersectionObserver = Observer;
