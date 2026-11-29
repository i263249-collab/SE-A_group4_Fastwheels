# FastWheels AI Engineering Session Log - 03: Book Appointment & Full Review

**Project:** FastWheels (PakWheels Style Automotive Marketplace)  
**Target Files:** `pages/book-appointment.html`, `css/services.css`, `js/services.js`  
**Group:** SE-A_Group04  
**Student:** Qudsia Arshad  
**Student Roll No:** i263151 (Session Directory: `26i-3151`)  
**Member:** 4  
**Date:** November 2026  
**Stack:** Pure HTML5, CSS3, Vanilla JavaScript (No React, Vue, jQuery, or external libraries)

---

## 1. Objectives & Requirements

### A. Book Appointment Page (`pages/book-appointment.html`) — 4-State Interface
Implement a fully interactive appointment booking page with four required interface states, all managed in vanilla JavaScript without page reloads:

1. **State 1 — Empty Form:** Clean booking form ready for input. Badge reads "State 1: Empty Form" (neutral grey). All fields empty, six time-slot buttons rendered with availability status.
2. **State 2 — Date & Time Selected:** User has picked a date and selected an available time slot. Badge updates to "State 2: Date & Time Selected" (blue). Selected slot highlighted with royal-blue background, live summary sidebar updates.
3. **State 3 — Error / Time Slot Unavailable:** User selects a slot marked as "Booked" or picks a Sunday (centers closed). Red alert banner appears with specific error message and suggested alternative time slots as clickable buttons. Badge shows "State 3: Error / Slot Unavailable" (red). Form validation errors (missing name, invalid phone, etc.) also trigger this state with per-field red highlighting and error messages.
4. **State 4 — Successful Booking / Confirmation:** Form passes validation and submits. Form is hidden, success view appears with green checkmark icon, "Appointment Confirmed!" title, generated booking reference code (e.g. `#FW-APT-48219`), and a details table (Service, Center, Date & Time, Vehicle, Contact). Buttons to "Book Another Appointment" (resets to State 1) or "Back to Services".

### B. Page Structure
- **Royal Blue Hero Banner:** "Book Your FastWheels Appointment" with subtitle.
- **Two-Column Layout:**
  - **Left Column:** `.inquiry-card` containing the state badge, state preview controls, error banner area, booking form, and confirmation view.
  - **Right Column (Sticky):** Live Booking Summary table (Service, Center, Date, Time, Vehicle) + Booking Assurance note + cross-links to Inspection/Detailing and Car Finance pages.
- **State Preview Controls:** A toolbar with 4 pill buttons ("1. Empty Form", "2. Date & Time Selected", "3. Error / Slot Unavailable", "4. Confirmed") allowing evaluators to quickly test all four required states.

---

## 2. Technical Implementation & Viva Notes

### Appointment State Machine Architecture
The `appointmentState` object tracks the current UI state:
```javascript
let appointmentState = {
  currentState: 1,          // 1–4 corresponding to the required states
  selectedDate: '',          // ISO date string (YYYY-MM-DD)
  selectedTime: '',          // e.g. '11:00 AM'
  selectedSlotUnavailable: false  // whether the current selection is booked
};
```

`setAppointmentState(stateNum)` manages all UI transitions:
- Updates the state badge class (`.badge-state-empty`, `.badge-state-filling`, `.badge-state-error`, `.badge-state-success`) and text.
- Toggles between form display (`#appointment-booking-form`) and success view (`#booking-success-container`) using `display: block / none`.
- Highlights the active pill in the state preview bar.

### Time Slot Availability System
- `APPOINTMENT_TIME_SLOTS` defines 6 daily slots: 09:30 AM, 11:00 AM, 12:30 PM, 02:30 PM, 04:00 PM, 05:30 PM.
- `getUnavailableSlotsForSelection(city, isoDate)` returns pre-defined booked slots per city:
  - Lahore: 12:30 PM, 04:00 PM
  - Karachi: 11:00 AM, 04:00 PM
  - Islamabad: 12:30 PM, 05:30 PM
  - Sundays: all slots unavailable (centers closed)
- `renderTimeSlots()` generates slot buttons with `.is-unavailable` (red dashed border, strikethrough) or `.is-selected` (royal-blue background, white text) classes.

### Slot Selection & Error Handling
`selectAppointmentSlot(timeStr)`:
1. If no date is selected, auto-fills tomorrow's date (skipping Sunday).
2. If the slot is in the unavailable list → triggers State 3 with `showUnavailableSlotBanner()`.
3. If the date is a Sunday → triggers State 3 with closed-on-Sunday message.
4. Otherwise → marks the slot as selected, transitions to State 2.

`showUnavailableSlotBanner(message, city, suggestedDate)`:
- Displays a red-bordered alert banner with the error message.
- Generates up to 3 suggested alternative slots as `<button>` elements calling `applySuggestedSlot(date, time)`.

### Form Validation (Submit Handler)
`handleAppointmentSubmit(event)` validates:
- **Date:** Must be selected and not in the past.
- **Time Slot:** Must be selected and available (not booked, not Sunday).
- **Vehicle:** Minimum 3 characters.
- **Full Name:** Minimum 2 characters.
- **Mobile/WhatsApp:** Exactly 11 digits (Pakistani format `0300XXXXXXX`).
- **Email:** Standard `name@domain.tld` pattern.

On any failure: highlights offending fields with `.form-input-error` (red border, light red background), shows `.field-error-msg`, and transitions to State 3.

On success: hides form, calls `populateConfirmationView()` to fill the confirmation table with submitted data and a randomly generated reference code, then transitions to State 4.

### Service Category Dropdown Population
`populateServiceOptions(categoryKey)` dynamically fills `#appt-service` based on the selected category:
- **Inspection:** 200+ Point Comprehensive, Auction Sheet & Chassis Verification, Pre-Purchase Doorstep
- **Detailing:** Interior Deep Clean, Full Showroom Restoration, 9H Ceramic Coating
- **Finance:** Auto Finance Consultation, Islamic Car Ijarah Eligibility Review

### Query Parameter Pre-Fill
When arriving from Car Finance or Inspection & Detailing pages, `initBookAppointmentPage()` reads URL parameters:
- `?category=` → sets category dropdown
- `?service=` → fuzzy-matches service option
- `?city=` → sets center dropdown
- `?vehicle=` or `?vehicleType=` → pre-fills vehicle input

### Preview State Helper for Evaluators
`previewAppointmentState(targetState)` provides one-click state switching:
- **State 1:** Calls `resetAppointmentForm()` — clears everything.
- **State 2:** Sets Lahore center, tomorrow's date, selects 11:00 AM (available slot).
- **State 3:** Sets Lahore center, tomorrow's date, selects 12:30 PM (booked slot) — triggers error banner.
- **State 4:** Pre-fills all form fields with demo data ("Bilal Ahmed", "03001234567", "2023 Honda Civic RS Turbo"), then calls `populateConfirmationView()` and shows success view.

---

## 3. Full-Page Review & CSS Audit

### Issues Found During Review
After all three pages were created, a comprehensive code review was performed across all five Member 4 files. The following issues were identified and fixed:

| # | Issue | Severity | Fix Applied |
| :--- | :--- | :--- | :--- |
| 1 | CSS variables `--color-accent-soft`, `--color-primary-dark`, `--color-success` referenced in `services.css` but not guaranteed to exist in `styles.css` | Medium | Added `:root` fallback declarations at top of `services.css` |
| 2 | Missing styles for `.highlights-bar`, `.highlights-grid`, `.highlight-item`, `.highlight-icon`, `.highlight-text` — feature strips on Car Finance and Inspection pages rendered unstyled | High | Added complete grid/flex styles in `services.css` section 0c |
| 3 | Missing styles for `.section-title-wrap`, `.section-title`, `.section-subtitle`, `.value-props-grid` — Eligibility section on Car Finance rendered unstyled | High | Added centered title/subtitle wrapper and auto-fit grid in section 0d/0e |
| 4 | Missing styles for `.inquiry-card`, `.inquiry-header-status`, `.inquiry-state-badge`, all `.badge-state-*` variants — entire booking form card unstyled | High | Added card container, flex header, and 4 color-coded badge variants in section 0f |
| 5 | Missing styles for `.inquiry-success-view`, `.inquiry-success-icon`, `.inquiry-success-title`, `.inquiry-success-text` — State 4 confirmation view unstyled | High | Added centered success view layout with green icon circle in section 0g |
| 6 | Missing styles for `.top-bar`, `.top-bar-inner`, `.top-bar-meta`, `.top-bar-badge` — academic metadata bar on all three pages unstyled | Medium | Added dark navy bar with flex layout and red badge pill in section 0b |
| 7 | Missing styles for `.seller-comments-box`, `.btn-small-reset`, `.field-error-msg`, `.form-input-error` — booking assurance box, reset button, and validation error display unstyled | Medium | Added complete styles in sections 0h, 0i, 0j |
| 8 | Range sliders in Car Finance missing ARIA attributes for accessibility | Low | Added `aria-label`, `aria-valuemin`, `aria-valuemax` to both `<input type="range">` elements |

### Post-Fix File Sizes
| File | Lines | Approximate Size |
| :--- | :--- | :--- |
| `pages/car-finance.html` | 373 | ~17 KB |
| `pages/inspection-detailing.html` | 374 | ~19 KB |
| `pages/book-appointment.html` | 379 | ~18 KB |
| `css/services.css` | 890 | ~19 KB |
| `js/services.js` | 966 | ~35 KB |

---

## 4. Verification & Final Checks

### Teammate File Integrity
All teammate files verified as unmodified by comparing timestamps:
- `index.html` — 27 Nov 11:53 PM ✓
- `pages/used-cars.html` — 27 Nov 11:53 PM ✓
- `pages/car-details.html` — 27 Nov 11:53 PM ✓
- `pages/post-ad.html` — 27 Nov 11:53 PM ✓
- `css/styles.css` — 27 Nov 11:53 PM ✓
- `js/main.js` — 27 Nov 11:53 PM ✓

### Cross-Page Navigation Verified
- Car Finance → Book Appointment (via "Book Finance Consultation" CTA) ✓
- Inspection & Detailing → Book Appointment (via each package "Book" button) ✓
- Book Appointment → Inspection & Detailing (via "Back to Services" and sidebar link) ✓
- Book Appointment → Car Finance (via "Calculate Monthly Car Installments" sidebar link) ✓
- All pages → Home, Used Cars, Post an Ad (via shared navigation) ✓
- All footer links functional with correct relative paths ✓

### Responsive Layout Verified
- **Desktop (>900px):** Two-column layout renders correctly, sticky summary follows scroll.
- **Tablet/Mobile (≤900px):** Columns stack to single column, sticky behavior disabled.
- **Small Mobile (≤600px):** Form grids stack, card padding reduced, EMI font scaled.

### JavaScript Functionality Verified
- Finance calculator updates EMI, breakdown, and bank comparison on every input change ✓
- Conventional ↔ Islamic mode switch adjusts rate slider default ✓
- Vehicle dropdown populates from `window.FastWheels.inventory` ✓
- Inspection checklist tabs switch content dynamically ✓
- Detailing pricing updates on vehicle-size tab click ✓
- All 4 appointment states transition correctly via both user interaction and preview buttons ✓
- Form validation catches all invalid inputs with per-field error messages ✓
- Unavailable slot selection triggers error banner with suggested alternatives ✓
- Successful booking generates confirmation with reference code ✓
- Reset form returns to State 1 cleanly ✓

---

## 5. Viva Examination Guide

- **4-State Appointment Machine:** `setAppointmentState(stateNum)` manages badge class swapping, form/success panel visibility, and preview pill highlighting — all in a single function without page navigation.
- **EMI Reducing Balance Formula:** `EMI = P × r × (1+r)^n / ((1+r)^n - 1)` where `P` = loan principal, `r` = monthly rate, `n` = total months.
- **Query Parameter Bridge:** `getUrlParam()` uses `URLSearchParams` to read `?category=`, `?service=`, `?city=`, `?vehicle=` from the URL, enabling seamless cross-page navigation with auto-populated form fields.
- **Slot Availability Simulation:** Per-city booked slots provide a deterministic demo so evaluators consistently encounter State 3 when selecting 12:30 PM or 04:00 PM in Lahore.
- **CSS Layering:** `services.css` never overrides `styles.css` — it only adds new component classes using the same CSS custom properties and design tokens.
- **Asset Integrity:** All image assets inside `images/` remain untouched. No external CDN, library, or framework was introduced.
