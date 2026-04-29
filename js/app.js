// ===== CREDENTIALS DEMO =====
const DEMO_USERS = {
  particulier: { email: "user@demo.com", password: "password123", name: "Jean Dupont" },
  annonceur:   { email: "annonceur@demo.com", password: "admin123", name: "Mon Lieu Demo" }
};

// ===== STATE =====
let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
let currentFilter = 'all';
let spaceActive = false;

// ===== AUTH =====
function handleLogin(e, role) {
  e.preventDefault();
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const demo     = DEMO_USERS[role];

  if (email === demo.email && password === demo.password) {
    localStorage.setItem('user', JSON.stringify({ email, name: demo.name, role }));
    showToast('Connexion réussie ✔️', 'success');
    setTimeout(() => {
      window.location.href = role === 'annonceur' ? 'dashboard-annonceur.html' : 'dashboard-particulier.html';
    }, 700);
  } else {
    showToast('Identifiants incorrects. Utilisez les credentials de démo.', 'error');
  }
}

function handleRegister(e, role) {
  e.preventDefault();
  showToast('Compte créé avec succès ! Connectez-vous.', 'success');
  switchTab('login');
}

function logout() {
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

// ===== TABS (auth pages) =====
function switchTab(tab) {
  document.querySelectorAll('.tab').forEach((t, i) => {
    t.classList.toggle('active', (tab === 'login' && i === 0) || (tab === 'register' && i === 1));
  });
  const login = document.getElementById('loginForm');
  const reg   = document.getElementById('registerForm');
  if (login) login.classList.toggle('hidden', tab !== 'login');
  if (reg)   reg.classList.toggle('hidden', tab !== 'register');
}

// ===== DASHBOARD SECTIONS =====
function showSection(name) {
  document.querySelectorAll('.dash-section').forEach(s => s.classList.add('hidden'));
  document.querySelectorAll('.sidebar-menu li a').forEach(a => a.classList.remove('active'));
  const target = document.getElementById('section-' + name);
  if (target) target.classList.remove('hidden');
  event.currentTarget.classList.add('active');
}

// ===== PARTICULIER: Render spaces =====
function renderSpaces(list) {
  const grid = document.getElementById('spaces-grid');
  if (!grid) return;
  if (list.length === 0) {
    grid.innerHTML = '<p style="color:var(--gray);grid-column:1/-1">Aucun lieu ne correspond à votre recherche.</p>';
    return;
  }
  grid.innerHTML = list.map(sp => `
    <div class="space-card" onclick="openReservation(${sp.id})">
      <div class="space-img">
        <span>${sp.emoji}</span>
        <span class="space-badge">${sp.type}</span>
      </div>
      <div class="space-body">
        <h4>${sp.name}</h4>
        <div class="space-meta">★ ${sp.rating} (${sp.reviews} avis) &bull; ${sp.address} &bull; ${sp.capacity} pers. max</div>
        <div class="space-footer">
          <span class="space-price">${sp.price}€/h</span>
          <button class="fav-btn" onclick="toggleFav(event,${sp.id})">${favorites.includes(sp.id)?'❤️':'🤍'}</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterSpaces() {
  const query = (document.getElementById('search-input')?.value || '').toLowerCase();
  const type  = document.getElementById('filter-type')?.value || '';
  const cap   = parseInt(document.getElementById('filter-capacity')?.value) || 0;

  const filtered = SPACES.filter(sp => {
    const matchText = sp.name.toLowerCase().includes(query) || sp.address.toLowerCase().includes(query);
    const matchType = !type || sp.type === type;
    const matchCap  = !cap  || sp.capacity <= cap;
    return matchText && matchType && matchCap;
  });
  renderSpaces(filtered);
}

function toggleFav(e, id) {
  e.stopPropagation();
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
    showToast('Retiré des favoris', 'success');
  } else {
    favorites.push(id);
    showToast('Ajouté aux favoris ❤️', 'success');
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
  filterSpaces();
  renderFavorites();
}

function renderFavorites() {
  const grid = document.getElementById('favorites-grid');
  if (!grid) return;
  const favSpaces = SPACES.filter(sp => favorites.includes(sp.id));
  if (favSpaces.length === 0) {
    grid.innerHTML = '<p style="color:var(--gray)">Vous n\'avez pas encore de favoris.</p>';
    return;
  }
  renderSpaces(favSpaces); // reuse grid (different container)
  grid.innerHTML = favSpaces.map(sp => `
    <div class="space-card" onclick="openReservation(${sp.id})">
      <div class="space-img"><span>${sp.emoji}</span><span class="space-badge">${sp.type}</span></div>
      <div class="space-body">
        <h4>${sp.name}</h4>
        <div class="space-meta">★ ${sp.rating} &bull; ${sp.address}</div>
        <div class="space-footer">
          <span class="space-price">${sp.price}€/h</span>
          <button class="fav-btn" onclick="toggleFav(event,${sp.id})">❤️</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderReservations() {
  const list = document.getElementById('reservations-list');
  if (!list || typeof MOCK_RESERVATIONS_PARTICULIER === 'undefined') return;
  list.innerHTML = MOCK_RESERVATIONS_PARTICULIER.map(r => `
    <div class="reservation-card">
      <div class="reservation-icon">${r.emoji}</div>
      <div class="reservation-info">
        <strong>${r.spaceName}</strong>
        <span>${r.date} &bull; ${r.start} &bull; ${r.duration}h &bull; ${r.guests} invités</span>
      </div>
      <span class="status-badge status-${r.status}">${r.status === 'confirmed' ? 'Confirmée' : r.status === 'pending' ? 'En attente' : 'Refusée'}</span>
    </div>
  `).join('');
}

// ===== MODAL RESERVATION =====
let selectedSpaceId = null;
function openReservation(id) {
  const sp = SPACES.find(s => s.id === id);
  if (!sp) return;
  selectedSpaceId = id;
  document.getElementById('modal-title').textContent = 'Réserver — ' + sp.name;
  document.getElementById('modal-content').innerHTML = `
    <div style="display:flex;gap:1rem;align-items:center;background:var(--primary-pale);padding:0.75rem;border-radius:8px;margin-bottom:1rem">
      <span style="font-size:1.8rem">${sp.emoji}</span>
      <div><strong>${sp.name}</strong><br><span style="font-size:0.82rem;color:var(--gray)">${sp.address} &bull; ${sp.price}€/h &bull; Max ${sp.capacity} pers.</span></div>
    </div>
  `;
  document.getElementById('modal-reservation').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-reservation')?.classList.add('hidden');
}

function confirmReservation(e) {
  e.preventDefault();
  closeModal();
  showToast('Demande de réservation envoyée ! 🎉', 'success');
}

// ===== ANNONCEUR: Stats =====
function loadAnnonceurStats() {
  if (!document.getElementById('stat-bookings')) return;
  document.getElementById('stat-bookings').textContent = 3;
  document.getElementById('stat-revenue').textContent = '1 260€';
  document.getElementById('stat-views').textContent = 142;
  document.getElementById('stat-rating').textContent = '4.8 ★';

  const list = document.getElementById('recent-list');
  if (list && typeof MOCK_BOOKINGS_ANNONCEUR !== 'undefined') {
    list.innerHTML = MOCK_BOOKINGS_ANNONCEUR.slice(0, 3).map(b => `
      <div class="booking-card">
        <div class="booking-info">
          <strong>${b.name}</strong>
          <span>${b.date} &bull; ${b.start} &bull; ${b.guests} pers. &bull; "${b.message}"</span>
        </div>
        <span class="status-badge status-${b.status}">${statusLabel(b.status)}</span>
      </div>
    `).join('');
  }
}

// ===== ANNONCEUR: Bookings list =====
function renderBookings(filter) {
  const list = document.getElementById('bookings-list');
  if (!list || typeof MOCK_BOOKINGS_ANNONCEUR === 'undefined') return;
  const filtered = filter === 'all' ? MOCK_BOOKINGS_ANNONCEUR : MOCK_BOOKINGS_ANNONCEUR.filter(b => b.status === filter);
  if (filtered.length === 0) {
    list.innerHTML = '<p style="color:var(--gray)">Aucune réservation dans cette catégorie.</p>';
    return;
  }
  list.innerHTML = filtered.map(b => `
    <div class="booking-card" id="booking-${b.id}">
      <div class="booking-info">
        <strong>${b.name}</strong>
        <span>${b.date} &bull; ${b.start} &bull; ${b.duration}h &bull; ${b.guests} pers. &bull; "${b.message}"</span>
      </div>
      ${b.status === 'pending' ? `
        <div class="booking-actions">
          <button class="btn-sm btn-confirm" onclick="updateBooking(${b.id},'confirmed')">Accepter</button>
          <button class="btn-sm btn-refuse"  onclick="updateBooking(${b.id},'refused')">Refuser</button>
        </div>
      ` : `<span class="status-badge status-${b.status}">${statusLabel(b.status)}</span>`}
    </div>
  `).join('');
}

function filterBookings(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderBookings(filter);
}

function updateBooking(id, status) {
  const booking = MOCK_BOOKINGS_ANNONCEUR.find(b => b.id === id);
  if (booking) {
    booking.status = status;
    renderBookings(currentFilter);
    loadAnnonceurStats();
    showToast(status === 'confirmed' ? 'Réservation acceptée ✔️' : 'Réservation refusée', status === 'confirmed' ? 'success' : 'error');
  }
}

function statusLabel(s) {
  return s === 'confirmed' ? 'Confirmée' : s === 'pending' ? 'En attente' : 'Refusée';
}

// ===== ANNONCEUR: Save space =====
function saveSpace(e) {
  e.preventDefault();
  showToast('Lieu sauvegardé avec succès !', 'success');
}

// ===== ANNONCEUR: Toggle active =====
function toggleActive() {
  spaceActive = !spaceActive;
  document.getElementById('toggle-active')?.classList.toggle('on', spaceActive);
  showToast(spaceActive ? 'Lieu visible pour les particuliers' : 'Lieu masqué des recherches', spaceActive ? 'success' : 'error');
}

// ===== CALENDAR =====
function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const statuses = ['available','available','booked','available','unavailable','available','available',
                    'available','booked','available','available','available','booked','available',
                    'available','available','available','booked','available','available','available',
                    'unavailable','available','available','booked','available','available','available'];
  let html = days.map(d => `<div style="text-align:center;font-size:0.75rem;font-weight:600;color:var(--gray);padding:0.25rem">${d}</div>`).join('');
  const today = new Date();
  for (let i = 0; i < 28; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const status = statuses[i % statuses.length];
    html += `<div class="avail-day ${status}" onclick="toggleDay(this)">${d.getDate()}</div>`;
  }
  grid.innerHTML = html;
}

function toggleDay(el) {
  if (el.classList.contains('booked')) return;
  el.classList.toggle('available');
  el.classList.toggle('unavailable');
}

// ===== USER DISPLAY =====
function loadUser() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const el = document.getElementById('username-display');
  if (el && user.name) el.textContent = user.name;
}

// ===== TOAST =====
function showToast(msg, type = '') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  loadUser();
  filterSpaces();
  renderFavorites();
  renderReservations();
  loadAnnonceurStats();
  renderBookings('all');
  renderCalendar();
});
