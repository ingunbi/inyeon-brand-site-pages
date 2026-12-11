const gallery = document.querySelector("[data-gallery]");
const image = gallery.querySelector("img");
const buttons = [...gallery.querySelectorAll("[data-view]")];

const descriptions = {
  front: "미색 티셔츠 앞면 가슴 중앙에 인쇄된 짙은 초록색 페리와 물결 그래픽",
  back: "미색 티셔츠 뒷목 아래에 인쇄된 작은 INYEON 표기",
};

for (const button of buttons) {
  button.addEventListener("click", () => {
    const side = button.dataset.view;

    gallery.dataset.side = side;
    image.alt = descriptions[side];

    for (const option of buttons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}
