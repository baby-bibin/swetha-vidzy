document.documentElement.classList.add("js-enabled");

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  revealElements.forEach((element) => revealObserver.observe(element));
}

const progressBar = document.querySelector(".scroll-progress");
let progressQueued = false;
window.addEventListener("scroll", () => {
  if (progressQueued) return;
  progressQueued = true;
  window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progressBar) progressBar.style.width = `${Math.min(progress, 1) * 100}%`;
    progressQueued = false;
  });
}, { passive: true });

const countdownValues = {
  days: document.querySelector('[data-count="days"]'),
  hours: document.querySelector('[data-count="hours"]'),
  minutes: document.querySelector('[data-count="minutes"]'),
  seconds: document.querySelector('[data-count="seconds"]'),
};
const countdown = document.querySelector(".countdown");
const countdownMessage = document.querySelector(".countdown-message");
const weddingDay = new Date(2027, 1, 18);
const dayAfterWedding = new Date(2027, 1, 19);

function updateCountdown() {
  const now = new Date();
  const remaining = weddingDay.getTime() - now.getTime();

  if (remaining <= 0) {
    if (countdown) countdown.hidden = true;
    if (countdownMessage) {
      countdownMessage.hidden = false;
      countdownMessage.textContent = now < dayAfterWedding
        ? "It's the day. Let the celebrations begin!"
        : "Thank you for celebrating with us.";
    }
    return false;
  }

  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1_000);
  if (countdownValues.days) countdownValues.days.textContent = String(days).padStart(2, "0");
  if (countdownValues.hours) countdownValues.hours.textContent = String(hours).padStart(2, "0");
  if (countdownValues.minutes) countdownValues.minutes.textContent = String(minutes).padStart(2, "0");
  if (countdownValues.seconds) countdownValues.seconds.textContent = String(seconds).padStart(2, "0");
  return true;
}

if (updateCountdown()) {
  const countdownTimer = window.setInterval(() => {
    if (!updateCountdown()) window.clearInterval(countdownTimer);
  }, 1000);
}
