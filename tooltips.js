export function initTooltips() {
  const targets = document.querySelectorAll('.tooltip-target');
  const tooltip = document.getElementById('tooltip-box');
  if (!targets.length || !tooltip) return;

  targets.forEach(t => {
    t.addEventListener('mouseenter', (e) => {
      const text = t.getAttribute('data-tooltip');
      tooltip.textContent = text;
      tooltip.style.display = 'block';
      const rect = t.getBoundingClientRect();
      tooltip.style.top = rect.bottom + window.scrollY + 6 + 'px';
      tooltip.style.left = rect.left + window.scrollX + 'px';
    });

    t.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });
  });
}
