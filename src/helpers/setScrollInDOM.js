export const setScrollInDOM = function () {
  const debounce = (fn) => {
    let frame;
    return (...params) => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      frame = requestAnimationFrame(() => {
        fn(...params);
      });
    };
  };

  const storeScroll = () => {
    document.documentElement.dataset.showresults = window.scrollY > 700;
  };

  document.addEventListener('scroll', debounce(storeScroll), { passive: true });

  storeScroll();
};
