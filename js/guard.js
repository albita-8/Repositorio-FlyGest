// Protege la página de Gestiones: hay que iniciar sesión cada vez que se entra.
// (Demo en el navegador; para producción la comprobación debe hacerla el servidor.)
(function () {
  if (sessionStorage.getItem('flygest_auth') !== '1') {
    window.location.replace('login.html?next=gestiones.html');
    return;
  }
  // Al salir de Gestiones por cualquier enlace, se cierra el acceso:
  // la próxima vez que se quiera entrar volverá a pedirse el inicio de sesión.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a) sessionStorage.removeItem('flygest_auth');
  });
})();
