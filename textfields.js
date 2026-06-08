export function initTextFields() {
  const first = document.getElementById('tf-first-name');
  const last = document.getElementById('tf-last-name');
  const email = document.getElementById('tf-email');

  // No complex behavior here yet — fields are for typing/validation in tests.
  if (!first || !last || !email) return;
}
