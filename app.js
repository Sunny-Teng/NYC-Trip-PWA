// NYC Trip PWA - Main Application

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((reg) => console.log('SW registered'))
      .catch((err) => console.log('SW registration failed:', err));
  });
}

// State management
const state = {
  currentPage: 'flights',
  itinerary: JSON.parse(localStorage.getItem('itinerary')) || TRIP_DATA.itinerary,
  wishlist: JSON.parse(localStorage.getItem('wishlist')) || TRIP_DATA.wishlist
};

// Save state to localStorage
function saveState() {
  localStorage.setItem('itinerary', JSON.stringify(state.itinerary));
  localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
}

// Navigation
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const page = btn.dataset.page;
    navigateTo(page);
  });
});

function navigateTo(page) {
  state.currentPage = page;

  // Update nav
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  // Update pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.toggle('active', p.id === page);
  });
}

// Render Flights
function renderFlights() {
  const container = document.querySelector('.flight-cards');
  container.innerHTML = TRIP_DATA.flights.map(flight => `
    <div class="flight-card">
      <div class="flight-header">
        <span class="flight-airline">${flight.airline}</span>
        <span class="flight-number">${flight.flightNumber}</span>
      </div>
      <div class="flight-route">
        <div class="flight-endpoint">
          <div class="flight-code">${flight.departure.code}</div>
          <div class="flight-city">${flight.departure.city}</div>
          <div class="flight-time">${flight.departure.time}</div>
        </div>
        <div class="flight-arrow">✈️ →</div>
        <div class="flight-endpoint">
          <div class="flight-code">${flight.arrival.code}</div>
          <div class="flight-city">${flight.arrival.city}</div>
          <div class="flight-time">${flight.arrival.time}</div>
        </div>
      </div>
      <div class="flight-date">📅 ${flight.departure.date}</div>
      <a href="${flight.checkinUrl}" target="_blank" class="flight-checkin">
        Check In →
      </a>
    </div>
  `).join('');
}

// Render Hotel
function renderHotel() {
  const container = document.querySelector('.hotel-info');
  const hotel = TRIP_DATA.hotel;
  container.innerHTML = `
    <div class="hotel-card">
      <div class="hotel-name">${hotel.name}</div>
      <div class="hotel-address">${hotel.address}</div>
      <div class="hotel-dates">
        <div class="hotel-date-item">
          <div class="hotel-date-label">Check In</div>
          <div class="hotel-date-value">${hotel.checkIn}</div>
        </div>
        <div class="hotel-date-item">
          <div class="hotel-date-label">Check Out</div>
          <div class="hotel-date-value">${hotel.checkOut}</div>
        </div>
      </div>
      <div class="hotel-details">
        <p><strong>Confirmation:</strong> ${hotel.confirmationNumber}</p>
        <p><strong>Phone:</strong> ${hotel.phone}</p>
        <p>${hotel.notes}</p>
      </div>
      <a href="${hotel.mapUrl}" target="_blank" class="hotel-link">
        📍 View on Map
      </a>
    </div>
  `;
}

// Render Itinerary
function renderItinerary() {
  const container = document.querySelector('.days-container');
  container.innerHTML = state.itinerary.map(day => `
    <div class="day-section" data-day="${day.day}">
      <div class="day-header">
        <span class="day-title">${day.title}</span>
        <span class="day-date">${day.date}</span>
      </div>
      <div class="day-items" data-day="${day.day}">
        ${day.items.map(item => `
          <div class="itinerary-item ${item.visited ? 'visited' : ''}"
               data-id="${item.id}"
               draggable="true">
            <span class="drag-handle">⋮⋮</span>
            <div class="item-checkbox" onclick="toggleVisited('${item.id}')">
              ${item.visited ? '✓' : ''}
            </div>
            <div class="item-content">
              <div class="item-name">${item.name}</div>
              <div class="item-address">${item.address}</div>
              ${item.time ? `<div class="item-time">${item.time}</div>` : ''}
            </div>
            <a href="${item.mapUrl}" target="_blank" class="item-map-link" onclick="event.stopPropagation()">
              📍
            </a>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Setup drag and drop
  setupDragAndDrop();
}

// Toggle visited status
function toggleVisited(itemId) {
  state.itinerary.forEach(day => {
    const item = day.items.find(i => i.id === itemId);
    if (item) {
      item.visited = !item.visited;
    }
  });
  saveState();
  renderItinerary();
}

// Drag and Drop for reordering
function setupDragAndDrop() {
  const items = document.querySelectorAll('.itinerary-item');
  const containers = document.querySelectorAll('.day-items');

  items.forEach(item => {
    item.addEventListener('dragstart', () => {
      item.classList.add('dragging');
    });

    item.addEventListener('dragend', () => {
      item.classList.remove('dragging');
      updateItineraryOrder();
    });
  });

  containers.forEach(container => {
    container.addEventListener('dragover', (e) => {
      e.preventDefault();
      const dragging = document.querySelector('.dragging');
      const afterElement = getDragAfterElement(container, e.clientY);

      if (afterElement) {
        container.insertBefore(dragging, afterElement);
      } else {
        container.appendChild(dragging);
      }
    });
  });
}

function getDragAfterElement(container, y) {
  const elements = [...container.querySelectorAll('.itinerary-item:not(.dragging)')];

  return elements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;

    if (offset < 0 && offset > closest.offset) {
      return { offset, element: child };
    }
    return closest;
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function updateItineraryOrder() {
  const containers = document.querySelectorAll('.day-items');

  containers.forEach(container => {
    const dayNum = parseInt(container.dataset.day);
    const items = [...container.querySelectorAll('.itinerary-item')];
    const dayData = state.itinerary.find(d => d.day === dayNum);

    if (dayData) {
      const newItems = items.map(el => {
        const id = el.dataset.id;
        // Find item in any day (for cross-day moves)
        for (const day of state.itinerary) {
          const item = day.items.find(i => i.id === id);
          if (item) return { ...item };
        }
        return null;
      }).filter(Boolean);

      dayData.items = newItems;
    }
  });

  saveState();
}

// Render Wishlist
function renderWishlist() {
  const container = document.querySelector('.wishlist-container');
  container.innerHTML = state.wishlist.map(category => `
    <div class="wishlist-section">
      <div class="wishlist-category">${category.category}</div>
      ${category.items.map(item => `
        <div class="wishlist-item ${item.done ? 'done' : ''}" data-id="${item.id}">
          <div class="wishlist-checkbox" onclick="toggleWishlist('${item.id}')">
            ${item.done ? '✓' : ''}
          </div>
          <div class="wishlist-content">
            <div class="wishlist-name">${item.name}</div>
            ${item.note ? `<div class="wishlist-note">${item.note}</div>` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `).join('');
}

// Toggle wishlist item
function toggleWishlist(itemId) {
  state.wishlist.forEach(category => {
    const item = category.items.find(i => i.id === itemId);
    if (item) {
      item.done = !item.done;
    }
  });
  saveState();
  renderWishlist();
}

// Initialize app
function init() {
  renderFlights();
  renderHotel();
  renderItinerary();
  renderWishlist();
}

// Start the app
init();
