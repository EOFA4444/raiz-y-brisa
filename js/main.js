// Año actual en el pie de página
document.querySelectorAll('[data-anio]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
