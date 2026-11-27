// Validación básica del formulario de consulta (demo, sin envío real)
const form = document.getElementById('consult-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', e => {
  e.preventDefault();
  const required = form.querySelectorAll('[required]');
  let ok = true;
  required.forEach(el => {
    const bad = el.type === 'checkbox' ? !el.checked : !el.value.trim() || (el.type === 'email' && !el.value.includes('@'));
    el.classList.toggle('is-invalid', bad);
    if (bad) ok = false;
  });
  status.classList.toggle('is-error', !ok);
  status.textContent = ok ? '✓ Consulta registrada. Te enviaremos orientación a tu correo.' : 'Revisa los campos obligatorios marcados.';
  if (ok) form.reset();
});
