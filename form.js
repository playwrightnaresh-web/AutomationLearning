export function initForm() {
  const form = document.getElementById('practice-form');
  const output = document.getElementById('form-output');
  if (!form || !output) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const firstName = data.get('firstName');
    const lastName = data.get('lastName');
    const email = data.get('email');
    const gender = data.get('formGender');
    const skills = data.get('skills');

    output.textContent =
      `Submitted: ${firstName} ${lastName}, Email: ${email}, Gender: ${gender}, Skill: ${skills}`;
  });
}
