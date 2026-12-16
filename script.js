const projects = [
  { title: "Plant Bathing", type: "Surreal composition / Photo manipulation", category: "IMAGE MAKING", image: "creative-portfolio/assets/surreal-city.jpg", alt: "Surreal black and white city composite" },
  { title: "HiiiPower", type: "Typography / Graphic design study", category: "DESIGN", image: "creative-portfolio/assets/kendrick-typography.jpg", alt: "HiiiPower typography and illustration composition" },
  { title: "Room to Ball", type: "3D modeling / Lighting & rendering", category: "3D", image: "creative-portfolio/assets/basketball-3d.png", alt: "3D basketball hoop scene" }
];

const cards = [...document.querySelectorAll(".project-card")];
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    cards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const dialog = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const title = document.querySelector(".lightbox-title");
const description = document.querySelector(".lightbox-description");
const count = document.querySelector(".lightbox-count");
const category = document.querySelector(".lightbox-category");
let current = 0;

function showProject(index) {
  current = (index + projects.length) % projects.length;
  const project = projects[current];
  lightboxImage.src = project.image;
  lightboxImage.alt = project.alt;
  title.textContent = project.title;
  description.textContent = project.type;
  count.textContent = `PROJECT 0${current + 1} / 0${projects.length}`;
  category.textContent = project.category;
}
document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    showProject(Number(button.dataset.project));
    dialog.showModal();
  });
});
document.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
document.querySelector(".lightbox-prev").addEventListener("click", () => showProject(current - 1));
document.querySelector(".lightbox-next").addEventListener("click", () => showProject(current + 1));
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", event => {
  if (!dialog.open) return;
  if (event.key === "ArrowLeft") showProject(current - 1);
  if (event.key === "ArrowRight") showProject(current + 1);
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
