// Demo: cualquier correo y contraseña de 4+ caracteres
const form = document.getElementById('login-form');
const err = document.getElementById('login-error');
const params = new URLSearchParams(window.location.search);
const next = params.get('next') === 'gestiones.html' ? 'gestiones.html' : 'index.html';

if (params.get('next')) {
  document.getElementById('login-sub').textContent = 'Inicia sesión para acceder a Gestiones.';
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const email = form.email, pass = form.password;
  [email, pass].forEach(i => i.classList.remove('is-invalid'));
  if (!email.value.includes('@')) { email.classList.add('is-invalid'); err.textContent = 'Introduce un correo válido.'; email.focus(); return; }
  if (pass.value.length < 4) { pass.classList.add('is-invalid'); err.textContent = 'La contraseña debe tener 4 o más caracteres.'; pass.focus(); return; }
  err.textContent = '';
  sessionStorage.setItem('flygest_auth', '1');
  window.location.href = next === 'index.html' ? 'gestiones.html' : next;
});
