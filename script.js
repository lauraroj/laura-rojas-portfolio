/* ============================================================
   LAURA ROJAS — ENGINEERING PORTFOLIO
   script.js

   This file does TWO things:
   1. Opens and closes the navigation menu on mobile phones when
      you tap the hamburger button.
   2. Opens a bigger version of a project image when you click
      it (the "lightbox"), and closes it again on click, the X
      button, or the Escape key.

   Everything else on this site (smooth scrolling, the
   collapsible Arduino code sample) works with plain HTML/CSS
   and needs no JavaScript at all.

   You should not need to edit this file.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  /* --------------------------------------------------------
     1. MOBILE NAV TOGGLE
     -------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close the mobile menu automatically after clicking a link
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --------------------------------------------------------
     2. IMAGE LIGHTBOX
     Click any project image (the main image or a gallery
     photo) to see it larger. Click the backdrop, the close
     button, or press Escape to close it.
     -------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImage && lightboxClose) {
    // Every main project photo and every gallery photo becomes clickable.
    // To make ANOTHER image clickable elsewhere on the site, just add
    // "lightbox-image-trigger" as a class on that <img> tag.
    const clickableImages = document.querySelectorAll(
      ".project-main-image, .project-gallery img, .mini-project-thumb, .lightbox-image-trigger"
    );

    function openLightbox(img) {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt || "";
      lightboxCaption.textContent = img.alt || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      lightboxClose.focus();
      document.body.style.overflow = "hidden"; // stop background scrolling while open
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      lightboxImage.src = "";
      document.body.style.overflow = "";
    }

    clickableImages.forEach(function (img) {
      img.addEventListener("click", function () {
        openLightbox(img);
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    // Click the dark backdrop (but not the image itself) to close
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    // Press Escape to close
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }
});
