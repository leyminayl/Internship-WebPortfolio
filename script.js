// Initialize scroll animations
AOS.init({
  duration: 750,
  once: true
});

// Re-trigger AOS animations when switching Internship tabs
document.querySelectorAll('button[data-bs-toggle="pill"]').forEach(tab => {
  tab.addEventListener('shown.bs.tab', () => {
    AOS.refresh();
  });
});

// Populate Photo Viewer Modal dynamically (Journey Gallery)
const photoModal = document.getElementById('photoViewerModal');
if (photoModal) {
  photoModal.addEventListener('show.bs.modal', event => {
    const button = event.relatedTarget;
    document.getElementById('modalPhotoTitle').textContent = button.getAttribute('data-title');
    document.getElementById('modalPhotoCaption').textContent = button.getAttribute('data-caption');
    document.getElementById('modalPhotoImg').src = button.getAttribute('data-img');
  });
}

// Light / Dark Theme Toggle Logic
const htmlEl = document.documentElement;
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
  if (themeIcon && themeLabel) {
    if (theme === 'dark') {
      themeIcon.className = 'bi bi-sun-fill';
      themeLabel.textContent = 'Light Mode';
    } else {
      themeIcon.className = 'bi bi-moon-stars-fill';
      themeLabel.textContent = 'Dark Mode';
    }
  }
}

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
}

// 6-PHOTO DOCUMENTATION GALLERY DATA
const fieldOpsGallery = [
  { src: "img/projects_banner/Charity Page Screenshots/BingoPlus App Charity Page – All Projects 6.png", caption: "1. BingoPlus App Charity Page – All Projects 6" },
  { src: "img/projects_banner/Charity Page Screenshots/BingoPlus App Charity Page – All Projects 5.png", caption: "2. BingoPlus App Charity Page – All Projects 5" },
  { src: "img/projects_banner/Charity Page Screenshots/BingoPlus App Charity Page – All Projects 4.png", caption: "3. BingoPlus App Charity Page – All Projects 4" },
  { src: "img/projects_banner/Charity Page Screenshots/BingoPlus App Charity Page – All Projects 3.png", caption: "4. BingoPlus App Charity Page – All Projects 3" },
  { src: "img/projects_banner/Charity Page Screenshots/BingoPlus App Charity Page – All Projects 2.png", caption: "5. BingoPlus App Charity Page – All Projects 2" },
  { src: "img/projects_banner/Charity Page Screenshots/BingoPlus App Charity Page – All Projects 1.png", caption: "6. BingoPlus App Charity Page – All Projects 1" }
];

let currentSlideIndex = 0;
let isGalleryMode = false;

function openGalleryModal(startIndex = 0) {
  isGalleryMode = true;
  currentSlideIndex = startIndex;

  document.getElementById("certModal").style.display = "flex";
  document.getElementById("galleryPrev").style.display = "block";
  document.getElementById("galleryNext").style.display = "block";
  document.getElementById("galleryCounter").style.display = "block";

  updateGallerySlide();
}

function changeSlide(step, event) {
  if (event) event.stopPropagation();
  currentSlideIndex = (currentSlideIndex + step + fieldOpsGallery.length) % fieldOpsGallery.length;
  updateGallerySlide();
}

function updateGallerySlide() {
  const modalImg = document.getElementById("modalImg");
  const captionText = document.getElementById("caption");
  const counterText = document.getElementById("galleryCounter");

  const currentItem = fieldOpsGallery[currentSlideIndex];
  modalImg.src = encodeURI(currentItem.src);
  captionText.textContent = currentItem.caption;
  counterText.textContent = `${currentSlideIndex + 1} / ${fieldOpsGallery.length}`;
}

function closeModal(event) {
  if (!event || event.target.id === "certModal" || event.target.classList.contains("close")) {
    document.getElementById("certModal").style.display = "none";
    isGalleryMode = false;
  }
}

document.addEventListener('keydown', function(event) {
  const modal = document.getElementById("certModal");
  if (modal && modal.style.display === "flex") {
    if (event.key === "Escape") {
      modal.style.display = "none";
      isGalleryMode = false;
    } else if (isGalleryMode && event.key === "ArrowRight") {
      changeSlide(1);
    } else if (isGalleryMode && event.key === "ArrowLeft") {
      changeSlide(-1);
    }
  }
});

// INTERNSHIP 2 COUNTDOWN TIMER (April 30, 2027 at 5:00 PM)
const intern2EndDate = new Date("2027-04-30T17:00:00").getTime();

function updateIntern2Countdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const now = new Date().getTime();
  const distance = intern2EndDate - now;

  if (distance <= 0) {
    document.getElementById("intern2Countdown").innerHTML = `
      <div class="col-12">
        <span class="badge bg-success px-4 py-2 fs-6 rounded-pill">
          <i class="bi bi-rocket-takeoff-fill me-2"></i>Internship 2 Completed! Portfolio updates coming soon.
        </span>
      </div>`;
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minsEl.textContent = String(minutes).padStart(2, "0");
  secsEl.textContent = String(seconds).padStart(2, "0");
}

updateIntern2Countdown();
setInterval(updateIntern2Countdown, 1000);

// SYNC JOURNEY & REFLECTION WITH INTERNSHIP TABS + TOAST NOTIFICATIONS
let activeInternship = "intern1";

const intern1TabBtn = document.getElementById("intern1-tab");
const intern2TabBtn = document.getElementById("intern2-tab");

const journeyIntern1 = document.getElementById("journey-intern1");
const journeyIntern2 = document.getElementById("journey-intern2");
const reflectionIntern1 = document.getElementById("reflection-intern1");
const reflectionIntern2 = document.getElementById("reflection-intern2");

function switchPortfolioTabState(tabName) {
  activeInternship = tabName;
  if (tabName === "intern2") {
    journeyIntern1?.classList.add("d-none");
    journeyIntern2?.classList.remove("d-none");
    reflectionIntern1?.classList.add("d-none");
    reflectionIntern2?.classList.remove("d-none");
  } else {
    journeyIntern1?.classList.remove("d-none");
    journeyIntern2?.classList.add("d-none");
    reflectionIntern1?.classList.remove("d-none");
    reflectionIntern2?.classList.add("d-none");
  }
  AOS.refresh();
}

if (intern1TabBtn) {
  intern1TabBtn.addEventListener("shown.bs.tab", () => switchPortfolioTabState("intern1"));
}

if (intern2TabBtn) {
  intern2TabBtn.addEventListener("shown.bs.tab", () => switchPortfolioTabState("intern2"));
}

function showUnreleasedNotif(sectionLabel) {
  const toastEl = document.getElementById("unreleasedToast");
  const toastMsg = document.getElementById("unreleasedToastMsg");
  if (!toastEl || !toastMsg) return;

  toastMsg.textContent = `Internship 2 ${sectionLabel} is not yet released — placement is still ongoing!`;
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3500 });
  toast.show();
}

document.querySelector('a[href="#journey"]')?.addEventListener("click", () => {
  if (activeInternship === "intern2") {
    showUnreleasedNotif("Journey Gallery");
  }
});

document.querySelector('a[href="#reflection"]')?.addEventListener("click", () => {
  if (activeInternship === "intern2") {
    showUnreleasedNotif("Reflection");
  }
});