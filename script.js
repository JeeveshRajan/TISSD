let currentSlide = 1;
let lastClickTime = 0;
let clickCount = 0;

const img = document.getElementById("image");
const slideNumber = document.getElementById("slideNumber");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// function to update image
function updateImage(step) {
  currentSlide += step;
  if (currentSlide < 1) currentSlide = 1; // no negative slide
  img.src = `https://picsum.photos/600/400?random=${Date.now()}`;
  slideNumber.innerText = `Slide: ${currentSlide}`;
}

// throttle + spam detection
function handleClick(step) {
  let now = Date.now();

  if (now - lastClickTime < 1000) {
    clickCount++;
    if (clickCount > 3) {
      alert("Chill chill, loading it!!");
    }
    return; // block extra clicks within 1 sec
  }

  // reset counter and update
  clickCount = 1;
  lastClickTime = now;
  updateImage(step);
}

// attach events
nextBtn.addEventListener("click", () => handleClick(1));
prevBtn.addEventListener("click", () => handleClick(-1));
