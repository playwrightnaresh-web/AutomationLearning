let counter = 0;

export function initDynamic() {
  const addBtn = document.getElementById('btn-add-element');
  const removeBtn = document.getElementById('btn-remove-element');
  const container = document.getElementById('dynamic-container');
  if (!addBtn || !removeBtn || !container) return;

  addBtn.addEventListener('click', () => {
    counter++;
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.textContent = `Dynamic Element ${counter}`;
    container.appendChild(div);
  });

  removeBtn.addEventListener('click', () => {
    if (container.lastElementChild) {
      container.removeChild(container.lastElementChild);
      counter--;
    }
  });
}
