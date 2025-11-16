(function () {
  function applyProfileToNavbar() {
    try {
      const avatar = document.getElementById("navbar-avatar");
      const username = document.getElementById("navbar-username");
      const userMenu = document.querySelector(".user-menu");

      const nombre = localStorage.getItem("perfil_nombre");
      const imagen = localStorage.getItem("perfil_imagen");

      if (nombre && username) username.textContent = nombre;
      if (imagen && avatar) avatar.src = imagen;

      // --- Menú desplegable del perfil ---
      if (userMenu && !userMenu.__navbarPerfilInitialized) {
        userMenu.addEventListener("click", (e) => {
          e.stopPropagation();
          userMenu.classList.toggle("active");
        });
        document.addEventListener("click", (e) => {
          if (!userMenu.contains(e.target)) userMenu.classList.remove("active");
        });
        userMenu.__navbarPerfilInitialized = true;
      }

      // --- Lógica solo para Mini Academia ---
      const miniAcademiaLink = document.getElementById("link-mini-academia");
      if (miniAcademiaLink && !miniAcademiaLink.__initialized) {
        miniAcademiaLink.addEventListener("click", (e) => {
          const destino = "#mini-academia";
          const enHome =
            window.location.pathname.endsWith("homedos.html") ||
            window.location.pathname === "/" ||
            window.location.pathname.endsWith("/index.html");

          e.preventDefault();
          if (enHome) {
            const target = document.querySelector(destino);
            if (target) target.scrollIntoView({ behavior: "smooth" });
          } else {
            window.location.href = `homedos.html${destino}`;
          }
        });
        miniAcademiaLink.__initialized = true;
      }
    } catch (err) {
      console.error("navbarPerfil error:", err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyProfileToNavbar);
  } else {
    applyProfileToNavbar();
  }

  // --- Detectar cuando la navbar se carga dinámicamente ---
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (
          node.nodeType === 1 &&
          (node.classList.contains("navbar") ||
            node.querySelector?.("#navbar-avatar") ||
            node.querySelector?.("#navbar-username"))
        ) {
          applyProfileToNavbar();
          return;
        }
      }
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();