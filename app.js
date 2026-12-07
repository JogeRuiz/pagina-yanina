document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('nav-toggle');
  if (!navToggle) return;

  // Cerrar menú móvil al seleccionar un enlace
  document.querySelectorAll('.main-nav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.checked = false;
    });
  });

  // Cerrar menú móvil con tecla Escape
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && navToggle.checked) {
      navToggle.checked = false;
    }
  });
});
