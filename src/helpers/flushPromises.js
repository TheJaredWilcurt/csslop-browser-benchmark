let scheduler = setTimeout;

if (typeof(setImmediate) === 'function') {
  scheduler = setImmediate;
}

export const flushPromises = function () {
  return new Promise(function (resolve) {
    scheduler(resolve);
  });
};
