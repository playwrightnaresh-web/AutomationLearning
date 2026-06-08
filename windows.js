export function initWindows() {
  const btnTab = document.getElementById('btn-new-tab');
  const btnWindow = document.getElementById('btn-new-window');
  if (!btnTab || !btnWindow) return;

  btnTab.addEventListener('click', () => {
    window.open('https://example.com', '_blank');
  });

  btnWindow.addEventListener('click', () => {
    window.open('https://example.com', '_blank', 'width=600,height=400');
  });
}
