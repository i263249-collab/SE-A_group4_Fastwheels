/**
 * FASTWHEELS - Shared JavaScript Utilities & Vehicle Catalog
 * Group: SE-A_Group04 | Student ID: i263249 (Merged with i263000)
 * Vanilla JavaScript (Zero third-party frameworks/libraries)
 */

'use strict';

/* ==========================================================================
   1. Shared Vehicle Data Structure (Pakistani Marketplace)
   ========================================================================== */
/**
 * Authentic Pakistani vehicle listings representing cars listed across Pakistan.
 * Uses realistic specifications, pricing, cities, and relative image paths
 * pointing to images/ without modifying or deleting existing image files.
 */
const FASTWHEELS_INVENTORY = [
  {
    id: 'fw-001',
    make: 'Audi',
    model: 'e-tron GT Quattro',
    year: 2023,
    bodyType: 'Sedan',
    pricePKR: 48500000,
    priceDisplay: 'PKR 4.85 Crore',
    city: 'Lahore',
    condition: 'Used',
    mileage: '12,500 km',
    engine: '93.4 kWh Dual Permanent Magnet Electric Motors (523 bhp)',
    transmission: 'Automatic (2-Speed Rear / 1-Speed Front)',
    fuel: 'Electric',
    color: 'Daytona Gray Pearl',
    assembly: 'Imported (Germany)',
    registeredIn: 'Lahore',
    image: 'images/audi.webp',
    sliderImages: ['images/audi.webp', 'images/taycan.webp', 'images/tesla.webp'],
    badge: 'Verified',
    featured: true,
    sellerName: 'Malik Zulfiqar Autos',
    sellerPhone: '+92 300 8472910',
    sellerComments: 'First owner driven vehicle imported through authorized Audi Pakistan channel. Complete 100% genuine bumper-to-bumper original paint, ceramic coated from day one. Full FastWheels 200+ point inspection report with 9.9/10 score. Biometric transfer on spot.'
  },
  {
    id: 'fw-002',
    make: 'Toyota',
    model: 'Land Cruiser ZX V8 (URJ202)',
    year: 2020,
    bodyType: 'SUV',
    pricePKR: 49500000,
    priceDisplay: 'PKR 4.95 Crore',
    city: 'Islamabad',
    condition: 'Used',
    mileage: '38,000 km',
    engine: '4.6L 1UR-FE 32-Valve Dual VVT-i V8 (304 hp)',
    transmission: '6-Speed Super ECT Automatic with Sequential Shift',
    fuel: 'Petrol',
    color: 'Pearl White 070',
    assembly: 'Imported (Japan)',
    registeredIn: 'Islamabad',
    image: 'images/bentley.webp',
    sliderImages: ['images/bentley.webp', 'images/konisegg.webp', 'images/peugeot.webp'],
    badge: 'Inspected',
    featured: true,
    sellerName: 'Capital Car Motors',
    sellerPhone: '+92 333 5148902',
    sellerComments: 'Grade 4.5 Auction Sheet verified car imported in 2021. Features Height Control Air Suspension, Rear Entertainment Screens, 360-degree cameras, cool box, and beige Nappa leather interior. Genuine low mileage guaranteed.'
  },
  {
    id: 'fw-003',
    make: 'Honda',
    model: 'Civic RS Turbo (11th Gen)',
    year: 2023,
    bodyType: 'Sedan',
    pricePKR: 9250000,
    priceDisplay: 'PKR 92.5 Lacs',
    city: 'Lahore',
    condition: 'Used',
    mileage: '14,000 km',
    engine: '1.5L VTEC Turbocharged DOHC In-line 4-Cylinder (176 hp)',
    transmission: 'M-CVT with Steering Paddle Shifters',
    fuel: 'Petrol',
    color: 'Meteoroid Gray Metallic',
    assembly: 'Local (CKD)',
    registeredIn: 'Punjab',
    image: 'images/peugeot.webp',
    sliderImages: ['images/peugeot.webp', 'images/audi.webp', 'images/mazda.webp'],
    badge: 'Certified',
    featured: true,
    sellerName: 'Hamza Tariq (Direct Owner)',
    sellerPhone: '+92 321 4488339',
    sellerComments: 'Home driven Honda Civic RS Turbo under official company warranty. Features Honda Sensing Suite (Adaptive Cruise Control, Collision Mitigation, Lane Keep Assist). All service history maintained at Honda Point Lahore.'
  },
  {
    id: 'fw-004',
    make: 'Suzuki',
    model: 'Swift GLX CVT Top of the Line',
    year: 2023,
    bodyType: 'Hatchback',
    pricePKR: 4800000,
    priceDisplay: 'PKR 48.0 Lacs',
    city: 'Karachi',
    condition: 'Used',
    mileage: '9,200 km',
    engine: '1.2L K12M VVT 4-Cylinder DOHC (81 hp)',
    transmission: 'CVT Automatic with Sports Mode',
    fuel: 'Petrol',
    color: 'Silky Silver Metallic',
    assembly: 'Local (CKD)',
    registeredIn: 'Sindh',
    image: 'images/mazda.webp',
    sliderImages: ['images/mazda.webp', 'images/peugeot.webp', 'images/taycan.webp'],
    badge: 'Verified',
    featured: true,
    sellerName: 'DHA Premium Automobiles',
    sellerPhone: '+92 300 2319401',
    sellerComments: 'Top trim Suzuki Swift GLX CVT with 6 airbags, LED projector headlights, digital climate control, cruise control, and push-start engine. Scratchless condition, first oil change completed at Pak Suzuki dealership.'
  },
  {
    id: 'fw-005',
    make: 'Porsche',
    model: 'Taycan Turbo S Performance',
    year: 2020,
    bodyType: 'Sedan',
    pricePKR: 62000000,
    priceDisplay: 'PKR 6.20 Crore',
    city: 'Karachi',
    condition: 'Used',
    mileage: '9,800 km',
    engine: 'Dual Permanent-Magnet Synchronous Motors (750 hp overboost)',
    transmission: '2-Speed Transmission on Rear Axle',
    fuel: 'Electric',
    color: 'Carrara White Metallic',
    assembly: 'Imported (Germany)',
    registeredIn: 'Sindh',
    image: 'images/taycan.webp',
    sliderImages: ['images/taycan.webp', 'images/audi.webp', 'images/tesla.webp'],
    badge: 'Exclusive',
    featured: true,
    sellerName: 'South Coast Exotics',
    sellerPhone: '+92 301 8294022',
    sellerComments: 'Porsche Centre Lahore imported Taycan Turbo S with Porsche Ceramic Composite Brakes (PCCB), Sport Chrono package, passenger display, and Burmester 3D High-End Surround Sound System. 0-100 in 2.8 seconds.'
  },
  {
    id: 'fw-006',
    make: 'Tesla',
    model: 'Model S Plaid Tri-Motor',
    year: 2023,
    bodyType: 'Sedan',
    pricePKR: 54000000,
    priceDisplay: 'PKR 5.40 Crore',
    city: 'Islamabad',
    condition: 'Used',
    mileage: '4,100 km',
    engine: 'Tri-Motor All-Wheel Drive Platform (1,020 hp)',
    transmission: 'Single-Speed Fixed Gear Direct Drive',
    fuel: 'Electric',
    color: 'Solid Black with Full Stealth PPF',
    assembly: 'Imported (USA)',
    registeredIn: 'Islamabad',
    image: 'images/tesla.webp',
    sliderImages: ['images/tesla.webp', 'images/taycan.webp', 'images/audi.webp'],
    badge: 'Zero Meter',
    featured: true,
    sellerName: 'Blue Area EV Imports',
    sellerPhone: '+92 345 5589120',
    sellerComments: 'Fastest accelerating production sedan on earth (0-100 km/h in 1.99s). Features Yoke steering wheel, 17-inch cinematic touchscreen, Full Self-Driving (FSD) computer hardware, and mobile Tesla supercharger included.'
  },
  {
    id: 'fw-007',
    make: 'Toyota',
    model: 'Corolla Altis Grande 1.8 CVT-i',
    year: 2018,
    bodyType: 'Sedan',
    pricePKR: 5400000,
    priceDisplay: 'PKR 54.0 Lacs',
    city: 'Lahore',
    condition: 'Used',
    mileage: '58,000 km',
    engine: '1.8L 2ZR-FE 16-Valve Dual VVT-i (138 hp)',
    transmission: 'CVT-i with 7-Speed Sport Sequential Shiftmatic',
    fuel: 'Petrol',
    color: 'Super White',
    assembly: 'Local (CKD)',
    registeredIn: 'Punjab',
    image: 'images/peugeot.webp',
    sliderImages: ['images/peugeot.webp', 'images/bentley.webp', 'images/mazda.webp'],
    badge: 'Verified',
    featured: false,
    sellerName: 'Sheikh Motors Gulberg',
    sellerPhone: '+92 300 4821099',
    sellerComments: 'Maintained throughout with genuine Toyota motor oil and filter changes. Sunroof, leather upholstery, cruise control, push start, and Android navigation. 100% non-accidental with original book and file.'
  },
  {
    id: 'fw-008',
    make: 'Honda',
    model: 'City Aspire 1.5 Prosmatec',
    year: 2015,
    bodyType: 'Sedan',
    pricePKR: 3150000,
    priceDisplay: 'PKR 31.5 Lacs',
    city: 'Karachi',
    condition: 'Used',
    mileage: '84,000 km',
    engine: '1.5L SOHC 16-Valve i-VTEC (120 hp)',
    transmission: '5-Speed Prosmatec Automatic',
    fuel: 'Petrol',
    color: 'Taffeta White',
    assembly: 'Local (CKD)',
    registeredIn: 'Sindh',
    image: 'images/mazda.webp',
    sliderImages: ['images/mazda.webp', 'images/audi.webp', 'images/peugeot.webp'],
    badge: 'Inspected',
    featured: false,
    sellerName: 'Clifton Drive Wheels',
    sellerPhone: '+92 321 9920144',
    sellerComments: 'Family used Honda City Aspire with genuine alloy wheels, built-in navigation, leather seats, and chill AC. Tax paid up to June 2026. Very economical fuel consumption of 14-16 km/L in city.'
  },
  {
    id: 'fw-009',
    make: 'Suzuki',
    model: 'Cultus VXL Dual Airbags',
    year: 2018,
    bodyType: 'Hatchback',
    pricePKR: 2650000,
    priceDisplay: 'PKR 26.5 Lacs',
    city: 'Islamabad',
    condition: 'Used',
    mileage: '62,000 km',
    engine: '1.0L K10B 3-Cylinder DOHC 12-Valve (67 hp)',
    transmission: '5-Speed Manual',
    fuel: 'Petrol',
    color: 'Graphite Gray Metallic',
    assembly: 'Local (CKD)',
    registeredIn: 'Islamabad',
    image: 'images/audi.webp',
    sliderImages: ['images/audi.webp', 'images/mazda.webp', 'images/peugeot.webp'],
    badge: 'Verified',
    featured: false,
    sellerName: 'Rawal Auto Deals',
    sellerPhone: '+92 333 5819033',
    sellerComments: 'Extremely clean and fuel-efficient hatchback giving 18+ km/L on Islamabad highway. Power windows, power steering, ABS brakes, and keyless entry. Original number plates and return file available.'
  },
  {
    id: 'fw-010',
    make: 'Koenigsegg',
    model: 'Jesko Absolut Hypercar',
    year: 2023,
    bodyType: 'Coupe',
    pricePKR: 850000000,
    priceDisplay: 'PKR 85.0 Crore',
    city: 'Karachi',
    condition: 'New',
    mileage: '150 km',
    engine: '5.0L Twin-Turbo Flat-Plane V8 (1,600 bhp on E85)',
    transmission: '9-Speed LST (Light Speed Transmission)',
    fuel: 'Petrol',
    color: 'Liquid Silver with Carbon Accents',
    assembly: 'Imported (Sweden)',
    registeredIn: 'Customs Cleared',
    image: 'images/konisegg.webp',
    sliderImages: ['images/konisegg.webp', 'images/bentley.webp', 'images/taycan.webp'],
    badge: 'Exclusive',
    featured: true,
    sellerName: 'Elite Motors Pakistan',
    sellerPhone: '+92 300 9999888',
    sellerComments: 'Pristine collectors vehicle with zero track use. Active aerodynamics with carbon fiber body panels and Autoskin automated dihedral synchro-helix doors. FastWheels Verified Exclusive Certificate.'
  },
  {
    id: 'fw-011',
    make: 'Bentley',
    model: 'Continental GT V8',
    year: 2022,
    bodyType: 'Coupe',
    pricePKR: 115000000,
    priceDisplay: 'PKR 11.50 Crore',
    city: 'Islamabad',
    condition: 'Used',
    mileage: '8,200 km',
    engine: '4.0L Twin-Turbocharged V8 (542 bhp)',
    transmission: '8-Speed Dual-Clutch Automatic',
    fuel: 'Petrol',
    color: 'Sequin Blue Metallic',
    assembly: 'Imported (UK)',
    registeredIn: 'Islamabad',
    image: 'images/bentley.webp',
    sliderImages: ['images/bentley.webp', 'images/audi.webp', 'images/taycan.webp'],
    badge: 'Featured',
    featured: false,
    sellerName: 'Margalla Luxury Motors',
    sellerPhone: '+92 300 5192044',
    sellerComments: 'Low-mileage grand tourer with rotating Bentley display, diamond-quilted hides, and full service records.'
  },
  {
    id: 'fw-012',
    make: 'Mazda',
    model: 'RX-Vision Concept Edition',
    year: 2023,
    bodyType: 'Coupe',
    pricePKR: 32000000,
    priceDisplay: 'PKR 3.20 Crore',
    city: 'Lahore',
    condition: 'Used',
    mileage: '5,400 km',
    engine: 'SKYACTIV-R Next-Generation Rotary Turbo',
    transmission: '6-Speed Manual',
    fuel: 'Rotary Turbo',
    color: 'Soul Red Crystal Metallic',
    assembly: 'Imported (Japan)',
    registeredIn: 'Lahore',
    image: 'images/mazda.webp',
    sliderImages: ['images/mazda.webp', 'images/peugeot.webp', 'images/audi.webp'],
    badge: 'Rare',
    featured: false,
    sellerName: 'Model Town Enthusiast Garage',
    sellerPhone: '+92 321 8401922',
    sellerComments: 'Enthusiast-maintained collector coupe with Kodo design styling and crisp manual shifter.'
  },
  {
    id: 'fw-013',
    make: 'Peugeot',
    model: '508 GT Fastback',
    year: 2023,
    bodyType: 'Sedan',
    pricePKR: 18500000,
    priceDisplay: 'PKR 1.85 Crore',
    city: 'Islamabad',
    condition: 'New',
    mileage: '1,200 km',
    engine: '1.6L Turbocharged Plug-In Hybrid',
    transmission: '8-Speed Automatic',
    fuel: 'Hybrid',
    color: 'Celebes Blue',
    assembly: 'Imported (France)',
    registeredIn: 'Islamabad',
    image: 'images/peugeot.webp',
    sliderImages: ['images/peugeot.webp', 'images/audi.webp', 'images/mazda.webp'],
    badge: 'Official Dealer',
    featured: false,
    sellerName: 'Lucky Motor Showroom',
    sellerPhone: '+92 302 5081900',
    sellerComments: 'Dealer demo/showroom fastback featuring i-Cockpit digital cluster, frameless doors, and night vision.'
  }
];

/* ==========================================================================
   2. Favorites Management & Formatting / Filtering Helpers
   ========================================================================== */
function getFavorites() {
  try {
    const stored = localStorage.getItem('fastwheels_favorites');
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

function isCarFavorited(carId) {
  return getFavorites().includes(carId);
}

function toggleCarFavorite(carId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  let favs = getFavorites();
  if (favs.includes(carId)) {
    favs = favs.filter(id => id !== carId);
  } else {
    favs.push(carId);
  }
  try {
    localStorage.setItem('fastwheels_favorites', JSON.stringify(favs));
  } catch (e) {}

  const btns = document.querySelectorAll(`.btn-favorite[data-id="${carId}"]`);
  btns.forEach(btn => {
    const active = favs.includes(carId);
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-label', active ? 'Remove from favorites' : 'Add to favorites');
    btn.innerHTML = active ? '♥' : '♡';
  });
}

function formatPKR(amount) {
  if (amount >= 10000000) {
    return `PKR ${(amount / 10000000).toFixed(2)} Crore`;
  }
  if (amount >= 100000) {
    return `PKR ${(amount / 100000).toFixed(2)} Lacs`;
  }
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

function filterInventory(criteria = {}) {
  return FASTWHEELS_INVENTORY.filter(car => {
    if (criteria.make && criteria.make !== 'All' && car.make.toLowerCase() !== criteria.make.toLowerCase()) {
      return false;
    }
    if (criteria.city && criteria.city !== 'All' && car.city.toLowerCase() !== criteria.city.toLowerCase()) {
      return false;
    }
    if (criteria.condition && criteria.condition !== 'All' && car.condition.toLowerCase() !== criteria.condition.toLowerCase()) {
      return false;
    }
    if (criteria.maxPrice && car.pricePKR > Number(criteria.maxPrice)) {
      return false;
    }
    return true;
  });
}

/* ==========================================================================
   3. DOM & Interaction Initializers
   ========================================================================== */
function initMobileNavigation() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (!toggleBtn || !mainNav) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mainNav.classList.toggle('is-open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
      mainNav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      mainNav.classList.contains('is-open') &&
      !mainNav.contains(e.target) &&
      !toggleBtn.contains(e.target)
    ) {
      mainNav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

function initSearchTabs() {
  const tabButtons = document.querySelectorAll('.search-tab-btn');
  const conditionInput = document.getElementById('search-condition');

  if (!tabButtons.length) return;

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      tabButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      const tabCategory = button.getAttribute('data-tab');
      if (conditionInput && tabCategory) {
        conditionInput.value = tabCategory;
      }
    });
  });
}

function createCarCardHTML(car) {
  const fav = isCarFavorited(car.id);
  const detailsHref = window.location.pathname.includes('/pages/')
    ? `car-details.html?id=${car.id}`
    : `pages/car-details.html?id=${car.id}`;

  return `
    <article class="car-card" data-id="${car.id}">
      <div class="car-card-media">
        <img src="${car.image}" alt="${car.year} ${car.make} ${car.model}" class="car-card-img" loading="lazy">
        <span class="car-card-tag">${car.badge}</span>
        <button type="button" class="btn-favorite ${fav ? 'active' : ''}" data-id="${car.id}" onclick="window.FastWheels.toggleCarFavorite('${car.id}', event)" aria-label="${fav ? 'Remove from favorites' : 'Add to favorites'}">${fav ? '♥' : '♡'}</button>
      </div>
      <div class="car-card-body">
        <h3 class="car-card-title">${car.year} ${car.make} ${car.model}</h3>
        <div class="car-card-price">${car.priceDisplay}</div>
        <div class="car-card-location">
          <span>📍</span> ${car.city} &bull; ${car.condition}${car.bodyType ? ` &bull; ${car.bodyType}` : ''}
        </div>
        <div class="car-card-specs">
          <div class="car-card-spec-item">
            <span>${car.mileage}</span>
            <span>Mileage</span>
          </div>
          <div class="car-card-spec-item">
            <span>${car.fuel}</span>
            <span>Fuel</span>
          </div>
          <div class="car-card-spec-item">
            <span>${car.transmission.split(' ')[0]}</span>
            <span>Gear</span>
          </div>
        </div>
      </div>
      <div class="car-card-actions">
        <a href="${detailsHref}" class="btn-card btn-card-primary">View Details</a>
      </div>
    </article>
  `;
}

function renderCarListings(cars) {
  const container = document.getElementById('featured-cars-container');
  if (!container) return;

  if (!cars.length) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 2rem; background: #fff; border-radius: 8px;">
        <p style="font-weight: 600; color: var(--color-primary);">No vehicles match your search criteria.</p>
        <p style="color: var(--color-text-muted); font-size: 0.9rem;">Try selecting "All" or adjusting your price filters.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = cars.map(car => createCarCardHTML(car)).join('');
}

function viewCarDetails(carId) {
  const car = FASTWHEELS_INVENTORY.find(item => item.id === carId);
  if (!car) return;
  const detailsHref = window.location.pathname.includes('/pages/')
    ? `car-details.html?id=${car.id}`
    : `pages/car-details.html?id=${car.id}`;
  window.location.href = detailsHref;
}

function contactSeller(carId) {
  const car = FASTWHEELS_INVENTORY.find(item => item.id === carId);
  if (!car) return;
  const info = car.sellerName
    ? `${car.sellerName} (${car.sellerPhone || 'Verified Seller'})`
    : `verified seller in ${car.city}`;
  alert(`FastWheels SafeConnect:\nConnecting you with ${info} for ${car.year} ${car.make} ${car.model}.`);
}

/* ==========================================================================
   4. Initialize on DOM Ready
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  initSearchTabs();
});

window.FastWheels = {
  inventory: FASTWHEELS_INVENTORY,
  getFavorites,
  isCarFavorited,
  toggleCarFavorite,
  filterInventory,
  formatPKR,
  renderCarListings,
  viewCarDetails,
  contactSeller
};