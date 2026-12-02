// Hamburger-Menü öffnen und schliessen
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

toggle.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  // Zustand auch für Screenreader mitteilen
  toggle.setAttribute("aria-expanded", isOpen);
  toggle.setAttribute("aria-label", isOpen ? "Menü schliessen" : "Menü öffnen");
});

// Menü mit der Escape-Taste schliessen
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
    toggle.setAttribute("aria-label", "Menü öffnen");
    toggle.focus();
  }
});
