const themeToggle = document.getElementById("themeToggle");
const storedTheme = localStorage.getItem("sos-eletrocar-theme");

if (storedTheme) {
  document.body.dataset.theme = storedTheme;
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";

  if (nextTheme === "light") {
    delete document.body.dataset.theme;
    localStorage.setItem("sos-eletrocar-theme", "light");
    return;
  }

  document.body.dataset.theme = nextTheme;
  localStorage.setItem("sos-eletrocar-theme", nextTheme);
});

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const tabId = button.dataset.tab;

    tabButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === tabId);
    });

    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const galleryTriggers = document.querySelectorAll(".gallery-trigger");

const closeLightbox = () => {
  lightbox?.classList.remove("is-open");
  lightbox?.setAttribute("aria-hidden", "true");

  if (lightboxImage) {
    lightboxImage.src = "";
    lightboxImage.alt = "";
  }
};

galleryTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const imageSrc = trigger.dataset.image;
    const imageAlt = trigger.dataset.alt || "";

    if (!lightbox || !lightboxImage || !imageSrc) {
      return;
    }

    lightboxImage.src = imageSrc;
    lightboxImage.alt = imageAlt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightboxBackdrop?.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
