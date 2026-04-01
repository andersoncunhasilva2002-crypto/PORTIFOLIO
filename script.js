document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

const modal = document.getElementById("projectModal");
const modalOverlay = document.querySelector(".project-modal-overlay");
const closeModalBtn = document.getElementById("closeProjectModal");

const modalTitle = document.getElementById("modalProjectTitle");
const modalDescription = document.getElementById("modalProjectDescription");
const modalFeatures = document.getElementById("modalProjectFeatures");
const modalTechnologies = document.getElementById("modalProjectTechnologies");
const modalDifferentials = document.getElementById("modalProjectDifferentials");
const modalCarouselImage = document.getElementById("modalCarouselImage");

const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");

const projectCards = document.querySelectorAll(".open-project-modal");

let currentImages = [];
let currentSlide = 0;

function renderList(container, items) {
  container.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    container.appendChild(li);
  });
}

function renderTags(container, items) {
  container.innerHTML = "";
  items.forEach((item) => {
    const tag = document.createElement("span");
    tag.textContent = item;
    container.appendChild(tag);
  });
}

function updateCarousel() {
  if (!currentImages.length) return;
  modalCarouselImage.src = currentImages[currentSlide];
}

function openModal(card) {
  const title = card.dataset.title || "";
  const description = card.dataset.description || "";
  const features = JSON.parse(card.dataset.features || "[]");
  const technologies = JSON.parse(card.dataset.technologies || "[]");
  const differentials = JSON.parse(card.dataset.differentials || "[]");
  const images = JSON.parse(card.dataset.images || "[]");

  modalTitle.textContent = title;
  modalDescription.textContent = description;

  renderList(modalFeatures, features);
  renderTags(modalTechnologies, technologies);
  renderList(modalDifferentials, differentials);

  currentImages = images;
  currentSlide = 0;
  updateCarousel();

  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("active");
  document.body.classList.remove("modal-open");
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    openModal(card);
  });
});

closeModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);

prevSlideBtn.addEventListener("click", () => {
  if (!currentImages.length) return;
  currentSlide = (currentSlide - 1 + currentImages.length) % currentImages.length;
  updateCarousel();
});

nextSlideBtn.addEventListener("click", () => {
  if (!currentImages.length) return;
  currentSlide = (currentSlide + 1) % currentImages.length;
  updateCarousel();
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("active")) return;

  if (e.key === "Escape") closeModal();

  if (e.key === "ArrowLeft" && currentImages.length) {
    currentSlide = (currentSlide - 1 + currentImages.length) % currentImages.length;
    updateCarousel();
  }

  if (e.key === "ArrowRight" && currentImages.length) {
    currentSlide = (currentSlide + 1) % currentImages.length;
    updateCarousel();
  }
});