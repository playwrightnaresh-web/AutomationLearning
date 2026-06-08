export function initHover() {
  const box = document.getElementById('hover-box');
  const menu = document.getElementById('hover-menu');
  if (!box || !menu) return;

  box.addEventListener('mouseenter', () => {
    menu.style.display = 'block';
  });

  box.addEventListener('mouseleave', () => {
    menu.style.display = 'none';
  });
}
