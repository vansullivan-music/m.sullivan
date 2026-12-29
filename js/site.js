// Builds the Series menu, the image grid and the pop-up from js/artwork.js.
const menu = document.getElementById("series-menu");
const list = document.getElementById("series-list");
const grid = document.getElementById("grid");

const requested = new URLSearchParams(location.search).get("series");
const current = SERIES.find((s) => s.id === requested) || SERIES[0];

for (const series of SERIES) {
  const link = document.createElement("a");
  link.href = "index.html?series=" + encodeURIComponent(series.id);
  link.textContent = series.name;
  if (grid && series === current) link.setAttribute("aria-current", "page");
  const item = document.createElement("li");
  item.append(link);
  list.append(item);
}

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

if (grid) {
  const viewer = document.getElementById("viewer");
  const image = document.getElementById("viewer-image");
  const works = current.works;
  let index = 0;

  document.title = current.name + " - M. Sullivan";
  document.getElementById("series-title").textContent = current.name;

  const show = (i) => {
    index = (i + works.length) % works.length;
    const work = works[index];
    image.src = work.image;
    image.alt = work.title;
    document.getElementById("viewer-title").textContent = work.title;
    document.getElementById("viewer-dimensions").textContent = work.dimensions;
  };

  works.forEach((work, i) => {
    const thumb = document.createElement("img");
    thumb.loading = "lazy";
    thumb.src = work.image;
    thumb.alt = work.title;
    const button = document.createElement("button");
    button.type = "button";
    button.append(thumb);
    button.addEventListener("click", () => {
      show(i);
      viewer.showModal();
    });
    grid.append(button);
  });

  document.getElementById("previous").addEventListener("click", () => show(index - 1));
  document.getElementById("next").addEventListener("click", () => show(index + 1));
  document.getElementById("close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
  // A click on the dimmed page around the pop-up closes it.
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right &&
      event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) viewer.close();
  });
}
