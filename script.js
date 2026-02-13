/*
  Valentine’s Day Story Script
  - Handles page navigation (Next/Previous)
  - Updates the Page X of 6 indicator
  - Reveals the surprise message on the last page
*/

const pages = Array.from(document.querySelectorAll(".page"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageIndicator = document.getElementById("pageIndicator");
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

let currentIndex = 0;

function showPage(index) {
  pages.forEach((page, i) => {
    page.classList.toggle("is-active", i === index);
  });

  // Update page indicator
  pageIndicator.textContent = `Page ${index + 1} of ${pages.length}`;

  // Enable/disable navigation buttons
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === pages.length - 1;
}

function goNext() {
  if (currentIndex < pages.length - 1) {
    currentIndex += 1;
    showPage(currentIndex);
  }
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex -= 1;
    showPage(currentIndex);
  }
}

prevBtn.addEventListener("click", goPrev);
nextBtn.addEventListener("click", goNext);

// Optional: Allow left/right arrow key navigation
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") goNext();
  if (event.key === "ArrowLeft") goPrev();
});

// Surprise reveal on final page
if (surpriseBtn) {
  surpriseBtn.addEventListener("click", () => {
    surpriseMessage.textContent =
      "You are my favorite person, my forever Valentine, and my happiest place.";

    // Trigger flower rain celebration
    launchFlowerRain();
  });
}

// Initialize first page
showPage(currentIndex);

function launchFlowerRain() {
  const flowersCount = 60;
  const colors = ["#ff7aa2", "#ffb3c7", "#ff8fb5", "#ffc6d6"];

  for (let i = 0; i < flowersCount; i += 1) {
    const flower = document.createElement("div");
    flower.className = "flower";
    flower.style.left = `${Math.random() * 100}vw`;
    flower.style.animationDuration = `${3 + Math.random() * 3}s`;
    flower.style.fontSize = `${18 + Math.random() * 12}px`;
    flower.style.opacity = `${0.7 + Math.random() * 0.3}`;
    flower.style.transform = `rotate(${Math.random() * 360}deg)`;

    const color = colors[Math.floor(Math.random() * colors.length)];
    flower.style.color = color;

    document.body.appendChild(flower);

    // Remove after animation completes
    setTimeout(() => {
      flower.remove();
    }, 6500);
  }
}
