export function initCheckboxes() {
  const boxes = document.querySelectorAll('.cb-hobby');
  const output = document.getElementById('checkbox-output');
  if (!boxes.length || !output) return;

  const update = () => {
    const selected = Array.from(boxes)
      .filter(b => b.checked)
      .map(b => b.value);
    output.textContent = selected.length
      ? `Selected hobbies: ${selected.join(', ')}`
      : 'No hobbies selected.';
  };

  boxes.forEach(b => b.addEventListener('change', update));
}
