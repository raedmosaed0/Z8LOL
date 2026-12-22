document.addEventListener(
  'keydown',
  function (e) {
    if ((e.ctrlKey || e.metaKey) && e.code === 'KeyU') e.preventDefault();
  },
  true,
);
