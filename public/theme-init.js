// Applies the persisted or brand colour scheme before first paint, so the
// page never flashes the wrong theme. Loaded as an external script because
// the production Content-Security-Policy is `script-src 'self'` (no inline).
(function () {
  var theme = null;
  try {
    var stored = JSON.parse(localStorage.getItem('stalwart-ui') || 'null');
    theme = stored && stored.state ? stored.state.theme : null;
    if (theme !== 'dark' && theme !== 'light') theme = localStorage.getItem('stalwart-brand-scheme');
  } catch {
    // Storage unavailable or holds invalid JSON: fall through to the default theme.
  }
  // Dark is the default when the user has not chosen a theme yet.
  if (theme !== 'dark' && theme !== 'light') theme = 'dark';
  document.documentElement.classList.toggle('dark', theme === 'dark');
})();
