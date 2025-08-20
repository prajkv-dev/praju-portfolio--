// Typing animation effect
const typingElement = document.getElementById("typing");
const textArray = ["AI & ML Student", "Web Developer", "Learner"];
let textIndex = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  if (textIndex >= textArray.length) textIndex = 0;
  currentText = textArray[textIndex];

  if (!isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      textIndex++;
    }
  }
  setTimeout(typeEffect, isDeleting ? 100 : 150);
}
typeEffect();