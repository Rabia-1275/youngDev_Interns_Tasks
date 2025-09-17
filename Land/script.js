const sprinkleColors = [
  "#fff",
  "#ffee93",
  "#a7f3d0",
  "#93c5fd",
  "#fda4af",
  "#fde68a",
];

document.querySelectorAll(".donut").forEach((d) => {
  const holder = d.querySelector(".sprinkles");
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("span");
    s.style.setProperty("--x", Math.random() * 90 + "%");
    s.style.setProperty("--y", Math.random() * 90 + "%");
    s.style.setProperty("--r", Math.random() * 160 - 80 + "deg");
    s.style.background =
      sprinkleColors[(Math.random() * sprinkleColors.length) | 0];
    holder.appendChild(s);
  }
});

const track = document.getElementById("track");
document.querySelector(".arrow.left").onclick = () =>
  track.scrollBy({ left: -350, behavior: "smooth" });
document.querySelector(".arrow.right").onclick = () =>
  track.scrollBy({ left: 350, behavior: "smooth" });

const reviews = [...document.querySelectorAll(".review")];
const pager = document.getElementById("pager");
reviews.forEach((_, i) => {
  const b = document.createElement("button");
  b.addEventListener("click", () => {
    reviews.forEach((r) => r.classList.remove("active"));
    reviews[i].classList.add("active");
    [...pager.children].forEach((p) => p.classList.remove("active"));
    b.classList.add("active");
  });
  if (i === 0) b.classList.add("active");
  pager.appendChild(b);
});

document.getElementById("year").textContent = new Date().getFullYear();
