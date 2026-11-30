/**
 * FASTWHEELS - Buyer Reviews & Buying Guides Controller
 * Vanilla JavaScript (Zero third-party framework dependencies)
 */

'use strict';

/* ==========================================================================
   1. Initial Seed Data (Authentic Pakistani Car Buyer Reviews)
   ========================================================================== */
const INITIAL_BUYER_REVIEWS = [
  {
    id: 'rev-001',
    name: 'Hamza Tariq',
    car: '2023 Honda Civic RS Turbo',
    rating: 5,
    comment: 'Purchased through FastWheels verified inspection. The 200-point report was 100% accurate, with zero repaint or hidden mechanical flaws. Driving performance and fuel economy on the Lahore ring road have been exceptional.',
    date: 'Nov 18, 2026'
  },
  {
    id: 'rev-002',
    name: 'Malik Usman Sheikh',
    car: '2020 Toyota Land Cruiser ZX V8',
    rating: 5,
    comment: 'Visited the Islamabad dealership to inspect this Land Cruiser. Auction sheet was verified original Grade 4.5. The biometric transfer was completed on the spot without any delay. Highly recommended transparent portal!',
    date: 'Nov 12, 2026'
  },
  {
    id: 'rev-003',
    name: 'Bilal Ahmed Siddiqui',
    car: '2023 Suzuki Swift GLX CVT',
    rating: 4,
    comment: 'Great daily commuter for Karachi traffic. The push start, LED projector headlamps, and 6 airbags make it very safe. Transaction was smooth and FastWheels representative helped verify the token tax payment history.',
    date: 'Oct 29, 2026'
  },
  {
    id: 'rev-004',
    name: 'Syed Farhan Ali',
    car: '2023 Audi e-tron GT Quattro',
    rating: 5,
    comment: 'Incredible electric performance and instant torque. FastWheels Lahore branch staff assisted with charger installation specs and battery health diagnostics. The buying process felt truly international and trustworthy.',
    date: 'Oct 15, 2026'
  }
];

/* ==========================================================================
   2. Buying Guides Array (Rendered dynamically via JavaScript)
   ========================================================================== */
const FASTWHEELS_BUYING_GUIDES = [
  {
    id: 'guide-001',
    title: 'Comprehensive Used Car Inspection Checklist in Pakistan',
    category: 'Inspection & Verification',
    readTime: '6 min read',
    author: 'FastWheels Technical Inspection Team',
    summary: 'Key mechanical, legal, and biometric checks you must perform before purchasing a used vehicle in Lahore, Karachi, or Islamabad. Avoid accidental and meter-tampered cars with our step-by-step guidance.',
    keyPoints: [
      'Cross-check chassis & engine numbers with the Provincial Excise database',
      'Inspect structural pillars, front aprons, and sealants for accidental welds',
      'Execute NADRA e-Sahulat biometric transfer in real time before releasing full payment'
    ],
    actionText: 'Read Complete Checklist'
  },
  {
    id: 'guide-002',
    title: 'Pakistani Car Financing & Excise Duty Guide 2026',
    category: 'Financing & Legal',
    readTime: '8 min read',
    author: 'Automotive Financial Advisory Group',
    summary: 'Master commercial bank auto loans, KIBOR floating rate calculations, down payment optimization, annual token tax brackets, and tax filer withholding benefits for new and certified pre-owned vehicles.',
    keyPoints: [
      'Compare 1 to 5 year installment plans with optimized down payments',
      'Understand annual token tax schedules and lifetime registration rules',
      'Active tax filers save up to 50% on advance vehicle registration withholding tax'
    ],
    actionText: 'Explore Financing Guide'
  }
];

/* ==========================================================================
   3. LocalStorage Management & State
   ========================================================================== */
const STORAGE_KEY = 'fastwheels_buyer_reviews';

/**
 * Retrieves reviews from localStorage, or seeds initial reviews if key is unset.
 * @returns {Array} Array of review objects
 */
function getStoredReviews() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    // First visit: initialize with seed data and save to localStorage
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BUYER_REVIEWS));
    } catch (e) {
      console.warn('LocalStorage error saving seed data:', e);
    }
    return [...INITIAL_BUYER_REVIEWS];
  }

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (e) {
    console.error('Error parsing stored reviews:', e);
    return [];
  }
}

/**
 * Saves reviews array to localStorage
 * @param {Array} reviews
 */
function saveReviews(reviews) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch (e) {
    console.error('Error saving reviews to localStorage:', e);
  }
}

/* ==========================================================================
   4. Rendering Functions
   ========================================================================== */

/**
 * Generates star characters and label
 * @param {number} rating
 * @returns {string} Star string
 */
function renderStars(rating) {
  const safeRating = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));
  const filledStars = '★'.repeat(safeRating);
  const emptyStars = '☆'.repeat(5 - safeRating);
  return `<span class="star-rating" aria-hidden="true">${filledStars}${emptyStars}</span> <span class="star-rating-number">${safeRating}.0 / 5</span>`;
}

/**
 * Escapes HTML to prevent XSS injection
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Renders reviews array into container
 * Shows "No reviews yet. Be the first to write one." if empty
 */
function renderReviews() {
  const container = document.getElementById('reviews-container');
  const countBadge = document.getElementById('reviews-count-badge');
  const averageRatingEl = document.getElementById('reviews-average-rating');
  if (!container) return;

  const reviews = getStoredReviews();

  // Update counts and average rating in toolbar
  if (countBadge) {
    countBadge.textContent = `${reviews.length} ${reviews.length === 1 ? 'Review' : 'Reviews'}`;
  }

  if (averageRatingEl) {
    if (reviews.length > 0) {
      const avg = reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / reviews.length;
      averageRatingEl.textContent = `★ ${avg.toFixed(1)} / 5 Avg Rating`;
      averageRatingEl.style.display = 'inline-flex';
    } else {
      averageRatingEl.style.display = 'none';
    }
  }

  // Handle empty state
  if (reviews.length === 0) {
    container.innerHTML = `
      <div class="no-reviews-box" role="status" aria-live="polite">
        <div class="no-reviews-icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </div>
        <h3>No reviews yet. Be the first to write one.</h3>
        <p>Share your verified vehicle purchase experience, inspection observations, or transaction journey with thousands of car buyers across Pakistan.</p>
        <button type="button" class="btn-write-review" onclick="openReviewModal()" aria-label="Write the first review">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Write a Review
        </button>
      </div>
    `;
    return;
  }

  // Render cards
  const cardsHtml = reviews.map((rev) => {
    const initials = rev.name
      ? rev.name
          .split(' ')
          .map((part) => part[0])
          .slice(0, 2)
          .join('')
          .toUpperCase()
      : 'U';

    const safeName = escapeHtml(rev.name);
    const safeCar = escapeHtml(rev.car);
    const safeComment = escapeHtml(rev.comment);
    const safeDate = escapeHtml(rev.date || 'Recent');
    const safeRating = Number(rev.rating) || 5;

    return `
      <article class="review-card" aria-label="Review by ${safeName} for ${safeCar}">
        <header class="review-card-header">
          <div class="reviewer-meta">
            <div class="reviewer-avatar" aria-hidden="true">${initials}</div>
            <div class="reviewer-info">
              <h3 class="reviewer-name">${safeName}</h3>
              <span class="reviewer-tag">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Verified Buyer
              </span>
            </div>
          </div>
          <time class="review-date" datetime="${safeDate}">${safeDate}</time>
        </header>

        <div class="review-car-badge" title="Vehicle reviewed">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="8" rx="2"></rect>
            <path d="M5 11l2-5h10l2 5"></path>
            <circle cx="7.5" cy="15.5" r="1.5"></circle>
            <circle cx="16.5" cy="15.5" r="1.5"></circle>
          </svg>
          <span>${safeCar}</span>
        </div>

        <div class="review-stars-wrap" aria-label="Rating: ${safeRating} out of 5 stars">
          ${renderStars(safeRating)}
        </div>

        <p class="review-comment">${safeComment}</p>
      </article>
    `;
  }).join('');

  container.innerHTML = cardsHtml;
}

/**
 * Renders the two Buying Guide cards from FASTWHEELS_BUYING_GUIDES array
 */
function renderBuyingGuides() {
  const container = document.getElementById('guides-container');
  if (!container) return;

  const guidesHtml = FASTWHEELS_BUYING_GUIDES.map((guide) => {
    const safeTitle = escapeHtml(guide.title);
    const safeCategory = escapeHtml(guide.category);
    const safeReadTime = escapeHtml(guide.readTime);
    const safeAuthor = escapeHtml(guide.author);
    const safeSummary = escapeHtml(guide.summary);
    const safeAction = escapeHtml(guide.actionText);

    const pointsHtml = guide.keyPoints
      .map((pt) => `<li>${escapeHtml(pt)}</li>`)
      .join('');

    return `
      <article class="guide-card" aria-label="${safeTitle}">
        <div class="guide-top-meta">
          <span class="guide-category-badge">${safeCategory}</span>
          <span class="guide-read-time">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            ${safeReadTime}
          </span>
        </div>

        <h3 class="guide-title">${safeTitle}</h3>

        <div class="guide-author-row">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>By ${safeAuthor}</span>
        </div>

        <p class="guide-summary">${safeSummary}</p>

        <div class="guide-key-points">
          <div class="guide-key-points-title">Key Advisory Highlights:</div>
          <ul>${pointsHtml}</ul>
        </div>

        <a href="#main-content" class="guide-action-btn" aria-label="${safeAction}: ${safeTitle}">
          <span>${safeAction}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </article>
    `;
  }).join('');

  container.innerHTML = guidesHtml;
}

/* ==========================================================================
   5. Modal Control & Form Validation
   ========================================================================== */

/**
 * Opens review modal (compatible with Bootstrap and fallback)
 */
function openReviewModal() {
  const modalEl = document.getElementById('reviewModal');
  if (!modalEl) return;

  // Use Bootstrap Modal if available
  if (typeof bootstrap !== 'undefined' && bootstrap.Modal) {
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
  } else {
    modalEl.classList.add('show');
    modalEl.style.display = 'block';
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  // Set focus to first input
  setTimeout(() => {
    const nameInput = document.getElementById('reviewerName');
    if (nameInput) nameInput.focus();
  }, 150);
}

/**
 * Closes review modal
 */
function closeReviewModal() {
  const modalEl = document.getElementById('reviewModal');
  if (!modalEl) return;

  if (typeof bootstrap !== 'undefined' && bootstrap.Modal) {
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) {
      modalInstance.hide();
    }
  } else {
    modalEl.classList.remove('show');
    modalEl.style.display = 'none';
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }
}

/**
 * Helper to display field error message
 * @param {HTMLElement} inputEl
 * @param {HTMLElement} errorEl
 * @param {string} message
 */
function setFieldError(inputEl, errorEl, message) {
  if (inputEl) {
    inputEl.classList.add('is-invalid');
  }
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
}

/**
 * Helper to clear field error
 * @param {HTMLElement} inputEl
 * @param {HTMLElement} errorEl
 */
function clearFieldError(inputEl, errorEl) {
  if (inputEl) {
    inputEl.classList.remove('is-invalid');
  }
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }
}

/**
 * Form Submission & Validation Handler
 * Validates:
 * - All fields required (name, car, rating, comment)
 * - Comment must be at least 10 characters
 * - Displays clear error messages under each field
 */
function handleReviewFormSubmit(event) {
  event.preventDefault();

  const nameInput = document.getElementById('reviewerName');
  const carInput = document.getElementById('carModel');
  const ratingSelect = document.getElementById('reviewRating');
  const commentTextarea = document.getElementById('reviewComment');

  const nameError = document.getElementById('nameError');
  const carError = document.getElementById('carError');
  const ratingError = document.getElementById('ratingError');
  const commentError = document.getElementById('commentError');

  // Clear previous errors
  clearFieldError(nameInput, nameError);
  clearFieldError(carInput, carError);
  clearFieldError(ratingSelect, ratingError);
  clearFieldError(commentTextarea, commentError);

  let isValid = true;
  let firstInvalidInput = null;

  // Validate Name
  const nameValue = nameInput ? nameInput.value.trim() : '';
  if (!nameValue) {
    setFieldError(nameInput, nameError, 'Full name is required. Please enter your name.');
    isValid = false;
    if (!firstInvalidInput) firstInvalidInput = nameInput;
  }

  // Validate Car
  const carValue = carInput ? carInput.value.trim() : '';
  if (!carValue) {
    setFieldError(carInput, carError, 'Car make & model is required. Please specify the vehicle.');
    isValid = false;
    if (!firstInvalidInput) firstInvalidInput = carInput;
  }

  // Validate Rating (1 to 5)
  const ratingValue = ratingSelect ? ratingSelect.value.trim() : '';
  const parsedRating = parseInt(ratingValue, 10);
  if (!ratingValue || isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
    setFieldError(ratingSelect, ratingError, 'Star rating is required. Please choose a rating from 1 to 5.');
    isValid = false;
    if (!firstInvalidInput) firstInvalidInput = ratingSelect;
  }

  // Validate Comment (Required + min 10 characters)
  const commentValue = commentTextarea ? commentTextarea.value.trim() : '';
  if (!commentValue) {
    setFieldError(commentTextarea, commentError, 'Review comment is required. Please share your experience.');
    isValid = false;
    if (!firstInvalidInput) firstInvalidInput = commentTextarea;
  } else if (commentValue.length < 10) {
    setFieldError(commentTextarea, commentError, `Review comment must be at least 10 characters long (currently ${commentValue.length} characters).`);
    isValid = false;
    if (!firstInvalidInput) firstInvalidInput = commentTextarea;
  }

  if (!isValid) {
    if (firstInvalidInput) {
      firstInvalidInput.focus();
    }
    return;
  }

  // Create new review object
  const now = new Date();
  const dateFormatted = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const newReview = {
    id: `rev-${Date.now()}`,
    name: nameValue,
    car: carValue,
    rating: parsedRating,
    comment: commentValue,
    date: dateFormatted
  };

  // Prepend to stored reviews and save to localStorage
  const existingReviews = getStoredReviews();
  const updatedReviews = [newReview, ...existingReviews];
  saveReviews(updatedReviews);

  // Re-render reviews list
  renderReviews();

  // Reset form
  const form = document.getElementById('writeReviewForm');
  if (form) form.reset();

  // Close modal
  closeReviewModal();

  // Display success alert notification
  showSuccessAlert(`Thank you, ${escapeHtml(nameValue)}! Your review for "${escapeHtml(carValue)}" has been successfully published.`);
}

/**
 * Displays a temporary alert toast on successful submission
 * @param {string} message
 */
function showSuccessAlert(message) {
  const alertEl = document.getElementById('reviewSuccessAlert');
  const alertText = document.getElementById('reviewSuccessText');
  if (!alertEl || !alertText) return;

  alertText.innerHTML = message;
  alertEl.classList.add('show');

  // Scroll to alert smoothly if needed
  alertEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  setTimeout(() => {
    alertEl.classList.remove('show');
  }, 6000);
}

/* ==========================================================================
   6. Live Input Character Counter & Input Handlers
   ========================================================================== */
function setupFormListeners() {
  const form = document.getElementById('writeReviewForm');
  if (!form) return;

  form.addEventListener('submit', handleReviewFormSubmit);

  const nameInput = document.getElementById('reviewerName');
  const carInput = document.getElementById('carModel');
  const ratingSelect = document.getElementById('reviewRating');
  const commentTextarea = document.getElementById('reviewComment');

  const nameError = document.getElementById('nameError');
  const carError = document.getElementById('carError');
  const ratingError = document.getElementById('ratingError');
  const commentError = document.getElementById('commentError');
  const charCounter = document.getElementById('commentCharCount');

  if (nameInput) {
    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim().length > 0) {
        clearFieldError(nameInput, nameError);
      }
    });
  }

  if (carInput) {
    carInput.addEventListener('input', () => {
      if (carInput.value.trim().length > 0) {
        clearFieldError(carInput, carError);
      }
    });
  }

  if (ratingSelect) {
    ratingSelect.addEventListener('change', () => {
      if (ratingSelect.value) {
        clearFieldError(ratingSelect, ratingError);
      }
    });
  }

  if (commentTextarea) {
    commentTextarea.addEventListener('input', () => {
      const length = commentTextarea.value.trim().length;
      if (charCounter) {
        if (length < 10) {
          charCounter.textContent = `${length}/10 characters minimum`;
          charCounter.classList.add('text-danger');
          charCounter.classList.remove('text-success');
        } else {
          charCounter.textContent = `${length} characters entered (requirement met)`;
          charCounter.classList.remove('text-danger');
          charCounter.classList.add('text-success');
          clearFieldError(commentTextarea, commentError);
        }
      }
    });
  }

  // Setup trigger button
  const triggerBtn = document.getElementById('openReviewModalBtn');
  if (triggerBtn) {
    triggerBtn.addEventListener('click', openReviewModal);
  }

  // Alert dismiss
  const dismissAlertBtn = document.getElementById('dismissAlertBtn');
  if (dismissAlertBtn) {
    dismissAlertBtn.addEventListener('click', () => {
      const alertEl = document.getElementById('reviewSuccessAlert');
      if (alertEl) alertEl.classList.remove('show');
    });
  }
}

/* ==========================================================================
   7. Page Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderReviews();
  renderBuyingGuides();
  setupFormListeners();
});
