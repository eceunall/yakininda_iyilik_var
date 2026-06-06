// Yakınında İyilik Var - Application Logic

let map;
let markers = [];
let userLatLng = null;
let userMarker = null;
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const listContainer = document.getElementById('institution-list');
const sidePanel = document.getElementById('side-panel');
const closePanelBtn = document.getElementById('close-panel-btn');
const welcomeOverlay = document.getElementById('welcome-overlay');
const closeWelcomeBtn = document.getElementById('close-welcome-btn');
const locateUserBtn = document.getElementById('locate-user-btn');
const activeFiltersText = document.getElementById('active-filters');

// Stats Counters
const statVolunteers = document.getElementById('stat-volunteers');
const statNeeds = document.getElementById('stat-needs');
const statInstitutions = document.getElementById('stat-institutions');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Stats
  initStats();
  
  // Initialize Map Centered on Bandırma Onyedi Eylül University / Center area
  initMap();

  // Load Initial List and Markers
  renderCardsAndMarkers();

  // Setup Event Listeners
  setupEventListeners();
});

// Calculate statistics dynamically
function initStats() {
  if (statInstitutions) statInstitutions.textContent = locationsData.length;
  
  let totalNeeds = 0;
  locationsData.forEach(loc => {
    totalNeeds += loc.needs.length;
  });
  if (statNeeds) statNeeds.textContent = totalNeeds;
}

// Map Setup
function initMap() {
  // Bandırma Center Latitude: 40.3450, Longitude: 27.9700
  const bandirmaCoords = [40.3450, 27.9700];
  
  map = L.map('map', {
    zoomControl: false // Custom zoom control placement if needed, or default
  }).setView(bandirmaCoords, 13.5);

  // Add zoom control to top-right
  L.control.zoom({ position: 'topright' }).addTo(map);

  // CartoDB Positron light style tiles - highly premium slate clean layout
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  }).addTo(map);
}

// Setup Event Listeners
function setupEventListeners() {
  // Search input
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderCardsAndMarkers();
  });

  // Filter Buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-category');
      renderCardsAndMarkers();
    });
  });

  // Close Side Panel
  closePanelBtn.addEventListener('click', closeSidePanel);

  // Close Welcome Overlay
  if (closeWelcomeBtn) {
    closeWelcomeBtn.addEventListener('click', () => {
      welcomeOverlay.classList.add('hidden');
    });
  }

  // Geolocation
  if (locateUserBtn) {
    locateUserBtn.addEventListener('click', locateUser);
  }
}

// Distance Calculation (Haversine Formula)
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth's radius in meters
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // returns distance in meters
}

// Geolocation Handler
function locateUser() {
  locateUserBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Konum Alınıyor...';
  locateUserBtn.disabled = true;

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        userLatLng = [position.coords.latitude, position.coords.longitude];
        showUserOnMap();
      },
      () => {
        // Fallback to simulated location (e.g. Near University Campus Entrance) if location blocked
        console.warn("Konum izni reddedildi, Bandırma Onyedi Eylül Üniversitesi Kampüsü simüle ediliyor.");
        userLatLng = [40.3248, 27.9720]; // Simulated coordinate near BANÜ
        showUserOnMap();
        alert("Tarayıcı konum erişimine izin vermedi. Geliştirici ortamı için Bandırma Onyedi Eylül Üniversitesi Kampüs Girişi simüle edilerek en yakın yerler hesaplanmıştır. 📍");
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  } else {
    alert("Tarayıcınız konum servislerini desteklemiyor.");
    locateUserBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Konumumu Paylaş';
    locateUserBtn.disabled = false;
  }
}

function showUserOnMap() {
  locateUserBtn.innerHTML = '<i class="fas fa-check"></i> Konum Paylaşıldı';
  
  // Custom User Marker
  const userIcon = L.divIcon({
    className: 'user-marker-icon',
    html: '<div style="background-color: #3b82f6; width: 18px; height: 18px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(59, 130, 246, 0.7); position: relative; animation: pulse 2s infinite;"></div>',
    iconSize: [18, 18],
    iconAnchor: [9, 9]
  });

  // Remove existing user marker if exists
  if (userMarker) {
    map.removeLayer(userMarker);
  }

  // Create style animation for user marker pulse
  if (!document.getElementById('pulse-animation')) {
    const style = document.createElement('style');
    style.id = 'pulse-animation';
    style.innerHTML = `
      @keyframes pulse {
        0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
        70% { transform: scale(1.1); box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
        100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
      }
    `;
    document.head.appendChild(style);
  }

  userMarker = L.marker(userLatLng, { icon: userIcon }).addTo(map);
  userMarker.bindPopup("<b>Buradasınız 📍</b><br>Gönüllülük noktalarına olan mesafeniz hesaplandı.").openPopup();

  // Center and Zoom Map to User
  map.setView(userLatLng, 14);

  // Recalculate cards to show distance
  renderCardsAndMarkers();
}

// Render Cards in Sidebar and Markers on Map
function renderCardsAndMarkers() {
  // Clear previous markers
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  // Clear previous sidebar cards
  listContainer.innerHTML = '';

  // Filter & Sort Data
  let filteredData = locationsData.filter(loc => {
    const matchesCategory = currentFilter === 'all' || loc.category === currentFilter;
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery) ||
                          loc.description.toLowerCase().includes(searchQuery) ||
                          loc.address.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  // If user location is active, sort by distance
  if (userLatLng) {
    filteredData.forEach(loc => {
      loc.distance = getDistance(userLatLng[0], userLatLng[1], loc.lat, loc.lng);
    });
    filteredData.sort((a, b) => a.distance - b.distance);
  }

  // Render
  if (filteredData.length === 0) {
    listContainer.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
        <i class="fas fa-search-minus" style="font-size: 2.5rem; margin-bottom: 1rem; display: block;"></i>
        Aramanıza veya seçtiğiniz kategoriye uygun kurum bulunamadı.
      </div>
    `;
    return;
  }

  filteredData.forEach(loc => {
    // Add Marker to Map
    const markerIcon = L.divIcon({
      className: `custom-marker ${loc.category}`,
      html: `<div class="marker-inner">${loc.emoji}</div>`,
      iconSize: [38, 38],
      iconAnchor: [19, 38],
      popupAnchor: [0, -38]
    });

    const marker = L.marker([loc.lat, loc.lng], { icon: markerIcon }).addTo(map);
    
    // Popup Layout
    const popupContent = `
      <div class="popup-container">
        <div class="popup-category">${loc.categoryLabel}</div>
        <div class="popup-title">${loc.name}</div>
        <div class="popup-needs">${loc.needs.length} Aktif İhtiyaç Listeleniyor</div>
        <button class="popup-btn" onclick="openInstitutionDetail(${loc.id})">Detayları & İhtiyaçları Gör</button>
      </div>
    `;
    marker.bindPopup(popupContent);
    
    // Custom click handling
    marker.on('click', () => {
      openInstitutionDetail(loc.id, false); // Don't pan on marker click (already centered by Map click logic usually)
    });

    // Track marker reference
    markers.push(marker);
    loc.markerRef = marker;

    // Create Sidebar Card
    const card = document.createElement('div');
    card.className = `inst-card`;
    card.setAttribute('data-category', loc.category);
    card.setAttribute('id', `card-${loc.id}`);

    // Distance string calculation
    let distanceStr = '';
    if (userLatLng && loc.distance !== undefined) {
      const distanceKm = (loc.distance / 1000).toFixed(1);
      distanceStr = `<span class="inst-distance" style="color: var(--secondary-color); font-weight: 600;"><i class="fas fa-route"></i> ${distanceKm} km uzakta</span>`;
    }

    card.innerHTML = `
      <div class="inst-card-header">
        <h3 class="inst-title">${loc.name}</h3>
        <span class="inst-badge ${loc.category}">${loc.categoryLabel.split(' ')[0]}</span>
      </div>
      <p class="inst-desc">${loc.description}</p>
      <div class="inst-footer">
        <div class="inst-address">
          <i class="fas fa-map-marker-alt"></i> ${loc.address}
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          ${distanceStr}
          <div class="inst-needs-count">
            <i class="fas fa-exclamation-circle"></i> ${loc.needs.length} İhtiyaç
          </div>
        </div>
      </div>
    `;

    // Click handler for card
    card.addEventListener('click', () => {
      // Highlight card
      document.querySelectorAll('.inst-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      // Center map & open popup
      map.setView([loc.lat, loc.lng], 15);
      marker.openPopup();

      // Open detail panel
      openInstitutionDetail(loc.id, false);
    });

    listContainer.appendChild(card);
  });
}

// Side Panel Detail Controller
function openInstitutionDetail(id, panToMap = true) {
  const loc = locationsData.find(l => l.id === id);
  if (!loc) return;

  if (panToMap) {
    map.setView([loc.lat, loc.lng], 15);
    // Find matching marker and open popup
    const targetMarker = markers.find(m => m.getLatLng().lat === loc.lat && m.getLatLng().lng === loc.lng);
    if (targetMarker) targetMarker.openPopup();
  }

  // Highlight Card in Sidebar
  document.querySelectorAll('.inst-card').forEach(c => c.classList.remove('active'));
  const matchingCard = document.getElementById(`card-${loc.id}`);
  if (matchingCard) {
    matchingCard.classList.add('active');
    matchingCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Render Details to Side Panel
  document.getElementById('panel-title').innerText = loc.name;
  document.getElementById('panel-subtitle').innerText = loc.categoryLabel;
  
  // HTML Content
  const contentContainer = document.getElementById('panel-content');
  
  // Render needs list with checkboxes
  let needsHtml = '';
  loc.needs.forEach((need, index) => {
    needsHtml += `
      <div class="need-item">
        <div class="need-item-header">
          <label class="need-checkbox-label">
            <input type="checkbox" id="need-chk-${index}" onchange="pledgeNeed(${loc.id}, ${index}, this.checked)">
            <span>${need.item}</span>
          </label>
          <span class="urgency-badge ${need.urgency}">
            ${need.urgency === 'high' ? '⚠️ Yüksek' : need.urgency === 'medium' ? 'Orta' : 'Düşük'}
          </span>
        </div>
        <div class="procurement-instruction">
          <i class="fas fa-shopping-cart" style="color: var(--accent-color); margin-right: 0.35rem;"></i>
          Nereden/Nasıl Alınır: ${need.procurement}
        </div>
      </div>
    `;
  });

  // Render volunteering tasks list
  let volHtml = '';
  loc.volunteering.forEach(task => {
    volHtml += `<li style="font-size: 0.85rem; color: #475569; margin-left: 1.2rem; margin-bottom: 0.35rem;">${task}</li>`;
  });

  contentContainer.innerHTML = `
    <!-- Description -->
    <div class="detail-section">
      <h4 class="detail-section-title"><i class="fas fa-info-circle"></i> Kurum Hakkında</h4>
      <p class="detail-text">${loc.description}</p>
    </div>

    <!-- Active Needs List -->
    <div class="detail-section">
      <h4 class="detail-section-title" style="color: var(--accent-color);">
        <i class="fas fa-list-ol"></i> Güncel İhtiyaç Listesi
      </h4>
      <p style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.5rem;">
        Destek olabileceğiniz ürünleri işaretleyerek teslim taahhüdünde bulunabilirsiniz:
      </p>
      <div class="detail-needs-list">
        ${needsHtml}
      </div>
      <div id="pledge-notification-area"></div>
    </div>

    <!-- Volunteering Roles -->
    <div class="detail-section">
      <h4 class="detail-section-title"><i class="fas fa-hands-helping"></i> Gönüllü Görevleri</h4>
      <ul style="padding-left: 0.5rem; list-style-type: disc;">
        ${volHtml}
      </ul>
    </div>

    <!-- Contact Details -->
    <div class="detail-section">
      <h4 class="detail-section-title"><i class="fas fa-id-card"></i> İletişim Bilgileri</h4>
      <div class="info-row">
        <i class="fas fa-map-marker-alt"></i>
        <span>${loc.address}</span>
      </div>
      <div class="info-row">
        <i class="fas fa-phone"></i>
        <span><a href="tel:${loc.phone}">${loc.phone}</a></span>
      </div>
      <div class="info-row">
        <i class="fas fa-envelope"></i>
        <span><a href="mailto:${loc.email}">${loc.email}</a></span>
      </div>
    </div>

    <!-- Transport Details -->
    <div class="detail-section">
      <h4 class="detail-section-title"><i class="fas fa-bus"></i> Ulaşım ve Ulaşım Rehberi</h4>
      <p class="detail-text" style="font-size: 0.85rem; background-color: #f1f5f9; padding: 0.75rem; border-radius: var(--radius-sm);">
        <i class="fas fa-route" style="color: var(--secondary-color); margin-right: 0.35rem;"></i>
        ${loc.transport}
      </p>
    </div>

    <!-- Quick Apply Gönüllü Form -->
    <div class="detail-section" style="margin-bottom: 1.5rem;">
      <h4 class="detail-section-title"><i class="fas fa-file-signature"></i> Hızlı Gönüllülük Başvurusu</h4>
      <form class="vol-form" onsubmit="submitVolunteerForm(event, '${loc.name}')">
        <div class="form-group">
          <label for="vol-name">Adınız Soyadınız *</label>
          <input type="text" id="vol-name" required placeholder="Ece Fatma Ünal">
        </div>
        <div class="form-group">
          <label for="vol-phone">Telefon Numaranız *</label>
          <input type="tel" id="vol-phone" required placeholder="0 (555) 555 55 55">
        </div>
        <div class="form-group">
          <label for="vol-role">Tercih Ettiğiniz Görev *</label>
          <select id="vol-role" required>
            <option value="" disabled selected>Bir görev seçin...</option>
            ${loc.volunteering.map(t => `<option value="${t}">${t}</option>`).join('')}
            <option value="Diğer">Diğer / Genel Destek</option>
          </select>
        </div>
        <div class="form-group">
          <label for="vol-message">Varsa Eklemek İstedikleriniz (Notlar)</label>
          <textarea id="vol-message" rows="3" placeholder="Hafta sonları uyguyum, araç desteği sağlayabilirim..."></textarea>
        </div>
        <button type="submit" class="submit-btn">
          <i class="fas fa-paper-plane"></i> Başvurumu Gönder
        </button>
      </form>
    </div>
  `;

  // Open side panel
  sidePanel.classList.add('open');
}

// Close side panel
function closeSidePanel() {
  sidePanel.classList.remove('open');
  document.querySelectorAll('.inst-card').forEach(c => c.classList.remove('active'));
}

// Pledge Item Checkbox Logic
function pledgeNeed(locId, needIndex, isChecked) {
  const loc = locationsData.find(l => l.id === locId);
  const need = loc.needs[needIndex];
  const notificationArea = document.getElementById('pledge-notification-area');

  if (isChecked) {
    notificationArea.innerHTML = `
      <div class="pledge-footer-notification" style="margin-top: 1rem;">
        <i class="fas fa-heart" style="color: #ef4444; animation: beat 1s infinite alternate;"></i>
        <div>
          <strong>Teşekkür Ederiz!</strong><br>
          "${need.item}" desteği taahhüt edildi. Bu ürünü <b>${need.procurement.split('<b>')[1]?.split('</b>')[0] || 'belirtilen mağazadan'}</b> satın alıp kuruma teslim edebilirsiniz.
        </div>
      </div>
      <style>
        @keyframes beat {
          to { transform: scale(1.2); }
        }
      </style>
    `;
    
    // Simulate updating badge count
    let count = parseInt(statVolunteers.innerText);
    statVolunteers.innerText = count + 1;
  } else {
    notificationArea.innerHTML = '';
  }
}

// Handle Volunteer Application Form
function submitVolunteerForm(event, instName) {
  event.preventDefault();
  const name = document.getElementById('vol-name').value;
  const role = document.getElementById('vol-role').value;

  alert(`❤️ Gönüllülük Talebiniz Alındı!\n\nSayın ${name},\n"${instName}" kurumundaki "${role}" görevi için yaptığınız ön başvuru başarıyla işleme alınmıştır. Sistem üzerinde kayıt oluşturulmuştur.\n\nİyiliğiniz için teşekkür ederiz!`);
  
  // Reset form
  event.target.reset();
}
