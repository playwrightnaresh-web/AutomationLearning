export function initButtons() {
  const btnSimple = document.getElementById('btn-simple');
  const btnDouble = document.getElementById('btn-double');
  const btnRight = document.getElementById('btn-right');
  const output = document.getElementById('btn-output');

  if (!btnSimple || !btnDouble || !btnRight || !output) return;

  btnSimple.addEventListener('click', () => {
    output.textContent = 'Simple button clicked.';
  });

  btnDouble.addEventListener('dblclick', () => {
    output.textContent = 'Button double-clicked.';
  });

  btnRight.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    output.textContent = 'Right-click detected.';
  });
}
