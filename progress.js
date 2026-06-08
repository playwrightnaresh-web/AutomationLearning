export function initProgress() {
  const btn = document.getElementById('btn-start-progress');
  const fill = document.getElementById('progress-fill');
  if (!btn || !fill) return;

  btn.addEventListener('click', () => {
    let progress = 0;
    fill.style.width = '0%';
    const interval = setInterval(() => {
      progress += 5;
      fill.style.width = progress + '%';
      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 150);
  });
}
