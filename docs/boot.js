
// Keep the published page in step with the files on GitHub Pages.
(async () => {
  const release = Date.now().toString(36);
  const load = file => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '../' + file + '?v=' + release;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });
  try {
    await load('config.js');
    await load('app.js');
  } catch {
    document.getElementById('page').textContent = 'Studylog could not load. Check your connection and reload the page.';
  }
})();
