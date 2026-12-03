document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
      nav.classList.toggle("open", !isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  const range = document.querySelector("#bill-range");
  const billOutput = document.querySelector("#bill-output");
  const savingOutput = document.querySelector("#saving-output");

  const formatBRL = (value) => Math.round(value).toLocaleString("pt-BR");
  const updateEstimate = () => {
    if (!range || !billOutput || !savingOutput) return;
    const bill = Number(range.value);
    billOutput.textContent = formatBRL(bill);
    savingOutput.textContent = `R$ ${formatBRL(bill * 0.7)}`;
  };
  if (range) {
    range.addEventListener("input", updateEstimate);
    updateEstimate();
  }

  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      item.classList.toggle("open", !isOpen);
    });
  });

  const form = document.querySelector("#lead-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const profile = String(data.get("profile") || "");
      const bill = String(data.get("monthly-bill") || "");
      const message = [
        "Olá! Gostaria de solicitar uma avaliação de energia solar.",
        "",
        `Nome: ${name}`,
        `WhatsApp: ${phone}`,
        `Projeto para: ${profile}`,
        `Conta média: ${bill}`,
        "",
        "Vim pelo site demonstrativo da SOLVYA."
      ].join("\n");

      // Número demonstrativo: substitua pelo WhatsApp do cliente ao adaptar o projeto.
      const demoWhatsApp = "5581979122333";
      const url = `https://wa.me/${demoWhatsApp}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
});
