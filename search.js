export function initPracticeSearch() {
  const input = document.getElementById('practice-search');
  const list = document.getElementById('search-list');
  if (!input || !list) return;

  const items = Array.from(list.querySelectorAll('li'));

  input.addEventListener('input', () => {
    const term = input.value.toLowerCase();
    items.forEach(li => {
      li.style.display = li.textContent.toLowerCase().includes(term) ? '' : 'none';
    });
  });

  // Top nav search (visual only)
  const navSearch = document.getElementById('searchBar');
  if (navSearch) {
    navSearch.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        alert('Top search is visual only for this clone.');
      }
    });
  }
}
