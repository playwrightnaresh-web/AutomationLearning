export function initAlerts() {
  const btnAlert = document.getElementById('btn-alert');
  const btnConfirm = document.getElementById('btn-confirm');
  const btnPrompt = document.getElementById('btn-prompt');
  const output = document.getElementById('alert-output');

  if (!btnAlert || !btnConfirm || !btnPrompt || !output) return;

  btnAlert.addEventListener('click', () => {
    alert('This is a simple alert.');
    output.textContent = 'Simple alert was shown.';
  });

  btnConfirm.addEventListener('click', () => {
    const result = confirm('Do you confirm this action?');
    output.textContent = `Confirm result: ${result}`;
  });

  btnPrompt.addEventListener('click', () => {
    const value = prompt('Enter a value:');
    output.textContent = `Prompt value: ${value === null ? 'Cancelled' : value}`;
  });
}
