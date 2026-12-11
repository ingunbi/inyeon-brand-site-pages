const languageMenu = document.querySelector("[data-language-menu]");
const languageLinks = [...languageMenu.querySelectorAll(".language-link")];

const gallery = document.querySelector(".product-gallery");
if (gallery) {
  const controls = gallery.querySelector(".gallery-controls");
  const buttons = [...controls.querySelectorAll("[data-gallery-view]")];
  const panels = [...gallery.querySelectorAll("[data-gallery-panel]")];

  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
      for (const panel of panels) panel.hidden = panel.dataset.galleryPanel !== button.dataset.galleryView;
    });
  }

  gallery.querySelector('[data-gallery-panel="detail"]').hidden = true;
  controls.hidden = false;
}

function updateLanguageLinks() {
  for (const link of languageLinks) {
    const url = new URL(link.href);
    url.hash = window.location.hash;
    link.href = url.href;
  }
}

updateLanguageLinks();
window.addEventListener("hashchange", updateLanguageLinks);

document.addEventListener("click", (event) => {
  if (languageMenu.open && !languageMenu.contains(event.target)) {
    languageMenu.open = false;
  }
});

languageMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && languageMenu.open) {
    event.preventDefault();
    languageMenu.open = false;
    languageMenu.querySelector("summary").focus();
  }
});
