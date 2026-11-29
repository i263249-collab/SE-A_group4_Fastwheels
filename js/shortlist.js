/**
 * FASTWHEELS - Saved Shortlist Controller
 * Vanilla JavaScript (Zero third-party frameworks)
 * Manages shortlist persistence in localStorage, 3-car limit, undo removal,
 * total price calculation in PKR, and comparison functionality.
 */

'use strict';

(function () {
  /* --------------------------------------------------------------------------
     1. Constants & Fallback Data (6 Realistic Pakistani Cars)
     -------------------------------------------------------------------------- */
  const STORAGE_KEY = 'fastwheels_shortlist';
  const MAX_SHORTLIST_ITEMS = 3;

  /**
   * Fallback dataset of 6 realistic Pakistani vehicles if js/main.js is not loaded.
   * All prices are in PKR with genuine Pakistani automotive market specs.
   */
  const FALLBACK_CARS = [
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
      engine: '93.4 kWh Dual Motors (523 bhp)',
      transmission: 'Automatic',
      fuel: 'Electric',
      image: 'images/audi.webp',
      badge: 'Verified'
    },
    {
      id: 'fw-002',
      make: 'Toyota',
      model: 'Land Cruiser ZX V8',
      year: 2020,
      bodyType: 'SUV',
      pricePKR: 49500000,
      priceDisplay: 'PKR 4.95 Crore',
      city: 'Islamabad',
      condition: 'Used',
      mileage: '38,000 km',
      engine: '4.6L V8 32-Valve Dual VVT-i',
      transmission: '6-Speed Automatic',
      fuel: 'Petrol',
      image: 'images/bentley.webp',
      badge: 'Inspected'
    },
    {
      id: 'fw-003',
      make: 'Honda',
      model: 'Civic RS Turbo',
      year: 2023,
      bodyType: 'Sedan',
      pricePKR: 9250000,
      priceDisplay: 'PKR 92.5 Lacs',
      city: 'Lahore',
      condition: 'Used',
      mileage: '14,000 km',
      engine: '1.5L VTEC Turbo In-line 4',
      transmission: 'M-CVT',
      fuel: 'Petrol',
      image: 'images/peugeot.webp',
      badge: 'Certified'
    },
    {
      id: 'fw-004',
      make: 'Suzuki',
      model: 'Swift GLX CVT',
      year: 2023,
      bodyType: 'Hatchback',
      pricePKR: 4800000,
      priceDisplay: 'PKR 48.0 Lacs',
      city: 'Karachi',
      condition: 'Used',
      mileage: '9,200 km',
      engine: '1.2L K12M VVT 4-Cylinder',
      transmission: 'CVT Automatic',
      fuel: 'Petrol',
      image: 'images/mazda.webp',
      badge: 'Verified'
    },
    {
      id: 'fw-005',
      make: 'Porsche',
      model: 'Taycan Turbo S',
      year: 2020,
      bodyType: 'Sedan',
      pricePKR: 62000000,
      priceDisplay: 'PKR 6.20 Crore',
      city: 'Karachi',
      condition: 'Used',
      mileage: '9,800 km',
      engine: 'Dual Permanent-Magnet Motors (750 hp)',
      transmission: '2-Speed Automatic',
      fuel: 'Electric',
      image: 'images/taycan.webp',
      badge: 'Exclusive'
    },
    {
      id: 'fw-006',
      make: 'Tesla',
      model: 'Model S Plaid',
      year: 2023,
      bodyType: 'Sedan',
      pricePKR: 54000000,
      priceDisplay: 'PKR 5.40 Crore',
      city: 'Islamabad',
      condition: 'Used',
      mileage: '4,100 km',
      engine: 'Tri-Motor All-Wheel Drive (1,020 hp)',
      transmission: 'Direct Drive',
      fuel: 'Electric',
      image: 'images/tesla.webp',
      badge: 'Zero Meter'
    }
  ];

  /* --------------------------------------------------------------------------
     2. State Management
     -------------------------------------------------------------------------- */
  let lastRemovedCar = null;
  let lastRemovedIndex = -1;

  /**
   * Resolve Available Cars source: preferentially use window.FastWheels.inventory from js/main.js
   */
  function getAvailableCars() {
    if (window.FastWheels && Array.isArray(window.FastWheels.inventory) && window.FastWheels.inventory.length > 0) {
      return window.FastWheels.inventory;
    }
    return FALLBACK_CARS;
  }

  /**
   * Helper to resolve image paths relative to pages/ directory
   */
  function resolveImagePath(path) {
    if (!path) return '../images/logo.jpeg';
    if (path.startsWith('../') || path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }
    return '../' + path;
  }

  /**
   * Format numeric price into authentic Pakistani currency representation
   */
  function formatPricePKR(num) {
    if (!num || num <= 0) return 'PKR 0';
    if (num >= 10000000) {
      const crore = (num / 10000000).toFixed(2);
      return `PKR ${num.toLocaleString('en-PK')} (${crore} Crore)`;
    } else if (num >= 100000) {
      const lacs = (num / 100000).toFixed(1);
      return `PKR ${num.toLocaleString('en-PK')} (${lacs} Lacs)`;
    }
    return `PKR ${num.toLocaleString('en-PK')}`;
  }

  /**
   * Read Shortlist from localStorage
   * Stores array of car IDs or full car objects. We store car IDs to keep storage clean and synched.
   */
  function loadShortlist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
      return [];
    } catch (err) {
      console.warn('FastWheels Shortlist: Error parsing localStorage data', err);
      return [];
    }
  }

  /**
   * Save Shortlist array to localStorage
   */
  function persistShortlist(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
      console.error('FastWheels Shortlist: Unable to write to localStorage', err);
    }
  }

  /**
   * Find car object by ID from all available vehicles
   */
  function findCarById(carId) {
    const allCars = getAvailableCars();
    return allCars.find(c => c.id === carId) || null;
  }

  /* --------------------------------------------------------------------------
     3. Alert Banner Management
     -------------------------------------------------------------------------- */
  function showAlert(message, type, allowUndo = false) {
    const region = document.getElementById('shortlist-alert-region');
    if (!region) return;

    const alertTypeClass = type === 'warning' ? 'shortlist-alert-warning' : 'shortlist-alert-info';
    const icon = type === 'warning' ? '⚠️' : '✓';

    region.innerHTML = `
      <div class="shortlist-alert ${alertTypeClass}" role="alert">
        <div class="shortlist-alert-message">
          <span aria-hidden="true">${icon}</span>
          <span>${message}</span>
        </div>
        <div class="shortlist-alert-actions">
          ${allowUndo ? '<button type="button" class="btn-undo" id="btn-undo-remove" aria-label="Undo car removal">Undo</button>' : ''}
          <button type="button" class="btn-alert-close" id="btn-dismiss-alert" aria-label="Dismiss message">×</button>
        </div>
      </div>
    `;

    // Bind Dismiss button
    const btnClose = document.getElementById('btn-dismiss-alert');
    if (btnClose) {
      btnClose.addEventListener('click', () => {
        region.innerHTML = '';
      });
    }

    // Bind Undo button
    if (allowUndo) {
      const btnUndo = document.getElementById('btn-undo-remove');
      if (btnUndo) {
        btnUndo.addEventListener('click', () => {
          undoRemoveCar();
        });
      }
    }
  }

  function clearAlert() {
    const region = document.getElementById('shortlist-alert-region');
    if (region) {
      region.innerHTML = '';
    }
  }

  /* --------------------------------------------------------------------------
     4. Shortlist Business Logic
     -------------------------------------------------------------------------- */
  /**
   * Save a vehicle to the shortlist
   */
  function addToShortlist(carId) {
    const shortlist = loadShortlist();

    // Check if already in shortlist
    if (shortlist.includes(carId)) {
      showAlert('This vehicle is already in your shortlist.', 'info');
      return;
    }

    // Check maximum capacity limit of 3 cars
    if (shortlist.length >= MAX_SHORTLIST_ITEMS) {
      showAlert('Shortlist full. Remove a car first.', 'warning');
      return;
    }

    // Add car and persist
    shortlist.push(carId);
    persistShortlist(shortlist);

    // Clear any previous alerts
    clearAlert();

    // Re-render views
    renderShortlist();
    renderAvailableCars();
  }

  /**
   * Remove a vehicle from the shortlist
   */
  function removeFromShortlist(carId) {
    const shortlist = loadShortlist();
    const index = shortlist.indexOf(carId);

    if (index === -1) return;

    // Cache removed vehicle for undo functionality
    const carObj = findCarById(carId);
    lastRemovedCar = carObj || { id: carId, make: 'Vehicle', model: '' };
    lastRemovedIndex = index;

    // Remove from array and persist
    shortlist.splice(index, 1);
    persistShortlist(shortlist);

    // Re-render views
    renderShortlist();
    renderAvailableCars();

    // Show alert with Undo button
    showAlert('Car removed', 'info', true);
  }

  /**
   * Restore the last removed vehicle
   */
  function undoRemoveCar() {
    if (!lastRemovedCar) return;

    const shortlist = loadShortlist();

    // Guard against full list if state changed
    if (shortlist.length >= MAX_SHORTLIST_ITEMS) {
      showAlert('Shortlist full. Remove a car first.', 'warning');
      return;
    }

    // Insert back at previous index if valid, else append
    const insertIndex = (lastRemovedIndex >= 0 && lastRemovedIndex <= shortlist.length) ? lastRemovedIndex : shortlist.length;
    shortlist.splice(insertIndex, 0, lastRemovedCar.id);
    persistShortlist(shortlist);

    // Reset undo cache
    lastRemovedCar = null;
    lastRemovedIndex = -1;

    // Clear alert and re-render
    clearAlert();
    renderShortlist();
    renderAvailableCars();
  }

  /* --------------------------------------------------------------------------
     5. Rendering Views
     -------------------------------------------------------------------------- */
  /**
   * Render the saved shortlist container, counter, total price, and compare button
   */
  function renderShortlist() {
    const container = document.getElementById('shortlist-container');
    const counterEl = document.getElementById('shortlist-counter');
    const totalEl = document.getElementById('shortlist-total-price');
    const btnCompare = document.getElementById('btn-compare-cars');

    if (!container) return;

    const shortlistIds = loadShortlist();
    const savedCars = shortlistIds.map(id => findCarById(id)).filter(Boolean);

    // Update Counter
    if (counterEl) {
      counterEl.textContent = `${savedCars.length} / ${MAX_SHORTLIST_ITEMS}`;
    }

    // Calculate & Update Total Price in PKR
    const totalPricePKR = savedCars.reduce((sum, car) => sum + (Number(car.pricePKR) || 0), 0);
    if (totalEl) {
      totalEl.textContent = formatPricePKR(totalPricePKR);
    }

    // Enable Compare button only when 2 or more cars are saved
    if (btnCompare) {
      const canCompare = savedCars.length >= 2;
      btnCompare.disabled = !canCompare;
      if (canCompare) {
        btnCompare.removeAttribute('aria-disabled');
        btnCompare.title = 'Compare your saved cars side-by-side';
      } else {
        btnCompare.setAttribute('aria-disabled', 'true');
        btnCompare.title = 'Add 2 or more cars to compare';
      }
    }

    // Empty Shortlist State
    if (savedCars.length === 0) {
      container.innerHTML = `
        <div class="empty-shortlist-state">
          <div class="empty-icon" aria-hidden="true">🚗</div>
          <h3>No cars saved yet</h3>
          <p>You haven't saved any vehicles to your shortlist. Browse our verified inventory or choose from the available cars below.</p>
          <a href="used-cars.html" class="btn-browse-cars">Browse Cars</a>
        </div>
      `;
      return;
    }

    // Render Saved Car Cards
    container.innerHTML = savedCars.map(car => {
      const carName = `${car.year} ${car.make} ${car.model}`;
      const imgPath = resolveImagePath(car.image);
      const priceText = car.priceDisplay || formatPricePKR(car.pricePKR);

      return `
        <article class="car-card saved-car-card" data-id="${car.id}">
          <div class="car-card-media">
            <img src="${imgPath}" alt="${carName}" class="car-card-img" loading="lazy">
            <span class="car-card-tag">${car.badge || 'Verified'}</span>
            <span class="saved-car-badge" aria-label="Shortlisted vehicle">★ Shortlisted</span>
          </div>

          <div class="car-card-body">
            <h3 class="car-card-title">${carName}</h3>
            <div class="car-card-price">${priceText}</div>
            <div class="car-card-location">
              <span aria-hidden="true">📍</span> ${car.city} &bull; ${car.condition || 'Used'} &bull; ${car.bodyType || 'Sedan'}
            </div>

            <div class="car-card-specs">
              <div class="car-card-spec-item">
                <span>${car.mileage || 'Low km'}</span>
                <span>Mileage</span>
              </div>
              <div class="car-card-spec-item">
                <span>${car.fuel || 'Petrol'}</span>
                <span>Fuel</span>
              </div>
              <div class="car-card-spec-item">
                <span>${car.transmission ? car.transmission.split(' ')[0] : 'Auto'}</span>
                <span>Gear</span>
              </div>
            </div>
          </div>

          <div class="car-card-actions">
            <button type="button" class="btn-remove-shortlist" data-car-id="${car.id}" aria-label="Remove ${carName} from shortlist">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              <span>Remove</span>
            </button>
          </div>
        </article>
      `;
    }).join('');

    // Attach Remove Button Listeners
    container.querySelectorAll('.btn-remove-shortlist').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const carId = btn.getAttribute('data-car-id');
        if (carId) {
          removeFromShortlist(carId);
        }
      });
    });
  }

  /**
   * Render the Available Cars list below the shortlist
   */
  function renderAvailableCars() {
    const container = document.getElementById('available-cars-container');
    if (!container) return;

    const availableCars = getAvailableCars();
    const shortlistIds = loadShortlist();

    container.innerHTML = availableCars.map(car => {
      const isSaved = shortlistIds.includes(car.id);
      const carName = `${car.year} ${car.make} ${car.model}`;
      const imgPath = resolveImagePath(car.image);
      const priceText = car.priceDisplay || formatPricePKR(car.pricePKR);

      return `
        <article class="car-card" data-id="${car.id}">
          <div class="car-card-media">
            <img src="${imgPath}" alt="${carName}" class="car-card-img" loading="lazy">
            <span class="car-card-tag">${car.badge || 'Verified'}</span>
          </div>

          <div class="car-card-body">
            <h3 class="car-card-title">${carName}</h3>
            <div class="car-card-price">${priceText}</div>
            <div class="car-card-location">
              <span aria-hidden="true">📍</span> ${car.city} &bull; ${car.condition || 'Used'} &bull; ${car.bodyType || 'Vehicle'}
            </div>

            <div class="car-card-specs">
              <div class="car-card-spec-item">
                <span>${car.mileage || 'Low km'}</span>
                <span>Mileage</span>
              </div>
              <div class="car-card-spec-item">
                <span>${car.fuel || 'Petrol'}</span>
                <span>Fuel</span>
              </div>
              <div class="car-card-spec-item">
                <span>${car.transmission ? car.transmission.split(' ')[0] : 'Auto'}</span>
                <span>Gear</span>
              </div>
            </div>
          </div>

          <div class="car-card-actions">
            <button 
              type="button" 
              class="btn-save-shortlist ${isSaved ? 'is-saved' : ''}" 
              data-car-id="${car.id}" 
              ${isSaved ? 'disabled aria-disabled="true"' : ''}
              aria-label="${isSaved ? carName + ' already saved in shortlist' : 'Save ' + carName + ' to shortlist'}">
              ${isSaved ? '✓ Saved' : '+ Save to Shortlist'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    // Attach Save Button Listeners
    container.querySelectorAll('.btn-save-shortlist').forEach(btn => {
      btn.addEventListener('click', () => {
        const carId = btn.getAttribute('data-car-id');
        if (carId) {
          addToShortlist(carId);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. Side-by-Side Comparison Modal
     -------------------------------------------------------------------------- */
  function openComparisonModal() {
    const shortlistIds = loadShortlist();
    const savedCars = shortlistIds.map(id => findCarById(id)).filter(Boolean);

    if (savedCars.length < 2) {
      showAlert('Select at least 2 cars to compare specifications.', 'warning');
      return;
    }

    const tableWrapper = document.getElementById('comparison-table-wrapper');
    if (!tableWrapper) return;

    tableWrapper.innerHTML = `
      <table class="comparison-table">
        <thead>
          <tr>
            <th class="feature-col">Feature</th>
            ${savedCars.map(car => `
              <th class="car-cell">
                <img src="${resolveImagePath(car.image)}" alt="${car.year} ${car.make} ${car.model}" class="comparison-table-img">
                <div class="fw-bold text-dark">${car.year} ${car.make} ${car.model}</div>
                <div class="comparison-table-price">${car.priceDisplay || formatPricePKR(car.pricePKR)}</div>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="feature-col">City / Location</td>
            ${savedCars.map(car => `<td class="car-cell">${car.city}</td>`).join('')}
          </tr>
          <tr>
            <td class="feature-col">Price (PKR)</td>
            ${savedCars.map(car => `<td class="car-cell fw-bold text-danger">${car.priceDisplay || formatPricePKR(car.pricePKR)}</td>`).join('')}
          </tr>
          <tr>
            <td class="feature-col">Condition</td>
            ${savedCars.map(car => `<td class="car-cell">${car.condition || 'Used'}</td>`).join('')}
          </tr>
          <tr>
            <td class="feature-col">Body Type</td>
            ${savedCars.map(car => `<td class="car-cell">${car.bodyType || 'Sedan'}</td>`).join('')}
          </tr>
          <tr>
            <td class="feature-col">Mileage</td>
            ${savedCars.map(car => `<td class="car-cell">${car.mileage || 'N/A'}</td>`).join('')}
          </tr>
          <tr>
            <td class="feature-col">Engine / Powertrain</td>
            ${savedCars.map(car => `<td class="car-cell small">${car.engine || 'Standard'}</td>`).join('')}
          </tr>
          <tr>
            <td class="feature-col">Transmission</td>
            ${savedCars.map(car => `<td class="car-cell">${car.transmission || 'Automatic'}</td>`).join('')}
          </tr>
          <tr>
            <td class="feature-col">Fuel Type</td>
            ${savedCars.map(car => `<td class="car-cell">${car.fuel || 'Petrol'}</td>`).join('')}
          </tr>
          <tr>
            <td class="feature-col">Inspection Status</td>
            ${savedCars.map(car => `<td class="car-cell"><span class="badge bg-success text-white">${car.badge || 'Verified'}</span></td>`).join('')}
          </tr>
        </tbody>
      </table>
    `;

    // Initialize and trigger Bootstrap Modal
    const modalEl = document.getElementById('compareCarsModal');
    if (modalEl && typeof bootstrap !== 'undefined' && bootstrap.Modal) {
      const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
      modalInstance.show();
    }
  }

  /* --------------------------------------------------------------------------
     7. Initialization on DOMContentLoaded
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    // Initial renders
    renderShortlist();
    renderAvailableCars();

    // Bind Compare Cars Button
    const btnCompare = document.getElementById('btn-compare-cars');
    if (btnCompare) {
      btnCompare.addEventListener('click', () => {
        openComparisonModal();
      });
    }
  });

  // Export API for console/debugging access if needed
  window.FastWheelsShortlist = {
    loadShortlist,
    addToShortlist,
    removeFromShortlist,
    undoRemoveCar,
    renderShortlist,
    renderAvailableCars,
    formatPricePKR
  };
})();
