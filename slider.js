export function initSlider() {
  const slider = document.getElementById('demo-slider');
  const valueSpan = document.getElementById('slider-value');
  if (!slider || !valueSpan) return;

  const update = () => {
    valueSpan.textContent = slider.value;
  };

  slider.addEventListener('input', update);
  update();
}
