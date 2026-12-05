(() => {
  const root = document.querySelector('#area-finder');
  if (!root) return;
  const form = root.querySelector('form');
  const input = root.querySelector('input');
  const results = root.querySelector('#area-results');
  const status = root.querySelector('[role="status"]');
  const clear = root.querySelector('[type="reset"]');
  const normalise = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const entries = [...root.querySelectorAll('.place-region a, .place-az a')].map(a => ({
    name: (a.querySelector('b') || a).textContent.trim(),
    detail: a.closest('.place-region') ? 'County · ' + a.closest('.place-region').querySelector('h3').textContent : a.nextElementSibling?.textContent || 'Town or city',
    href: a.getAttribute('href')
  }));
  const render = () => {
    const query = normalise(input.value);
    clear.hidden = !query;
    results.replaceChildren();
    if (!query) { status.textContent = 'Search our local school directory.'; return; }
    const matches = entries.filter(e => query.split(' ').every(word => normalise(e.name + ' ' + e.detail).includes(word)))
      .sort((a,b) => Number(normalise(b.name).startsWith(query)) - Number(normalise(a.name).startsWith(query)) || a.name.localeCompare(b.name));
    status.textContent = matches.length ? `${matches.length} matching areas${matches.length > 8 ? '. Showing the first 8; keep typing to narrow your search.' : '.'}` : 'No matching area yet. Try a nearby town or browse by region below.';
    for (const entry of matches.slice(0,8)) {
      const li = document.createElement('li'), a = document.createElement('a'), name = document.createElement('strong'), detail = document.createElement('span'), arrow = document.createElement('span');
      a.href = entry.href; name.textContent = entry.name; detail.textContent = entry.detail;
      arrow.innerHTML = '<svg class="mml-design-icon" data-mml-icon="external" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="/school-resources/public-icons.svg?v=58d17e2bfb9b#external"></use></svg>';
      arrow.setAttribute('aria-hidden','true');
      a.append(name,detail,arrow); li.append(a); results.append(li);
    }
  };
  form.hidden = false;
  input.addEventListener('input',render);
  form.addEventListener('reset',() => { input.value=''; render(); input.focus(); });
  form.addEventListener('submit',event => { event.preventDefault(); const first=results.querySelector('a'); if(first) first.focus(); });
})();
