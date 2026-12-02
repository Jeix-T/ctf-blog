// --- filtro estilo grep ---
const filter = document.getElementById('filter');
if (filter) {
  const cards = [...document.querySelectorAll('#cards .card')];
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');
  const run = () => {
    const q = filter.value.trim().toLowerCase();
    let n = 0;
    cards.forEach(c => {
      const hit = !q || c.dataset.search.includes(q);
      c.hidden = !hit;
      if (hit) n++;
    });
    count.textContent = `${n}/${cards.length}`;
    empty.hidden = n !== 0;
  };
  filter.addEventListener('input', run);
  run();
}

// --- botón copy en bloques de código ---
document.querySelectorAll('div.highlighter-rouge').forEach(block => {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.type = 'button';
  btn.textContent = 'copy';
  btn.addEventListener('click', async () => {
    const code = block.querySelector('pre')?.innerText ?? '';
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = 'copied ✓';
    } catch {
      btn.textContent = 'error';
    }
    setTimeout(() => (btn.textContent = 'copy'), 1500);
  });
  block.appendChild(btn);
});

// --- click para revelar flags ---
document.querySelectorAll('.flag').forEach(el => {
  el.setAttribute('title', 'click para revelar');
  el.addEventListener('click', () => el.classList.toggle('revealed'));
});
