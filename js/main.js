document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initDestinationFilter();
  initBudgetCalculator();
  initGallerySwitcher();
  initContactForm();
  initCardThumbnails();
});

/* 1. Mobile Menu Toggle */
function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

/* 2. Destinations Live Search & Category Filter */
function initDestinationFilter() {
  const searchInput = document.getElementById('destinationSearch');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.destination-card');
  const emptyState = document.getElementById('emptyState');
  if (!cards.length) return;

  let activeCategory = 'all';

  function applyFilter() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let visibleCount = 0;

    cards.forEach((card) => {
      const category = card.dataset.category || '';
      const text = card.textContent.toLowerCase();
      const show = (activeCategory === 'all' || category === activeCategory) && (!query || text.includes(query));
      card.classList.toggle('hidden', !show);
      if (show) visibleCount += 1;
    });

    if (emptyState) emptyState.classList.toggle('hidden', visibleCount > 0);
  }

  if (searchInput) searchInput.addEventListener('input', applyFilter);

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category || 'all';
      applyFilter();
    });
  });
}

/* 3. Trip Budget Calculator */
function initBudgetCalculator() {
  const form = document.getElementById('budgetForm');
  if (!form) return;

  const travelersInput = document.getElementById('travelers');
  const daysInput = document.getElementById('days');
  const stayTierInput = document.getElementById('stayTier');
  const guideInput = document.getElementById('guideOption');
  const transportInput = document.getElementById('transportOption');

  function calculate() {
    const travelers = Math.max(1, parseInt(travelersInput.value, 10) || 1);
    const days = Math.max(1, parseInt(daysInput.value, 10) || 1);
    const stayRate = parseInt(stayTierInput.value, 10) || 0;
    const guideRate = parseInt(guideInput.value, 10) || 0;
    const transportRate = transportInput ? parseInt(transportInput.value, 10) || 0 : 0;

    const stayCost = travelers * days * stayRate;
    const dailyCost = (travelers * days * 1200) + (days * transportRate);
    const guideCost = days * guideRate;
    const total = stayCost + dailyCost + guideCost;

    document.getElementById('stayCost').textContent = `${stayCost.toLocaleString()} ETB`;
    document.getElementById('dailyCost').textContent = `${dailyCost.toLocaleString()} ETB`;
    document.getElementById('guideCost').textContent = `${guideCost.toLocaleString()} ETB`;
    document.getElementById('totalCost').textContent = `${total.toLocaleString()} ETB`;
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); calculate(); });
  [travelersInput, daysInput, stayTierInput, guideInput, transportInput]
    .filter(Boolean)
    .forEach((el) => { el.addEventListener('input', calculate); el.addEventListener('change', calculate); });

  calculate();
}

/* 4. Gallery Image & Story Switcher */
function initGallerySwitcher() {
  const mainImg = document.getElementById('galleryMainImg');
  const titleEl = document.getElementById('galleryTitle');
  const descEl = document.getElementById('galleryDesc');
  const thumbButtons = document.querySelectorAll('.thumb-btn');
  if (!mainImg || !thumbButtons.length) return;

  thumbButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      thumbButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mainImg.src = btn.dataset.img;
      mainImg.alt = btn.dataset.title || 'Highlight';
      if (titleEl) titleEl.textContent = btn.dataset.title || '';
      if (descEl) descEl.textContent = btn.dataset.desc || '';
    });
  });
}

/* 5. Contact Form Validation */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const destInput = document.getElementById('destinationSelect');
  const msgInput = document.getElementById('message');
  const successBanner = document.getElementById('formSuccess');

  function setError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.classList.toggle('input-error', Boolean(message));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const destVal = destInput.value.trim();
    const msgVal = msgInput.value.trim();

    if (nameVal.length < 3) { setError(nameInput, 'nameError', 'Enter your full name (min 3 chars).'); isValid = false; }
    else { setError(nameInput, 'nameError', ''); }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) { setError(emailInput, 'emailError', 'Enter a valid email.'); isValid = false; }
    else { setError(emailInput, 'emailError', ''); }

    if (!destVal) { setError(destInput, 'destError', 'Select a destination.'); isValid = false; }
    else { setError(destInput, 'destError', ''); }

    if (msgVal.length < 10) { setError(msgInput, 'msgError', 'Write a short message (min 10 chars).'); isValid = false; }
    else { setError(msgInput, 'msgError', ''); }

    if (isValid) {
      successBanner.textContent = `Thank you, ${nameVal}! Your inquiry for "${destVal}" has been recorded.`;
      successBanner.classList.remove('hidden');
      form.reset();
    } else {
      successBanner.classList.add('hidden');
    }
  });
}

/* 6. Per-Card 10-Image Thumbnail Switcher */
function initCardThumbnails() {
  document.querySelectorAll('.mini-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card');
      const mainImg = card.querySelector('.card-img');
      if (!mainImg) return;

      card.querySelectorAll('.mini-thumb').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mainImg.src = btn.dataset.src;
    });
  });
}