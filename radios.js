export function initRadios() {
  const radios = document.querySelectorAll('input[name="gender"]');
  const output = document.getElementById('radio-output');
  if (!radios.length || !output) return;

  radios.forEach(r => {
    r.addEventListener('change', () => {
      const checked = document.querySelector('input[name="gender"]:checked');
      output.textContent = checked ? `Selected: ${checked.value}` : '';
    });
  });
}
