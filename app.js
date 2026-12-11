const editionDialog = document.querySelector(".edition-dialog");
const dialogTitle = editionDialog.querySelector("h2");
const dialogImage = editionDialog.querySelector("img");
const languageMenu = document.querySelector("[data-language-menu]");
const languageLinks = [...languageMenu.querySelectorAll(".language-link")];

for (const link of document.querySelectorAll("[data-edition-photo], [data-edition-detail]")) {
  link.addEventListener("click", (event) => {
    if (typeof editionDialog.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const edition = link.closest(".edition");
    dialogTitle.textContent = edition.querySelector("h3").textContent;
    dialogImage.alt = edition.querySelector("img").dataset.fullAlt;
    dialogImage.src = link.href;
    editionDialog.showModal();
  });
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
