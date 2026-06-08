export function initDropdowns() {
  const dd = document.getElementById('dd-country');
  const output = document.getElementById('dropdown-output');
  if (!dd || !output) return;

  dd.addEventListener('change', () => {
    output.textContent = dd.value ? `Selected country: ${dd.value}` : '';
  });
}
