document.addEventListener('DOMContentLoaded', function() {
  const includes = document.querySelectorAll('[data-include]');
  if (!includes || includes.length === 0) {
    document.dispatchEvent(new Event('includesLoaded'));
    return;
  }

  const promises = Array.from(includes).map(el => {
    const path = el.getAttribute('data-include');
    if (!path) return Promise.resolve();
    return fetch(path)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load ' + path);
        return res.text();
      })
      .then(html => { el.innerHTML = html; })
      .catch(err => {
        console.error(err);
      });
  });

  Promise.all(promises).then(() => {
    document.dispatchEvent(new Event('includesLoaded'));
  });
});
