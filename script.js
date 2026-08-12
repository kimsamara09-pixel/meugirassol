const pages = [...document.querySelectorAll(".page")];
const counter = document.getElementById("counter");
let current = 0;

function render() {
  pages.forEach((page, i) => {
    page.classList.toggle("flipped", i <= current);
    page.classList.toggle("active", i === current);
    page.style.zIndex = i === current ? pages.length + 2 : pages.length - i;
  });

  counter.textContent = current === 0 ? "Capa" : `${current} / ${pages.length - 1}`;
}

function nextPage() {
  if (current < pages.length - 1) {
    current++;
    render();
  }
}

function prevPage() {
  if (current > 0) {
    current--;
    render();
  }
}

function restartBook() {
  current = 0;
  render();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === " ") nextPage();
  if (e.key === "ArrowLeft") prevPage();
});

let startX = 0;
document.getElementById("book").addEventListener("touchstart", e => {
  startX = e.changedTouches[0].screenX;
}, {passive: true});

document.getElementById("book").addEventListener("touchend", e => {
  const endX = e.changedTouches[0].screenX;
  if (startX - endX > 50) nextPage();
  if (endX - startX > 50) prevPage();
}, {passive: true});

render();
