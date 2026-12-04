document.documentElement.classList.add("js-enabled");

const translations = {
  ta: {
    pageTitle: "சுவேதா ♥ வித்யாகர் — திருமண அழைப்பிதழ்",
    brandAria: "சுவேதா மற்றும் வித்யாகர்",
    navAria: "முக்கிய வழிசெலுத்தல்",
    coupleAlt: "சுவேதா மற்றும் வித்யாகர் சூரிய அஸ்தமனத்தில்",
    deitiesAlt: "திருமண அழைப்பிதழில் இடம்பெற்ற தெய்வ உருவங்கள்",
    coupleArtAlt: "திருமண அழைப்பிதழில் உள்ள மணமக்கள் ஓவியம்",
    processionAlt: "திருமண அழைப்பிதழிலிருந்து வண்ணமயமான பாரம்பரிய ஊர்வலம்",
    skip: "உள்ளடக்கத்திற்குச் செல்ல",
    brand: "திருமண அழைப்பிதழ்",
    navDetails: "விவரங்கள்",
    navVenue: "இடம்",
    navArtwork: "அலங்காரங்கள்",
    invocation: "அருள்மிகு ஸ்ரீ நவநீத கிருஷ்ணர் துணை　·　அருள்மிகு முத்து நாயகி துணை",
    kicker: "நல்வரவு நல்கும் திருமண அழைப்பிதழ்",
    brideName: "சுவேதா",
    groomName: "வித்யாகர்",
    brideInitials: "R. V.",
    brideNameShort: "சுவேதா",
    groomInitials: "M.",
    groomNameShort: "வித்யாகர்",
    heroMessage: "இரு மனங்கள் இணையும் இனிய நாளில்<br>தங்களையும் அன்புடன் அழைக்கிறோம்.",
    month: "பிப்ரவரி",
    tamilDate: "மாசி 6 · 2027",
    weekday: "வியாழக்கிழமை",
    heroHint: "அன்புடன் கீழே காண்க",
    welcomeEyebrow: "இரு குடும்பங்களின் மகிழ்ச்சி",
    welcomeTitle: "உங்கள் வருகை<br>எங்கள் <em>மகிழ்ச்சி.</em>",
    welcomeCopy: "பெரியோர்களின் ஆசியுடன், எங்கள் இல்ல விழாவில் கலந்து கொண்டு மணமக்களை வாழ்த்த அன்புடன் அழைக்கிறோம்.",
    photoCaption: "சுவேதா & வித்யாகர் · ஒரு புதிய தொடக்கம்",
    eventsEyebrow: "நாட்களை குறித்துக் கொள்ளுங்கள்",
    eventsTitle: "கொண்டாட்ட <em>நிகழ்வுகள்</em>",
    engagementLabel: "நிச்சயதார்த்தம்",
    engagementTitle: "நிச்சயதார்த்த விழா",
    engagementDate: "மாசி 5 · 17 பிப்ரவரி 2027 · புதன்கிழமை",
    engagementTime: "மாலை 6:00 – 7:30 மணி",
    muhurthamLabel: "சுப முகூர்த்தம்",
    muhurthamTitle: "திருமண வைபவம்",
    muhurthamDate: "மாசி 6 · 18 பிப்ரவரி 2027 · வியாழக்கிழமை",
    muhurthamTime: "காலை 8:30 – 9:30 மணி",
    muhurthamPlace: "PSNA திருமண மண்டபம் · திண்டுக்கல்",
    venueEyebrow: "நிகழும் இடம்",
    venueTitle: "PSNA திருமண மண்டபம்",
    venueSubtitle: "குளிர்சாதன வசதியுடன் · திண்டுக்கல்",
    mapLink: "வழித்தடத்தைப் பார்க்க",
    artworkEyebrow: "அழைப்பிதழிலிருந்து சில அழகிய சின்னங்கள்",
    artworkTitle: "பாரம்பரியத்தின் <em>அழகு</em>",
    artworkCopy: "அழைப்பிதழில் இடம்பெற்ற ஓவியங்கள், வண்ணங்களுடன் மீண்டும் உயிர்பெறுகின்றன.",
    deitiesCaption: "தெய்வ ஆசி",
    coupleArtCaption: "இணையும் இரு உள்ளங்கள்",
    processionCaption: "மங்கல ஊர்வலம்",
    musicPlay: "திருமண இசையை இயக்கு",
    musicStop: "இசையை நிறுத்து",
    musicStarted: "திருமண இசை ஒலிக்கிறது.",
    musicStopped: "திருமண இசை நிறுத்தப்பட்டது.",
    musicEnded: "இசை முடிந்தது.",
    musicPlaybackError: "இசையை இயக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    musicError: "இசைக் கோப்பை ஏற்ற முடியவில்லை.",
    closing: "தங்கள் வருகையே எங்கள் மகிழ்ச்சி.<br>குடும்பத்துடன் வருகை தந்து சிறப்பிக்க வேண்டுகிறோம்.",
    footer: "அன்புடன் · சுவேதா & வித்யாகர் குடும்பத்தினர்",
    backToTop: "மேலே செல்ல ↑",
  },
  en: {
    pageTitle: "Swetha & Vidyakar — Wedding Invitation",
    brandAria: "Swetha and Vidyakar",
    navAria: "Main navigation",
    coupleAlt: "Swetha and Vidyakar together by the water at sunset",
    deitiesAlt: "The deities illustrated on the wedding invitation",
    coupleArtAlt: "The wedding couple illustration from the invitation",
    processionAlt: "The colorful traditional procession from the invitation",
    skip: "Skip to content",
    brand: "Wedding Invitation",
    navDetails: "Celebrations",
    navVenue: "Venue",
    navArtwork: "Illustrations",
    invocation: "With the blessings of Sri Navaneetha Krishnar　·　Sri Muthu Nayagi",
    kicker: "With joy, we invite you to celebrate",
    brideName: "Swetha",
    groomName: "Vidyakar",
    brideInitials: "R. V.",
    brideNameShort: "Swetha",
    groomInitials: "M.",
    groomNameShort: "Vidyakar",
    heroMessage: "As two hearts begin a new journey,<br>we warmly invite you to celebrate with us.",
    month: "February",
    tamilDate: "Maasi 6 · 2027",
    weekday: "Thursday",
    heroHint: "Join us for the celebration",
    welcomeEyebrow: "A joyful union of two families",
    welcomeTitle: "Your presence<br>is our <em>happiness.</em>",
    welcomeCopy: "With the blessings of our elders, we warmly invite you to join our family celebration and bless the couple.",
    photoCaption: "Swetha & Vidyakar · A new beginning",
    eventsEyebrow: "Save these special dates",
    eventsTitle: "The <em>celebrations</em>",
    engagementLabel: "The engagement",
    engagementTitle: "Engagement ceremony",
    engagementDate: "Maasi 5 · Wednesday, 17 February 2027",
    engagementTime: "6:00 – 7:30 in the evening",
    muhurthamLabel: "Auspicious time",
    muhurthamTitle: "The wedding ceremony",
    muhurthamDate: "Maasi 6 · Thursday, 18 February 2027",
    muhurthamTime: "8:30 – 9:30 in the morning",
    muhurthamPlace: "PSNA Marriage Hall · Dindigul",
    venueEyebrow: "The celebration takes place at",
    venueTitle: "PSNA Marriage Hall",
    venueSubtitle: "Air-conditioned · Dindigul",
    mapLink: "Get directions",
    artworkEyebrow: "A few motifs from the invitation",
    artworkTitle: "Tradition, <em>beautifully</em> illustrated",
    artworkCopy: "The original invitation artwork, carefully restored in color.",
    deitiesCaption: "Blessings",
    coupleArtCaption: "Two hearts, one journey",
    processionCaption: "A joyful procession",
    musicPlay: "Play wedding music",
    musicStop: "Turn music off",
    musicStarted: "Wedding music is playing.",
    musicStopped: "Wedding music stopped.",
    musicEnded: "The music has ended.",
    musicPlaybackError: "Could not start the music. Please try again.",
    musicError: "The music file could not be loaded.",
    closing: "Your presence is our greatest joy.<br>Please join us with your family and bless the couple.",
    footer: "With love · The families of Swetha & Vidyakar",
    backToTop: "Back to top ↑",
  },
};

const languageSwitch = document.querySelector(".language-switch");
const musicToggle = document.querySelector(".music-toggle");
const musicAudio = document.querySelector(".music-audio");
musicAudio.volume = 0.08;
const musicLabel = document.querySelector(".music-label");
const musicStatus = document.querySelector(".music-status");
let currentLanguage = localStorage.getItem("wedding-language") === "en" ? "en" : "ta";
let isMusicPlaying = false;
let musicStatusKey = "";
let musicRequestId = 0;

function updateMusicButton() {
  const labelKey = isMusicPlaying ? "musicStop" : "musicPlay";
  musicLabel.textContent = translations[currentLanguage][labelKey];
  musicToggle.setAttribute("aria-label", translations[currentLanguage][labelKey]);
  musicToggle.setAttribute("aria-pressed", String(isMusicPlaying));
}

function announceMusicState(key) {
  musicStatusKey = key;
  musicStatus.textContent = translations[currentLanguage][key];
}

function startMusic() {
  const requestId = ++musicRequestId;
  isMusicPlaying = true;
  updateMusicButton();

  musicAudio.play().then(() => {
    if (requestId !== musicRequestId || musicAudio.paused) return;
    isMusicPlaying = true;
    updateMusicButton();
    announceMusicState("musicStarted");
  }).catch((error) => {
    if (requestId !== musicRequestId) return;
    isMusicPlaying = false;
    updateMusicButton();
    announceMusicState("musicPlaybackError");
  });
}

function stopMusic() {
  musicRequestId += 1;
  musicAudio.pause();
  musicAudio.currentTime = 0;
  isMusicPlaying = false;
  updateMusicButton();
  announceMusicState("musicStopped");
}

musicAudio.addEventListener("ended", () => {
  musicRequestId += 1;
  isMusicPlaying = false;
  updateMusicButton();
  announceMusicState("musicEnded");
});

musicAudio.addEventListener("error", () => {
  musicRequestId += 1;
  isMusicPlaying = false;
  updateMusicButton();
  announceMusicState("musicError");
});

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.classList.toggle("is-english", language === "en");
  document.body.classList.toggle("is-english", language === "en");
  document.title = translations[language].pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = translations[language][element.dataset.i18n];
    if (text) element.innerHTML = text;
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", translations[language][element.dataset.i18nAriaLabel]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", translations[language][element.dataset.i18nAlt]);
  });

  languageSwitch.setAttribute("aria-pressed", String(language === "ta"));
  languageSwitch.setAttribute("aria-label", language === "ta" ? "Switch to English" : "தமிழுக்கு மாற்று");
  localStorage.setItem("wedding-language", language);
  updateMusicButton();
  if (musicStatusKey) musicStatus.textContent = translations[language][musicStatusKey];
}

languageSwitch.addEventListener("click", () => {
  setLanguage(currentLanguage === "ta" ? "en" : "ta");
});

musicToggle.addEventListener("click", () => {
  if (isMusicPlaying) stopMusic();
  else startMusic();
});

setLanguage(currentLanguage);

const revealElements = document.querySelectorAll(".section-heading, .event-card, .couple-photo, .venue-content, .artwork-item");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const flowerShower = document.querySelector(".flower-shower");
const maxFlowers = 14;
let flowerTimer;

function createFallingFlower(x = Math.random() * window.innerWidth, y = -28, delay = 0) {
  if (prefersReducedMotion || document.hidden || flowerShower.childElementCount >= maxFlowers) return;

  const flower = document.createElement("span");
  flower.className = "falling-flower";
  flower.textContent = Math.random() < 0.5 ? "✿" : "❀";
  flower.style.setProperty("--flower-x", `${x}px`);
  flower.style.setProperty("--flower-y", `${y}px`);
  flower.style.setProperty("--flower-drift", `${Math.round(Math.random() * 150 - 75)}px`);
  flower.style.setProperty("--flower-spin", `${Math.round(Math.random() * 360 - 180)}deg`);
  flower.style.setProperty("--flower-duration", `${(6 + Math.random() * 4).toFixed(2)}s`);
  flower.style.setProperty("--flower-delay", `${delay}ms`);
  flower.style.setProperty("--flower-size", `${10 + Math.random() * 8}px`);
  flower.addEventListener("animationend", () => flower.remove(), { once: true });
  flowerShower.append(flower);
}

function startFlowerFall() {
  if (prefersReducedMotion || document.hidden || flowerTimer) return;
  createFallingFlower();
  flowerTimer = window.setInterval(() => createFallingFlower(), 1500);
}

if (!prefersReducedMotion) {
  startFlowerFall();

  document.addEventListener("click", (event) => {
    const x = event.detail === 0 ? window.innerWidth / 2 : event.clientX;
    const y = event.detail === 0 ? 90 : event.clientY;
    [-20, -7, 8, 22].forEach((offset, index) => {
      createFallingFlower(x + offset, y, index * 75);
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.clearInterval(flowerTimer);
      flowerTimer = undefined;
      flowerShower.replaceChildren();
    } else {
      startFlowerFall();
    }
  });
}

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
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
}
