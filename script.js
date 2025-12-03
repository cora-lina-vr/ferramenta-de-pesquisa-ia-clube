document.addEventListener("DOMContentLoaded", () => {
  // Accordion exclusivo
  document.querySelectorAll(".accordion").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.nextElementSibling;
      const isOpen = panel.classList.contains("open");

      // Fecha todos os outros
      document.querySelectorAll(".panel.open").forEach((p) => {
        p.classList.remove("open");
        p.previousElementSibling.classList.remove("active");
      });

      // Se o atual não estava aberto, abre
      if (!isOpen) {
        panel.classList.add("open");
        button.classList.add("active");
      }
    });
  });

  // Clear Filters: desmarca todos
  const clearBtn = document.querySelector(".clear-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      document
        .querySelectorAll(".panel input[type='checkbox']")
        .forEach((cb) => (cb.checked = false));
    });
  }

  // Filter: placeholder
  const filterBtn = document.querySelector(".filter-btn");
  if (filterBtn) {
    filterBtn.addEventListener("click", () => {
      // Implementaremos depois
    });
  }
});
