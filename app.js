const gallery = document.querySelector("[data-gallery]");
const image = gallery.querySelector("img");
const options = gallery.querySelector(".view-options");
const viewButtons = [...options.querySelectorAll("[data-view]")];
const languageMenu = document.querySelector("[data-language-menu]");
const languageLinks = [...languageMenu.querySelectorAll(".language-link")];

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    const side = button.dataset.view;
    gallery.dataset.side = side;
    image.alt = gallery.dataset[side + "Alt"];

    for (const option of viewButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}
options.hidden = false;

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
