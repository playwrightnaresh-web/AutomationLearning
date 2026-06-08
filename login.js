export function initLogin() {
  const form = document.getElementById('login-form');
  const user = document.getElementById('login-username');
  const pass = document.getElementById('login-password');
  const output = document.getElementById('login-output');
  if (!form || !user || !pass || !output) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (user.value === 'admin' && pass.value === 'admin') {
      output.textContent = 'Login successful.';
      output.style.color = 'green';
    } else {
      output.textContent = 'Invalid credentials.';
      output.style.color = 'red';
    }
  });
}
