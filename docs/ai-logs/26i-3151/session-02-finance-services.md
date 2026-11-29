# FastWheels AI Engineering Session Log - 02: Car Finance & Inspection/Detailing Pages

**Project:** FastWheels (PakWheels Style Automotive Marketplace)  
**Target Files:** `pages/car-finance.html`, `pages/inspection-detailing.html`, `css/services.css`, `js/services.js`  
**Group:** SE-A_Group04  
**Student:** Qudsia Arshad  
**Student Roll No:** i263151 (Session Directory: `26i-3151`)  
**Member:** 4  
**Date:** November 2026  
**Stack:** Pure HTML5, CSS3, Vanilla JavaScript (No React, Vue, jQuery, or external libraries)

---

## 1. Objectives & Requirements

### A. Car Finance & Installments Page (`pages/car-finance.html`)
1. **Royal Blue Hero Banner:** Titled "Car Finance & Monthly Installments" with subtitle about PKR installment estimates for Islamic Ijarah and Conventional bank plans.
2. **Feature Highlights Strip:** 4-column icon grid: Top Partner Banks, Flexible Down Payment (15%–60%), 1 to 7 Years Tenure, Verified Car Valuation.
3. **Two-Column Calculator Layout:**
   - **Left Column:** Interactive calculator form with:
     - Financing Mode Tabs: "Conventional Auto Loan" and "Islamic Car Ijarah" toggle buttons.
     - Vehicle selector dropdown populated from `window.FastWheels.inventory` or manual custom price entry.
     - Vehicle Price input (PKR, min 500,000 to max 900,000,000).
     - Financing Tenure dropdown (1–7 years, default 5 years).
     - Down Payment slider (15%–60%, step 5%, live percentage and PKR pill readout).
     - Interest/Rental Rate slider (12%–24%, step 0.5%, labelled "KIBOR + Spread").
   - **Right Column (Sticky):** Live Installment Summary card showing:
     - Monthly EMI highlight box with gradient background.
     - Breakdown table: Car Price, Down Payment, Financed Amount, Tenure, Estimated Markup, Total Repayment.
     - CTA button "Book Finance Consultation" linking to `book-appointment.html?category=finance`.
     - Secondary link "Browse Financed Used Cars" to `used-cars.html`.
4. **Partner Bank Comparison Table:** Dynamically generated rows for Meezan Car Ijarah, HBL CarLoan, Bank Alfalah Auto Finance, and Dubai Islamic Auto Finance — each showing type tag (Islamic/Conventional), indicative rate, min down payment, max tenure, and live estimated monthly payment adjusted per bank's limits.
5. **Eligibility & Required Documents Section:** Three `prop-card` articles for Salaried Individuals, Business Owners, and Mandatory Vehicle Checks.
6. **CTA Banner:** "Need Help Choosing the Best Installment Plan?" linking to `book-appointment.html`.

### B. Inspection & Detailing Services Page (`pages/inspection-detailing.html`)
1. **Royal Blue Hero Banner:** Titled "Car Inspection & Detailing Services" with subtitle about 200+ Point Inspection and Pro Detailing.
2. **Feature Highlights Strip:** 4-column icon grid: 200+ Point Inspection, Digital Score Report (60 mins), 9H Ceramic Protection, Centers & Doorstep.
3. **Car Inspection Packages Grid (3 cards):**
   - Auction Sheet & Chassis Verification (PKR 3,500 / 30 mins)
   - 200+ Point Comprehensive Inspection (PKR 5,500 / 60 mins) — marked "Most Popular" with `.featured` card and `.package-badge`.
   - Pre-Purchase Doorstep Inspection (PKR 6,500 / 75 mins)
   - Each card includes feature checklist with ✓ marks and "Book" button linking to `book-appointment.html?category=inspection&service=...`.
4. **Interactive 200+ Point Checklist Breakdown:** Tabbed interface with 4 categories:
   - Engine & Transmission (4 checkpoints)
   - Body & Paint Meter (4 checkpoints)
   - Suspension & Brakes (4 checkpoints)
   - OBD-II & Hybrid (4 checkpoints)
   - Content populated dynamically by `renderChecklistCategory()` in `js/services.js`.
5. **Car Detailing & Ceramic Coating Packages Grid (3 cards):**
   - Interior Deep Clean & Steam
   - Full Showroom Restoration — marked "Best Value" with `.featured` card
   - 9H Ceramic Coating & Correction
   - **Vehicle Size Pricing Switcher:** Three mode-tab buttons (Hatchback, Sedan, SUV) that dynamically update PKR prices via `updateDetailingPrices()` using the `DETAILING_PRICING_BY_SIZE` data object (e.g., Sedan ceramic: PKR 34,000 / Interior: PKR 9,500 / Showroom: PKR 21,000).
   - Each card's "Book" link includes `data-service` attribute and updates href via JS with `vehicleType` query parameter.
6. **Service Centers Section:** 4 cards for Lahore (Gulberg III), Karachi (DHA Phase 6), Islamabad (Blue Area), and Rawalpindi (Saddar) with operating hours.
7. **CTA Banner:** "Ready to Inspect or Detail Your Car?" linking to `book-appointment.html`.

---

## 2. Technical Implementation & Viva Notes

### EMI Calculator Formula (Vanilla JavaScript)
The `computeMonthlyInstallment(principal, annualRatePct, tenureYears)` function implements the standard reducing-balance EMI formula:
```javascript
const monthlyRate = annualRatePct / 12 / 100;
const factor = Math.pow(1 + monthlyRate, months);
return (principal * monthlyRate * factor) / (factor - 1);
```
- When switching between Conventional and Islamic modes, the default rate slider adjusts (Conventional: 16.5%, Islamic: 17.2%).
- All calculations update instantly on any `input` or `change` event without page reload.

### PKR Formatting Utilities
Two shared helper functions handle Pakistan-specific currency display:
- `formatPKRShort(amount)` — Displays values in Lacs (≥1,00,000) or Crore (≥1,00,00,000) format.
- `formatPKRMonthly(amount)` — Formats rounded PKR with locale-aware comma separation.

### Partner Bank Comparison (Dynamic Table)
The `updateFinanceCalculation()` function maps over the `FINANCE_PARTNER_PLANS` array and for each bank:
1. Applies `Math.max(downPct, plan.minDownPct)` to enforce bank-specific minimum equity.
2. Applies `Math.min(tenureYears, plan.maxTenure)` to cap tenure at bank-specific limit.
3. Recalculates principal and EMI per bank, rendering a fresh `<tbody>` via template literals.
4. Tags each row with `.plan-tag-islamic` (green) or `.plan-tag-conventional` (blue).

### Inspection Checklist Tab Rendering
The `INSPECTION_CHECKLISTS` object stores 4 categories × 4 items each. `renderChecklistCategory(categoryKey)` replaces `#checklist-grid-container` innerHTML with styled `.checklist-item` cards using the category's data array.

### Detailing Vehicle Size Pricing
The `DETAILING_PRICING_BY_SIZE` object stores tiered PKR prices:
```javascript
{ hatchback: { ceramic: 28000, interior: 7500, showroom: 16500 },
  sedan:     { ceramic: 34000, interior: 9500, showroom: 21000 },
  suv:       { ceramic: 44000, interior: 12500, showroom: 27500 } }
```
Clicking a vehicle-size tab calls `updateDetailingPrices(sizeKey)` which updates the three price elements and rebuilds booking link hrefs with the `vehicleType` query parameter.

### Cross-Page Integration via Query Parameters
- Finance page "Book Finance Consultation" CTA builds: `book-appointment.html?category=finance&service=Auto+Finance+Consultation&vehicle=...`
- Inspection page "Book" buttons build: `book-appointment.html?category=inspection&service=200%2B+Point+Comprehensive`
- Detailing page "Book" buttons build: `book-appointment.html?category=detailing&service=Interior+Deep+Clean&vehicleType=Sedan`
- The Book Appointment page reads these parameters on load via `getUrlParam()` and auto-populates category, service, city, and vehicle fields.

---

## 3. CSS Architecture (services.css)

### Layered Approach
`css/services.css` loads after `css/styles.css` and uses the shared CSS custom properties (`--color-primary`, `--color-accent`, `--color-border`, `--color-surface`, `--color-text-muted`, `--color-text-main`, `--border-radius-md`, `--shadow-sm`, `--transition-fast`, etc.). New classes are added without overriding existing ones.

### Key New Component Classes
| Class | Purpose |
| :--- | :--- |
| `.services-two-col` | CSS Grid two-column layout (1.45fr + 1fr), stacks at ≤900px |
| `.service-card-panel` | White card container with border, radius, shadow |
| `.mode-tab-btn` / `.active` | Category/mode toggle buttons with royal-blue active state |
| `.emi-highlight-box` | Gradient primary-dark → primary EMI display card |
| `.package-card` / `.featured` | Service package cards with hover lift animation |
| `.package-badge` | "Most Popular" / "Best Value" absolute-positioned red badge |
| `.checklist-item` | Left-bordered inspection checkpoint card |
| `.comparison-table` | Horizontally scrollable bank comparison table |
| `.plan-tag-islamic` / `.plan-tag-conventional` | Color-coded bank type pills (green / blue) |
| `.finance-summary-sticky` | `position: sticky; top: 84px` for right-column summary |
| `.highlights-bar` / `.highlights-grid` | Feature highlights strip below hero banner |

### Responsive Breakpoints
- `@media (max-width: 900px)`: Two-column layout stacks to single column; sticky summary becomes static.
- `@media (max-width: 600px)`: Form grid stacks to single column; card panel padding reduced; EMI font scaled down.

---

## 4. Implemented File Manifest

| File | Lines | Size | Purpose |
| :--- | :--- | :--- | :--- |
| `pages/car-finance.html` | 373 | 16,761 bytes | Member 4 Page 1: PKR car installment calculator with bank comparison |
| `pages/inspection-detailing.html` | 374 | 19,294 bytes | Member 4 Page 2: Inspection & detailing packages, checklist, pricing switcher |
| `css/services.css` | 890 | ~18 KB | Page-specific CSS for all three Member 4 pages |
| `js/services.js` | 966 | 34,767 bytes | Vanilla JS: finance calculator, inspection tabs, detailing pricing, appointment engine |

---

## 5. Verification & Asset Integrity
- Verified relative paths: `../index.html`, `../css/styles.css`, `../js/main.js`, `../images/logo.jpeg` from all subpages.
- Header and footer markup matches the exact pattern in teammate's `used-cars.html` and `car-details.html`.
- All navigation links between pages use correct relative paths (`car-finance.html`, `inspection-detailing.html`, `book-appointment.html`, `used-cars.html`).
- Each page marks its own nav link with `class="nav-link active"` and `aria-current="page"`.
- Teammate files (`index.html`, `used-cars.html`, `car-details.html`, `post-ad.html`, `css/styles.css`, `js/main.js`) remain unmodified.
- All image assets in `images/` remain untouched.
