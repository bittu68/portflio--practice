const text = ["UI/UX Designer"];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  if (!isDeleting && charIndex < text[index].length) {
    currentText += text[index][charIndex];
    charIndex++;
  } else if (isDeleting && charIndex > 0) {
    currentText = currentText.slice(0, -1);
    charIndex--;
  }

  document.getElementById("typing").textContent = currentText;

  if (charIndex === text[index].length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
  }

  setTimeout(typeEffect, isDeleting ? 80 : 120);
}

typeEffect();


document.querySelectorAll(".navbar a").forEach((link) => {
  link.onclick = () => {
    navbar.classList.remove("active");
  };
});



let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  navbar.classList.toggle("active");
};
