/*slideshow*/
let slideIndex = 0;

function showSlides() {
  const slides = document.querySelectorAll(".slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();
/*Pop*/
const openPopupBtns = document.querySelectorAll(".openPopupBtn");
const closePopupBtns = document.querySelectorAll(".close-btn");

function openPopup(popupId) {
  const popup = document.getElementById(popupId);
  popup.style.display = "flex";
}

function closePopup(popupId) {
  const popup = document.getElementById(popupId);
  popup.style.display = "none";
}

openPopupBtns.forEach((button) => {
  button.addEventListener("click", () => {
    const popupId = button.getAttribute("data-popup");
    openPopup(popupId);
  });
});

closePopupBtns.forEach((button) => {
  button.addEventListener("click", () => {
    const popupId = button.getAttribute("data-popup");
    closePopup(popupId);
  });
});

window.addEventListener("click", (event) => {
  if (event.target.classList.contains("popup")) {
    event.target.style.display = "none";
  }
});
