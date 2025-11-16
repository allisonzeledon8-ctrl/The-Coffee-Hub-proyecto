// js/cargarComponentes.js
async function cargarComponente(id, ruta) {
  const contenedor = document.getElementById(id);
  if (contenedor) {
    try {
      const respuesta = await fetch(ruta);
      const html = await respuesta.text();
      contenedor.innerHTML = html;

      // Si se cargó la navbar, ejecuta el script del perfil
      if (ruta.includes("navbar.html")) {
        const script = document.createElement("script");
        script.src = "js/navbarPerfil.js";
        document.body.appendChild(script);
      }
    } catch (err) {
      console.error("Error al cargar componente:", ruta, err);
    }
  }
}

// 🔹 Carga automática de componentes
document.addEventListener("DOMContentLoaded", () => {
  cargarComponente("navbar-container", "componentes/navbar.html");
  cargarComponente("footer-container", "componentes/footer.html");
});
