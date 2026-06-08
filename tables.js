export function initTables() {
  const table = document.getElementById('demo-table');
  const filterInput = document.getElementById('table-filter');
  if (!table || !filterInput) return;

  const tbody = table.querySelector('tbody');
  const rows = Array.from(tbody.querySelectorAll('tr'));

  // Filter
  filterInput.addEventListener('input', () => {
    const term = filterInput.value.toLowerCase();
    rows.forEach(row => {
      const name = row.children[0].textContent.toLowerCase();
      row.style.display = name.includes(term) ? '' : 'none';
    });
  });

  // Sort
  const headers = table.querySelectorAll('th');
  headers.forEach((th, index) => {
    th.addEventListener('click', () => {
      const sorted = [...rows].sort((a, b) => {
        const av = a.children[index].textContent;
        const bv = b.children[index].textContent;
        if (!isNaN(av) && !isNaN(bv)) {
          return Number(av) - Number(bv);
        }
        return av.localeCompare(bv);
      });
      tbody.innerHTML = '';
      sorted.forEach(r => tbody.appendChild(r));
    });
  });
}
