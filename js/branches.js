/**
 * FASTWHEELS - Dealership Branches Controller
 * Vanilla JavaScript (No third-party libraries required)
 */

'use strict';

/**
 * Dealership Branches Data Array (Realistic Pakistani Dealerships)
 * All branches feature opening hours: 9:00 AM - 9:00 PM
 */
const FASTWHEELS_BRANCHES = [
  {
    id: 'br-isb-01',
    name: 'FastWheels Blue Area Flagship',
    city: 'Islamabad',
    address: 'Plot 14, Jinnah Avenue, Blue Area, Islamabad',
    phone: '+92 51 2801122',
    phoneRaw: '+92512801122',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'FastWheels Blue Area Jinnah Avenue Islamabad',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Plot+14+Jinnah+Avenue+Blue+Area+Islamabad'
  },
  {
    id: 'br-isb-02',
    name: 'FastWheels DHA Phase 2 Hub',
    city: 'Islamabad',
    address: 'Sector A, Main Boulevard, DHA Phase 2, Islamabad',
    phone: '+92 51 5173344',
    phoneRaw: '+92515173344',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'Main Boulevard DHA Phase 2 Islamabad',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sector+A+Main+Boulevard+DHA+Phase+2+Islamabad'
  },
  {
    id: 'br-isb-03',
    name: 'FastWheels I-9 Auto Center',
    city: 'Islamabad',
    address: 'Plot 48, Street 7, Sector I-9/2 Industrial Area, Islamabad',
    phone: '+92 51 4435577',
    phoneRaw: '+92514435577',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'Sector I-9/2 Industrial Area Islamabad',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sector+I-9+2+Industrial+Area+Islamabad'
  },
  {
    id: 'br-lhr-01',
    name: 'FastWheels Gulberg Executive Center',
    city: 'Lahore',
    address: '42-A, Main Boulevard, Gulberg III, Lahore',
    phone: '+92 42 35789100',
    phoneRaw: '+924235789100',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'Main Boulevard Gulberg III Lahore',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=42-A+Main+Boulevard+Gulberg+III+Lahore'
  },
  {
    id: 'br-lhr-02',
    name: 'FastWheels DHA Phase 5 Pavilion',
    city: 'Lahore',
    address: 'Plaza 88, Commercial Broadway, DHA Phase 5, Lahore',
    phone: '+92 42 37189055',
    phoneRaw: '+924237189055',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'Commercial Broadway DHA Phase 5 Lahore',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Commercial+Broadway+DHA+Phase+5+Lahore'
  },
  {
    id: 'br-lhr-03',
    name: 'FastWheels Johar Town Megastore',
    city: 'Lahore',
    address: 'Abdul Haque Road, Near Shaukat Khanum, Johar Town, Lahore',
    phone: '+92 42 35312244',
    phoneRaw: '+924235312244',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'Abdul Haque Road Johar Town Lahore',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Abdul+Haque+Road+Johar+Town+Lahore'
  },
  {
    id: 'br-khi-01',
    name: 'FastWheels Clifton Waterfront Experience',
    city: 'Karachi',
    address: 'Block 4, Marine Promenade, Clifton, Karachi',
    phone: '+92 21 35876611',
    phoneRaw: '+922135876611',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'Marine Promenade Clifton Block 4 Karachi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Block+4+Clifton+Karachi'
  },
  {
    id: 'br-khi-02',
    name: 'FastWheels Shahrah-e-Faisal Center',
    city: 'Karachi',
    address: 'Business Avenue, Main Shahrah-e-Faisal, PECHS Block 6, Karachi',
    phone: '+92 21 34329900',
    phoneRaw: '+922134329900',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'Main Shahrah-e-Faisal PECHS Block 6 Karachi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Main+Shahrah-e-Faisal+PECHS+Block+6+Karachi'
  },
  {
    id: 'br-khi-03',
    name: 'FastWheels DHA Phase 6 Hub',
    city: 'Karachi',
    address: 'Khayaban-e-Shahbaz, Phase 6, DHA, Karachi',
    phone: '+92 21 35241188',
    phoneRaw: '+922135241188',
    hours: '9:00 AM - 9:00 PM',
    mapsQuery: 'Khayaban-e-Shahbaz DHA Phase 6 Karachi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Khayaban-e-Shahbaz+DHA+Phase+6+Karachi'
  }
];

/**
 * SVG Icons Helper
 */
const ICONS = {
  location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  directions: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>`
};

/**
 * Return appropriate city CSS class for badge
 */
function getCityPillClass(city) {
  const c = city.toLowerCase();
  if (c === 'islamabad') return 'city-islamabad';
  if (c === 'lahore') return 'city-lahore';
  if (c === 'karachi') return 'city-karachi';
  return '';
}

/**
 * Render Branch Cards or "No branches found"
 */
function renderBranches(branches) {
  const container = document.getElementById('branches-container');
  const countBadge = document.getElementById('branches-count');

  if (!container) return;

  // Update count badge
  if (countBadge) {
    countBadge.textContent = branches.length;
  }

  // Handle empty state
  if (!branches || branches.length === 0) {
    container.innerHTML = `
      <div class="no-branches-container" role="status" aria-live="polite">
        <div class="no-branches-icon" aria-hidden="true">📍</div>
        <h3 class="no-branches-title">No branches found</h3>
        <p class="no-branches-text">
          We could not find any FastWheels dealership branches matching your selected filter. Please select another city or view all branches.
        </p>
        <button type="button" class="btn-reset-filter" onclick="resetCityFilter()">
          <span>Show All Branches</span>
        </button>
      </div>
    `;
    return;
  }

  // Render cards
  container.innerHTML = branches.map(branch => `
    <article class="branch-card" data-city="${branch.city}">
      <div class="branch-card-header">
        <h2 class="branch-name">${branch.name}</h2>
        <span class="branch-city-pill ${getCityPillClass(branch.city)}">${branch.city}</span>
      </div>

      <div class="branch-card-body">
        <div class="branch-info-row">
          <div class="branch-icon" title="Address">${ICONS.location}</div>
          <div class="branch-info-text">
            <span class="branch-info-label">Address</span>
            <span>${branch.address}</span>
          </div>
        </div>

        <div class="branch-info-row">
          <div class="branch-icon" title="Phone">${ICONS.phone}</div>
          <div class="branch-info-text">
            <span class="branch-info-label">Phone</span>
            <a href="tel:${branch.phoneRaw}" class="branch-phone-link" aria-label="Call ${branch.name} at ${branch.phone}">${branch.phone}</a>
          </div>
        </div>

        <div class="branch-info-row">
          <div class="branch-icon" title="Opening Hours">${ICONS.clock}</div>
          <div class="branch-info-text">
            <span class="branch-info-label">Opening Hours</span>
            <span class="branch-hours-highlight">${branch.hours}</span>
          </div>
        </div>
      </div>

      <div class="branch-card-footer">
        <a href="${branch.mapsUrl}" 
           target="_blank" 
           rel="noopener noreferrer" 
           class="btn-directions" 
           aria-label="Get directions to ${branch.name} on Google Maps (opens in a new tab)">
          ${ICONS.directions}
          <span>Get Directions</span>
        </a>
      </div>
    </article>
  `).join('');
}

/**
 * Filter branches by selected city
 */
function filterBranchesByCity(selectedCity) {
  if (!selectedCity || selectedCity === 'All') {
    renderBranches(FASTWHEELS_BRANCHES);
  } else {
    const filtered = FASTWHEELS_BRANCHES.filter(
      b => b.city.toLowerCase() === selectedCity.toLowerCase()
    );
    renderBranches(filtered);
  }
}

/**
 * Reset filter to "All"
 */
function resetCityFilter() {
  const citySelect = document.getElementById('city-filter');
  if (citySelect) {
    citySelect.value = 'All';
    filterBranchesByCity('All');
    citySelect.focus();
  }
}

/**
 * Initialize on DOM Content Loaded
 */
document.addEventListener('DOMContentLoaded', () => {
  const citySelect = document.getElementById('city-filter');

  // Check URL query parameters (e.g. ?city=Lahore)
  const urlParams = new URLSearchParams(window.location.search);
  const cityParam = urlParams.get('city');

  let initialCity = 'All';
  if (cityParam) {
    const validCities = ['islamabad', 'lahore', 'karachi'];
    const matched = validCities.find(c => c === cityParam.toLowerCase());
    if (matched) {
      // Capitalize properly
      if (matched === 'islamabad') initialCity = 'Islamabad';
      if (matched === 'lahore') initialCity = 'Lahore';
      if (matched === 'karachi') initialCity = 'Karachi';
    }
  }

  if (citySelect) {
    citySelect.value = initialCity;
    citySelect.addEventListener('change', (e) => {
      filterBranchesByCity(e.target.value);
    });
  }

  // Initial render
  filterBranchesByCity(initialCity);
});

// Export functions to window for inline button handlers
window.FastWheelsBranches = {
  branches: FASTWHEELS_BRANCHES,
  renderBranches,
  filterBranchesByCity,
  resetCityFilter
};
