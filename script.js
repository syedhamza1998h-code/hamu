/* ===== Product Data (using only local images) ===== */
const products = [
  { id: 1, name: "Patek Heritage", category: "luxury", price: 12500, image: "images/patek.png", badge: "Signature", description: "An exceptional luxury timepiece with refined finishing and mechanical excellence. Perfect for collectors seeking prestige and precision.", specs: { Case: "40mm stainless steel", Movement: "Automatic", Power: "48h reserve", Crystal: "Sapphire", Water: "50m", Strap: "Alligator leather" }, featured: true },
  { id: 2, name: "Rolex Explorer Style", category: "luxury", price: 9800, image: "images/rolex.png", badge: "Best Seller", description: "Iconic design inspired by legendary exploration watches. Robust, reliable, and instantly recognizable.", specs: { Case: "39mm Oyster steel", Movement: "Automatic", Power: "70h reserve", Crystal: "Sapphire", Water: "100m", Strap: "Oyster bracelet" }, featured: true },
  { id: 3, name: "Tissot Classic", category: "vintage", price: 1850, image: "images/tissot.png", badge: null, description: "A timeless vintage-inspired dress watch with clean lines and Swiss heritage quality.", specs: { Case: "40mm steel", Movement: "Quartz / Automatic", Power: "—", Crystal: "Sapphire", Water: "30m", Strap: "Leather" }, featured: true },
  { id: 4, name: "Citizen Eco-Drive", category: "smart", price: 450, image: "images/citizen.png", badge: "Eco", description: "Never change a battery again. Light-powered Eco-Drive technology with modern styling and multi-function dial.", specs: { Case: "42mm steel", Movement: "Eco-Drive", Power: "6+ months dark", Crystal: "Mineral / Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 5, name: "Sports Chronograph", category: "sport", price: 2200, image: "images/sports.png", badge: null, description: "High-performance chronograph built for active lifestyles. Tachymeter scale and robust construction.", specs: { Case: "44mm steel", Movement: "Chronograph", Power: "48h", Crystal: "Sapphire", Water: "100m", Strap: "Rubber / Bracelet" }, featured: false },
  { id: 6, name: "Abyss Diver", category: "dive", price: 3200, image: "images/abyss.png", badge: null, description: "Professional dive watch with unidirectional bezel and excellent luminosity for underwater visibility.", specs: { Case: "42mm steel", Movement: "Automatic", Power: "42h", Crystal: "Sapphire", Water: "300m", Strap: "Rubber / Bracelet" }, featured: true },
  { id: 7, name: "Aurora Automatic", category: "vintage", price: 1650, image: "images/aurora automatic.png", badge: null, description: "Warm sunburst dial and classic automatic movement. Everyday elegance with vintage soul.", specs: { Case: "39mm steel", Movement: "Automatic", Power: "40h", Crystal: "Sapphire", Water: "50m", Strap: "Calf leather" }, featured: false },
  { id: 8, name: "Velocity Chrono", category: "sport", price: 2750, image: "images/velocity chrono.png", badge: "New", description: "Modern sport chronograph with high-contrast subdials and precise timing functions.", specs: { Case: "42mm steel", Movement: "Chronograph", Power: "50h", Crystal: "Sapphire", Water: "100m", Strap: "Leather / Bracelet" }, featured: true },
  { id: 9, name: "Pulse Chronograph", category: "sport", price: 3100, image: "images/pulse chrono.png", badge: null, description: "Integrated bracelet sport-luxury chronograph with refined dial layout for day-to-night versatility.", specs: { Case: "41.5mm steel", Movement: "Chronograph", Power: "55h", Crystal: "Sapphire", Water: "100m", Strap: "Integrated bracelet" }, featured: false },
  { id: 10, name: "Tide Master", category: "dive", price: 2450, image: "images/tide.png", badge: null, description: "Modern classic dive watch with vintage-inspired curves and excellent legibility.", specs: { Case: "41mm steel", Movement: "Automatic", Power: "45h", Crystal: "Domed sapphire", Water: "200m", Strap: "NATO / Rubber" }, featured: false },
  { id: 11, name: "Solstice Automatic", category: "vintage", price: 1450, image: "images/soltice.png", badge: null, description: "Clean geometry and excellent finishing. The everyday automatic that still feels special.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h", Crystal: "Sapphire", Water: "50m", Strap: "Leather / Bracelet" }, featured: false },
  { id: 12, name: "Wenger Field", category: "sport", price: 380, image: "images/wenger.png", badge: null, description: "Rugged field watch with Swiss reliability. Ideal for outdoor adventures and daily wear.", specs: { Case: "42mm steel", Movement: "Quartz", Power: "Battery", Crystal: "Mineral", Water: "100m", Strap: "Leather / Nylon" }, featured: false },
  { id: 13, name: "Seiko Heritage", category: "vintage", price: 890, image: "images/sieko.png", badge: null, description: "Japanese precision with classic design language. Outstanding value and reliability.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "41h", Crystal: "Hardlex / Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 14, name: "Banner Limited", category: "luxury", price: 5600, image: "images/banner.png", badge: "Limited", description: "Special edition piece showcasing the best of Alberto's curated luxury selection.", specs: { Case: "41mm steel / gold options", Movement: "Automatic", Power: "42h", Crystal: "Sapphire", Water: "50m", Strap: "Leather / Bracelet" }, featured: false },
  { id: 15, name: "Royal Oak Style", category: "luxury", price: 11200, image: "images/patek.png", badge: null, description: "Bold integrated bracelet design with sharp octagonal bezel. A statement luxury sports watch.", specs: { Case: "41mm steel", Movement: "Automatic", Power: "55h", Crystal: "Sapphire", Water: "50m", Strap: "Integrated bracelet" }, featured: false },
  { id: 16, name: "Submariner Inspired", category: "dive", price: 8900, image: "images/rolex.png", badge: null, description: "The ultimate tool watch aesthetic. Unidirectional bezel, luminous markers, and legendary presence.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "70h", Crystal: "Sapphire", Water: "300m", Strap: "Oyster bracelet" }, featured: true },
  { id: 17, name: "PRX Vintage", category: "vintage", price: 750, image: "images/tissot.png", badge: null, description: "1970s inspired integrated bracelet watch. Slim profile and elegant proportions.", specs: { Case: "40mm steel", Movement: "Automatic / Quartz", Power: "—", Crystal: "Sapphire", Water: "100m", Strap: "Integrated bracelet" }, featured: false },
  { id: 18, name: "Eco-Drive Sport", category: "smart", price: 520, image: "images/citizen.png", badge: "Eco", description: "Sporty Eco-Drive with chronograph functions and perpetual calendar. Powered by light.", specs: { Case: "44mm steel", Movement: "Eco-Drive Chrono", Power: "Light powered", Crystal: "Mineral", Water: "200m", Strap: "Bracelet" }, featured: false },
  { id: 19, name: "Racing Chrono", category: "sport", price: 2650, image: "images/sports.png", badge: null, description: "Motorsport inspired chronograph with tachymeter and high-contrast dial for quick reading.", specs: { Case: "43mm steel", Movement: "Chronograph", Power: "48h", Crystal: "Sapphire", Water: "100m", Strap: "Leather / Rubber" }, featured: false },
  { id: 20, name: "Deep Blue Pro", category: "dive", price: 3850, image: "images/abyss.png", badge: null, description: "Professional grade diver with helium escape valve and 300m water resistance.", specs: { Case: "44mm steel", Movement: "Automatic", Power: "42h", Crystal: "Sapphire", Water: "300m", Strap: "Rubber" }, featured: false },
  { id: 21, name: "Golden Aurora", category: "luxury", price: 4200, image: "images/aurora automatic.png", badge: null, description: "Champagne dial automatic with gold-tone accents. Warm elegance for formal occasions.", specs: { Case: "39mm steel / PVD", Movement: "Automatic", Power: "40h", Crystal: "Sapphire", Water: "50m", Strap: "Leather" }, featured: false },
  { id: 22, name: "Speedmaster Style", category: "sport", price: 3400, image: "images/velocity chrono.png", badge: null, description: "Manual-wind style chronograph aesthetic with racing heritage and clean subdials.", specs: { Case: "42mm steel", Movement: "Chronograph", Power: "48h", Crystal: "Hesalite / Sapphire", Water: "50m", Strap: "Leather / Nato" }, featured: true },
  { id: 23, name: "Pulse Sport", category: "sport", price: 2890, image: "images/pulse chrono.png", badge: null, description: "Sleek integrated design with vertical clutch chronograph. Perfect sport-luxury balance.", specs: { Case: "41mm steel", Movement: "Chronograph", Power: "55h", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet" }, featured: false },
  { id: 24, name: "Ocean Tide", category: "dive", price: 1980, image: "images/tide.png", badge: null, description: "Approachable dive watch with vintage curves and modern reliability. Great everyday beater.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h", Crystal: "Sapphire", Water: "200m", Strap: "Rubber / Nato" }, featured: false },
  { id: 25, name: "Midnight Solstice", category: "vintage", price: 1590, image: "images/soltice.png", badge: null, description: "Black dial automatic with applied indices. Minimalist and refined for dress or casual.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h", Crystal: "Sapphire", Water: "50m", Strap: "Leather" }, featured: false },
  { id: 26, name: "Alpine Field", category: "sport", price: 420, image: "images/wenger.png", badge: null, description: "Swiss field watch built for the outdoors. Clear dial, solid construction, great value.", specs: { Case: "42mm steel", Movement: "Quartz", Power: "Battery", Crystal: "Mineral", Water: "100m", Strap: "Leather" }, featured: false },
  { id: 27, name: "Seiko Prospex Style", category: "dive", price: 1150, image: "images/sieko.png", badge: null, description: "Japanese diver with excellent lume and solid bracelet. Outstanding quality for the price.", specs: { Case: "42mm steel", Movement: "Automatic", Power: "41h", Crystal: "Hardlex", Water: "200m", Strap: "Bracelet" }, featured: false },
  { id: 28, name: "Alberto Signature", category: "luxury", price: 6800, image: "images/banner.png", badge: "Exclusive", description: "House signature piece. Carefully selected finishing and exclusive availability at Alberto.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "42h", Crystal: "Sapphire", Water: "50m", Strap: "Alligator / Bracelet" }, featured: true }
];

/* ===== State ===== */
let cart = JSON.parse(localStorage.getItem('alberto_cart')) || [];
let currentFilter = 'all';
let currentSort = 'featured';
let checkoutStep = 1;
let shippingData = {};
let paymentMethod = 'card';
let orderId = null;

/* ===== DOM ===== */
const header = document.getElementById('header');
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart');
const checkoutBtn = document.getElementById('checkout-btn');
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const searchClose = document.getElementById('search-close');
const searchResults = document.getElementById('search-results');
const navSearchInput = document.getElementById('nav-search-input');
const navSearchDropdown = document.getElementById('nav-search-dropdown');
const productsGrid = document.getElementById('products-grid');
const featuredGrid = document.getElementById('featured-grid');
const modal = document.getElementById('product-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalContent = document.getElementById('modal-content');
const toast = document.getElementById('toast');
const sortSelect = document.getElementById('sort-select');
const noResults = document.getElementById('no-results');
const backToTop = document.getElementById('back-to-top');
const productsTitle = document.getElementById('products-title');

/* Checkout DOM */
const checkoutModal = document.getElementById('checkout-modal');
const checkoutOverlayEl = document.getElementById('checkout-overlay');
const checkoutClose = document.getElementById('checkout-close');
const checkoutSummary = document.getElementById('checkout-summary');
const checkoutTotalEl = document.getElementById('checkout-total');

/* ===== Helpers ===== */
function formatPrice(price) {
  return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function saveCart() {
  localStorage.setItem('alberto_cart', JSON.stringify(cart));
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/* ===== Visitor Counter ===== */
function initVisitorCount() {
  let count = parseInt(localStorage.getItem('alberto_visitors') || '0', 10);
  const sessionKey = 'alberto_visited_session';
  if (!sessionStorage.getItem(sessionKey)) {
    count += 1;
    localStorage.setItem('alberto_visitors', String(count));
    sessionStorage.setItem(sessionKey, '1');
  }
  document.getElementById('visitor-number').textContent = count.toLocaleString();
}

/* ===== Ticker (Date, Time, Location) ===== */
function updateTicker(locationText = 'Locating...') {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const text = `📅 ${dateStr}  •  🕐 ${timeStr}  •  📍 ${locationText}  •  Alberto Watch Company — Finest Luxury Timepieces & Expert Repair Services  •  `;
  document.getElementById('ticker-content').textContent = text;
  document.getElementById('ticker-content-2').textContent = text;
}

function initGeolocation() {
  updateTicker('Detecting location...');
  if (!navigator.geolocation) {
    updateTicker('Location unavailable');
    setInterval(() => updateTicker('Location unavailable'), 1000);
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      // Use reverse geocoding via free API or just show coords
      fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
        .then(r => r.json())
        .then(data => {
          const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state || 'Your location';
          const country = data.address?.country || '';
          const loc = country ? `${city}, ${country}` : city;
          updateTicker(loc);
          setInterval(() => updateTicker(loc), 1000);
        })
        .catch(() => {
          const loc = `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;
          updateTicker(loc);
          setInterval(() => updateTicker(loc), 1000);
        });
    },
    () => {
      updateTicker('Location access denied');
      setInterval(() => updateTicker('Location access denied'), 1000);
    },
    { timeout: 8000 }
  );
}

/* ===== Cart ===== */
function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  cartCountEl.textContent = count;
  cartTotalEl.textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Discover our collection.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-qty">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
}

function addToCart(id, qty = 1) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty });
  }
  saveCart();
  showToast(`${product.name} added to cart`);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  showToast('Item removed from cart');
}

function clearCart() {
  cart = [];
  saveCart();
  showToast('Cart cleared');
}

/* ===== Product Rendering ===== */
function getFilteredProducts() {
  let list;
  if (currentFilter === 'all') {
    list = [...products];
  } else if (currentFilter === 'chronograph') {
    list = products.filter(p => p.category === 'chronograph' || p.category === 'sport' || /chrono/i.test(p.name));
  } else if (currentFilter === 'automatic') {
    list = products.filter(p => p.category === 'automatic' || p.category === 'vintage' || /automatic|solstice|aurora/i.test(p.name));
  } else if (currentFilter === 'dress') {
    list = products.filter(p => p.category === 'dress' || p.category === 'vintage' || p.category === 'luxury' || /classic|solstice|heritage|signature/i.test(p.name));
  } else if (currentFilter === 'field') {
    list = products.filter(p => p.category === 'field' || /field|wenger|alpine/i.test(p.name) || p.category === 'sport');
  } else if (currentFilter === 'limited') {
    list = products.filter(p => p.badge === 'Limited' || p.badge === 'Exclusive' || p.badge === 'Signature' || /limited|signature|banner/i.test(p.name));
  } else {
    list = products.filter(p => p.category === currentFilter);
  }
  if (currentSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (currentSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  return list;
}

function renderProductCard(p) {
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-img-wrap" onclick="openProductModal(${p.id})">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="quick-add" onclick="event.stopPropagation(); addToCart(${p.id})" aria-label="Add to cart">+</button>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <h3 class="product-name" onclick="openProductModal(${p.id})">${p.name}</h3>
        <div class="product-bottom">
          <div class="product-price">${formatPrice(p.price)}</div>
          <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const list = getFilteredProducts();
  productsGrid.innerHTML = list.map(renderProductCard).join('');
  noResults.style.display = list.length === 0 ? 'block' : 'none';
  const titles = {
    all: 'All Watches', luxury: 'Luxury Collection', vintage: 'Vintage Collection',
    smart: 'Smart Watches', sport: 'Sport Collection', dive: 'Dive Collection',
    chronograph: 'Chronograph Collection', automatic: 'Automatic Collection',
    dress: 'Dress Watches', field: 'Field Watches', limited: 'Limited Edition'
  };
  productsTitle.textContent = titles[currentFilter] || 'All Watches';
}

function renderFeatured() {
  const featured = products.filter(p => p.featured).slice(0, 4);
  featuredGrid.innerHTML = featured.map(renderProductCard).join('');
}

function renderPriceList() {
  const tbody = document.getElementById('price-table-body');
  tbody.innerHTML = products
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(p => `
      <tr>
        <td>${p.name}</td>
        <td style="text-transform:capitalize">${p.category}</td>
        <td class="price">${formatPrice(p.price)}</td>
        <td><button class="btn btn-outline btn-sm" onclick="addToCart(${p.id})">Add</button></td>
      </tr>
    `).join('');
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = products.map(p => `
    <div class="gallery-item" onclick="openProductModal(${p.id})">
      <img src="${p.image}" alt="${p.name}" loading="lazy" />
    </div>
  `).join('');
}

/* ===== Product Modal ===== */
function openProductModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  modalContent.innerHTML = `
    <div class="product-modal-grid">
      <div class="product-modal-img">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="product-modal-info">
        <div class="product-cat">${p.category}</div>
        <h2>${p.name}</h2>
        <div class="price">${formatPrice(p.price)}</div>
        <p class="desc">${p.description}</p>
        <ul class="specs-list">
          ${Object.entries(p.specs).map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('')}
        </ul>
        <div class="modal-actions">
          <button class="btn btn-primary" onclick="addToCart(${p.id}); closeProductModal();">Add to Cart</button>
          <button class="btn btn-outline" onclick="closeProductModal()">Close</button>
        </div>
      </div>
    </div>
  `;
  modal.classList.add('open');
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  modal.classList.remove('open');
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== Search (navbar compact + overlay fallback) ===== */
function renderNavSearchResults(q) {
  if (!q) {
    navSearchDropdown.classList.remove('open');
    navSearchDropdown.innerHTML = '';
    return;
  }
  const matches = products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  ).slice(0, 8);
  if (!matches.length) {
    navSearchDropdown.innerHTML = '<div class="nav-search-empty">No watches found</div>';
  } else {
    navSearchDropdown.innerHTML = matches.map(p => `
      <div class="nav-search-item" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <strong>${p.name}</strong>
          <span>${p.category} · ${formatPrice(p.price)}</span>
        </div>
      </div>
    `).join('');
    navSearchDropdown.querySelectorAll('.nav-search-item').forEach(item => {
      item.addEventListener('click', () => {
        openProductModal(parseInt(item.dataset.id, 10));
        navSearchInput.value = '';
        navSearchDropdown.classList.remove('open');
      });
    });
  }
  navSearchDropdown.classList.add('open');
}

if (navSearchInput) {
  navSearchInput.addEventListener('input', (e) => {
    renderNavSearchResults(e.target.value.trim().toLowerCase());
  });
  navSearchInput.addEventListener('focus', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (q) renderNavSearchResults(q);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#nav-search')) {
      navSearchDropdown.classList.remove('open');
    }
  });
}

function closeSearch() {
  if (searchOverlay) searchOverlay.classList.remove('open');
}
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) { searchResults.innerHTML = ''; return; }
    const matches = products.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
    searchResults.innerHTML = matches.length
      ? matches.map(p => `
          <div class="search-result-item" onclick="openProductModal(${p.id}); closeSearch();">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <strong>${p.name}</strong>
              <div style="font-size:0.85rem;color:var(--text-muted)">${p.category} · ${formatPrice(p.price)}</div>
            </div>
          </div>
        `).join('')
      : '<p style="color:var(--text-muted);padding:1rem;">No watches found.</p>';
  });
}
if (searchClose) searchClose.addEventListener('click', closeSearch);
if (searchOverlay) searchOverlay.addEventListener('click', (e) => { if (e.target === searchOverlay) closeSearch(); });

/* ===== Checkout Multi-Step ===== */
function openCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }
  checkoutStep = 1;
  updateCheckoutSteps();
  renderCheckoutSummary();
  checkoutModal.classList.add('open');
  checkoutOverlayEl.classList.add('open');
  closeCart();
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  checkoutModal.classList.remove('open');
  checkoutOverlayEl.classList.remove('open');
  document.body.style.overflow = '';
}

function updateCheckoutSteps() {
  document.querySelectorAll('.checkout-steps .step').forEach(s => {
    const n = parseInt(s.dataset.step, 10);
    s.classList.toggle('active', n === checkoutStep);
    s.classList.toggle('done', n < checkoutStep);
  });
  document.querySelectorAll('.checkout-step-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`step-${checkoutStep}`).classList.add('active');
}

function renderCheckoutSummary() {
  checkoutSummary.innerHTML = cart.map(item => `
    <div class="checkout-summary-item">
      <span>${item.name} × ${item.qty}</span>
      <span>${formatPrice(item.price * item.qty)}</span>
    </div>
  `).join('');
  checkoutTotalEl.textContent = formatPrice(getCartTotal());
}

function goToStep(step) {
  checkoutStep = step;
  updateCheckoutSteps();
  if (step === 1) renderCheckoutSummary();
}

/* Payment method toggle */
document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    paymentMethod = e.target.value;
    document.getElementById('card-form').style.display = paymentMethod === 'card' ? 'block' : 'none';
  });
});

/* Card input formatting */
document.getElementById('card-number')?.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 16);
  e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
});
document.getElementById('card-expiry')?.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4);
  if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
  e.target.value = v;
});

/* Checkout navigation */
document.getElementById('to-shipping').addEventListener('click', () => goToStep(2));
document.getElementById('back-to-review').addEventListener('click', () => goToStep(1));
document.getElementById('back-to-cart').addEventListener('click', () => { closeCheckout(); openCart(); });
document.getElementById('back-to-shipping').addEventListener('click', () => goToStep(2));

document.getElementById('shipping-form').addEventListener('submit', (e) => {
  e.preventDefault();
  shippingData = {
    fname: document.getElementById('ship-fname').value.trim(),
    lname: document.getElementById('ship-lname').value.trim(),
    email: document.getElementById('ship-email').value.trim(),
    phone: document.getElementById('ship-phone').value.trim(),
    address: document.getElementById('ship-address').value.trim(),
    city: document.getElementById('ship-city').value.trim(),
    state: document.getElementById('ship-state').value.trim(),
    zip: document.getElementById('ship-zip').value.trim(),
    country: document.getElementById('ship-country').value,
    notes: document.getElementById('ship-notes').value.trim()
  };
  goToStep(3);
});

document.getElementById('to-confirm').addEventListener('click', () => {
  if (paymentMethod === 'card') {
    const num = document.getElementById('card-number').value.replace(/\s/g, '');
    const exp = document.getElementById('card-expiry').value;
    const cvc = document.getElementById('card-cvc').value;
    const name = document.getElementById('card-name').value.trim();
    if (num.length < 15 || !exp || cvc.length < 3 || !name) {
      showToast('Please complete card details');
      return;
    }
  }
  // Generate mock order
  orderId = 'ALB-' + Date.now().toString(36).toUpperCase();
  const methodLabels = { card: 'Credit/Debit Card', paypal: 'PayPal', bank: 'Bank Transfer', cod: 'Cash on Delivery' };
  document.getElementById('order-details').innerHTML = `
    <p><strong>Order ID:</strong> ${orderId}</p>
    <p><strong>Customer:</strong> ${shippingData.fname} ${shippingData.lname}</p>
    <p><strong>Email:</strong> ${shippingData.email}</p>
    <p><strong>Phone:</strong> ${shippingData.phone}</p>
    <p><strong>Ship to:</strong> ${shippingData.address}, ${shippingData.city}, ${shippingData.state} ${shippingData.zip}</p>
    <p><strong>Payment:</strong> ${methodLabels[paymentMethod] || paymentMethod}</p>
    <p><strong>Total:</strong> ${formatPrice(getCartTotal())}</p>
    <p style="margin-top:0.75rem;color:var(--text-muted);font-size:0.85rem;">Items: ${cart.map(i => `${i.name} ×${i.qty}`).join(', ')}</p>
  `;
  // Clear cart after order
  cart = [];
  saveCart();
  goToStep(4);
});

document.getElementById('finish-order').addEventListener('click', () => {
  closeCheckout();
  showToast('Thank you for your order!');
});

/* ===== Cart open/close ===== */
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

/* ===== Navigation & Scroll ===== */
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('visible', window.scrollY > 600);

  const sections = ['home', 'products', 'technology', 'gallery', 'store-locator', 'support', 'about', 'contact'];
  let current = 'home';
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 140) current = id;
  }
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
});

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('open');
  });
});

/* Category filter */
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', () => {
    currentFilter = card.dataset.filter || 'all';
    renderProducts();
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  });
});
document.querySelectorAll('[data-filter-link]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    currentFilter = a.dataset.filterLink;
    renderProducts();
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  });
});

sortSelect.addEventListener('change', () => {
  currentSort = sortSelect.value;
  renderProducts();
});

/* Event listeners */
cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', openCheckout);
checkoutClose.addEventListener('click', closeCheckout);
checkoutOverlayEl.addEventListener('click', closeCheckout);
modalClose.addEventListener('click', closeProductModal);
modalOverlay.addEventListener('click', closeProductModal);

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent! We will get back to you soon.');
  e.target.reset();
});

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', () => {
  initVisitorCount();
  initGeolocation();
  updateCartUI();
  renderFeatured();
  renderProducts();
  renderPriceList();
  renderGallery();
  // Default hide card form only if not card — already shown by default
  document.getElementById('card-form').style.display = 'block';
});

// Expose for inline onclick
window.addToCart = addToCart;
window.changeQty = changeQty;
window.removeFromCart = removeFromCart;
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.closeSearch = closeSearch;
window.showToast = showToast;
