export function initUpload() {
  const input = document.getElementById('file-upload');
  const output = document.getElementById('upload-output');
  if (!input || !output) return;

  input.addEventListener('change', () => {
    if (input.files && input.files.length > 0) {
      output.textContent = `Selected file: ${input.files[0].name}`;
    } else {
      output.textContent = 'No file selected.';
    }
  });
}
