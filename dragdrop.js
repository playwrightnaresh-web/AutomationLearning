export function initDragDrop() {
  const items = document.querySelectorAll('.drag-item');
  const dropZone = document.getElementById('drop-zone');
  const output = document.getElementById('dragdrop-output');
  if (!items.length || !dropZone || !output) return;

  let dragged = null;

  items.forEach(item => {
    item.addEventListener('dragstart', () => {
      dragged = item;
      item.classList.add('dragging');
    });
    item.addEventListener('dragend', () => {
      dragged = null;
      item.classList.remove('dragging');
    });
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    if (dragged) {
      dropZone.appendChild(dragged);
      output.textContent = `Dropped: ${dragged.textContent.trim()}`;
    }
  });
}
