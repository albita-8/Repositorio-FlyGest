// Filtro de guías por tema
const chips = document.querySelectorAll('.chip');
const guides = document.querySelectorAll('.guide');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.toggle('is-active', c === chip));
  const f = chip.dataset.filter;
  guides.forEach(g => { g.hidden = f !== 'todos' && g.dataset.topic !== f; });
}));
