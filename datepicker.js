export function initDatepicker() {
  const input = document.getElementById('date-input');
  const output = document.getElementById('date-output');
  if (!input || !output) return;

  input.addEventListener('change', () => {
    output.textContent = input.value ? `Selected date: ${input.value}` : '';
  });
}
