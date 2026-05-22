/* ============================================
   VELOUR RESTAURANT - MENU JAVASCRIPT
============================================ */

'use strict';

/* ---- MENU DATA ---- */
const MENU_ITEMS = [
  // Pizza
  { id: 'p1', name: 'Truffle Margherita', category: 'pizza', price: 22.99, rating: 4.8, reviews: 234, desc: 'San Marzano tomatoes, fresh buffalo mozzarella, black truffle oil, fresh basil, sea salt flakes.', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', badge: 'Chef\'s Pick', calories: 680, tags: ['Vegetarian', 'Wood-fired', 'Truffle'], popular: true },
  { id: 'p2', name: 'Prosciutto & Arugula', category: 'pizza', price: 26.99, rating: 4.7, reviews: 187, desc: 'Crispy Parma ham, peppery arugula, shaved parmesan, lemon zest, extra virgin olive oil.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', badge: 'Popular', calories: 720, tags: ['Meat', 'Thin crust'], popular: true },
  { id: 'p3', name: 'Spicy Diavola', category: 'pizza', price: 21.99, rating: 4.6, reviews: 156, desc: 'Spicy salami, Calabrian chili, smoked mozzarella, red peppers, fresh basil.', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80', badge: null, calories: 750, tags: ['Spicy', 'Meat'], popular: false },
  { id: 'p4', name: 'Four Cheese Bianco', category: 'pizza', price: 24.99, rating: 4.9, reviews: 298, desc: 'Ricotta, gorgonzola, taleggio, mozzarella, walnuts, honey drizzle, fresh thyme.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', badge: 'Best Seller', calories: 820, tags: ['Vegetarian', 'White pizza'], popular: true },
  
  // Burgers
  { id: 'b1', name: 'The Velour Classic', category: 'burgers', price: 18.99, rating: 4.9, reviews: 412, desc: 'Prime 200g beef patty, aged cheddar, caramelized onions, house-made pickles, special sauce, brioche bun.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', badge: 'Best Seller', calories: 890, tags: ['Beef', 'House Special'], popular: true },
  { id: 'b2', name: 'Truffle Mushroom Melt', category: 'burgers', price: 22.99, rating: 4.8, reviews: 267, desc: 'Wagyu beef, sautéed wild mushrooms, truffle aioli, gruyère cheese, crispy shallots.', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80', badge: 'Premium', calories: 950, tags: ['Wagyu', 'Truffle'], popular: true },
  { id: 'b3', name: 'Crispy Chicken Bao', category: 'burgers', price: 17.99, rating: 4.7, reviews: 198, desc: 'Buttermilk fried chicken, Asian slaw, sriracha mayo, pickled cucumber, steamed bao buns.', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80', badge: null, calories: 760, tags: ['Chicken', 'Asian'], popular: false },
  { id: 'b4', name: 'Garden Smash Burger', category: 'burgers', price: 16.99, rating: 4.5, reviews: 143, desc: 'Plant-based smash patty, vegan cheese, avocado, tomato jam, lettuce, vegan brioche bun.', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80', badge: 'Vegan', calories: 620, tags: ['Vegan', 'Plant-based'], popular: false },
  
  // Drinks
  { id: 'd1', name: 'Aged Negroni', category: 'drinks', price: 16.99, rating: 4.8, reviews: 178, desc: 'Barrel-aged gin, Campari, sweet vermouth, orange twist. A bold and bittersweet classic.', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80', badge: 'Signature', calories: 210, tags: ['Cocktail', 'Gin', 'Barrel-aged'], popular: true },
  { id: 'd2', name: 'Velour Sunset', category: 'drinks', price: 14.99, rating: 4.9, reviews: 321, desc: 'Tequila, Aperol, passion fruit, lime, chili salt rim. Our most Instagrammed drink.', image: 'https://images.unsplash.com/photo-1560508180-03f285f67ded?w=400&q=80', badge: 'Most Popular', calories: 180, tags: ['Cocktail', 'Tequila', 'Tropical'], popular: true },
  { id: 'd3', name: 'Champagne Elderflower', category: 'drinks', price: 18.99, rating: 4.7, reviews: 134, desc: 'Premium Champagne, St-Germain elderflower, cucumber, fresh mint. Elegant and refreshing.', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80', badge: null, calories: 150, tags: ['Champagne', 'Floral'], popular: false },
  { id: 'd4', name: 'Matcha Ceremonial', category: 'drinks', price: 9.99, rating: 4.6, reviews: 89, desc: 'Ceremonial-grade matcha, oat milk, vanilla, a touch of honey. Earthy and soothing.', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80', badge: 'Non-Alcoholic', calories: 120, tags: ['Non-alcoholic', 'Hot', 'Matcha'], popular: false },
  
  // Desserts
  { id: 'ds1', name: 'Dark Chocolate Soufflé', category: 'desserts', price: 14.99, rating: 5.0, reviews: 289, desc: 'Valrhona 70% dark chocolate soufflé with vanilla bean crème anglaise. Order 20 min in advance.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80', badge: '⭐ Perfect Score', calories: 480, tags: ['Chocolate', 'Hot', 'Must Try'], popular: true },
  { id: 'ds2', name: 'Mango Panna Cotta', category: 'desserts', price: 12.99, rating: 4.8, reviews: 201, desc: 'Silky vanilla panna cotta, fresh mango coulis, mango pearls, crushed coconut tuile.', image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=400&q=80', badge: 'New', calories: 340, tags: ['Fruity', 'Cold', 'Light'], popular: true },
  { id: 'ds3', name: 'Pistachio Crème Brûlée', category: 'desserts', price: 13.99, rating: 4.9, reviews: 245, desc: 'Classic French crème brûlée infused with Sicilian pistachio, caramelized sugar crust.', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80', badge: null, calories: 420, tags: ['French', 'Classic', 'Nutty'], popular: true },
  
  // Indian Food
  { id: 'i1', name: 'Butter Chicken Royal', category: 'indian', price: 19.99, rating: 4.9, reviews: 367, desc: 'Tandoori chicken in rich, velvety tomato-butter sauce. Served with saffron basmati rice and naan.', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80', badge: 'Most Loved', calories: 680, tags: ['Curry', 'Mild', 'Gluten-free'], popular: true },
  { id: 'i2', name: 'Lamb Rogan Josh', category: 'indian', price: 23.99, rating: 4.8, reviews: 212, desc: 'Slow-braised lamb in Kashmiri spices, whole garam masala, yogurt, served with aromatic biryani.', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80', badge: null, calories: 780, tags: ['Lamb', 'Spicy', 'Kashmir'], popular: false },
  { id: 'i3', name: 'Palak Paneer', category: 'indian', price: 17.99, rating: 4.7, reviews: 178, desc: 'Fresh cottage cheese cubes in creamy spinach sauce, cumin, garlic, ginger, with ghee-roasted naan.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80', badge: 'Vegetarian', calories: 520, tags: ['Vegetarian', 'Spinach', 'Paneer'], popular: false },
  
  // Chinese
  { id: 'c1', name: 'Peking Duck', category: 'chinese', price: 34.99, rating: 4.9, reviews: 156, desc: 'Whole-roasted Peking duck, crispy skin, pancakes, hoisin sauce, scallions, cucumber.', image: 'https://images.unsplash.com/photo-1569565538049-7f79e05e9484?w=400&q=80', badge: 'Signature', calories: 920, tags: ['Duck', 'Traditional', 'Sharing'], popular: true },
  { id: 'c2', name: 'Dim Sum Platter', category: 'chinese', price: 24.99, rating: 4.8, reviews: 289, desc: 'Selection of har gow, siu mai, char siu bao, and crystal dumplings. Steamed to perfection.', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80', badge: 'Sharing', calories: 460, tags: ['Dumplings', 'Steamed', 'Sharing'], popular: true },
  { id: 'c3', name: 'Wok-Fried Lobster', category: 'chinese', price: 42.99, rating: 4.9, reviews: 98, desc: 'Fresh Maine lobster stir-fried with ginger, scallion, black bean sauce. Premium seafood experience.', image: 'https://images.unsplash.com/photo-1559181567-c3190aca4d36?w=400&q=80', badge: 'Premium', calories: 580, tags: ['Seafood', 'Lobster', 'Premium'], popular: false },
  
  // Pasta
  { id: 'pa1', name: 'Black Truffle Tagliatelle', category: 'pasta', price: 28.99, rating: 5.0, reviews: 312, desc: 'Hand-rolled egg tagliatelle, black truffle shavings, parmesan foam, chives. A pure luxury.', image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=400&q=80', badge: 'Premium', calories: 640, tags: ['Truffle', 'Handmade', 'Luxury'], popular: true },
  { id: 'pa2', name: 'Lobster Bisque Risotto', category: 'pasta', price: 32.99, rating: 4.9, reviews: 178, desc: 'Carnaroli risotto with lobster bisque, poached lobster tail, bisque foam, chervil oil.', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80', badge: 'Chef\'s Fav', calories: 720, tags: ['Seafood', 'Risotto', 'Premium'], popular: true },
  { id: 'pa3', name: 'Spaghetti alla Carbonara', category: 'pasta', price: 21.99, rating: 4.8, reviews: 421, desc: 'Traditional Roman carbonara with guanciale, Pecorino Romano, egg yolk, black pepper. Classic perfection.', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80', badge: 'Classic', calories: 580, tags: ['Traditional', 'Pork', 'Roman'], popular: true },
];

/* ---- INIT ---- */
let filteredItems = [...MENU_ITEMS];
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'popular';

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  // Count update
  const countEl = document.getElementById('results-count');
  if (countEl) countEl.textContent = `${filteredItems.length} items`;

  if (filteredItems.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <span class="no-results-icon">🔍</span>
        <h3>No dishes found</h3>
        <p>Try a different search or category</p>
      </div>`;
    return;
  }

  grid.innerHTML = filteredItems.map(item => `
    <div class="menu-card reveal" 
         data-item='${JSON.stringify({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category })}'>
      <div class="menu-card-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="menu-card-actions">
          <button class="action-btn like-btn" data-id="${item.id}" title="Favorite">♡</button>
          <button class="action-btn quick-view-btn" data-id="${item.id}" title="Quick View">⤢</button>
        </div>
        ${item.badge ? `<span class="menu-card-badge ${item.badge === 'Vegan' ? 'veg' : ''}">${item.badge}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <h3 class="menu-card-name">${item.name}</h3>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-rating">
          <span class="stars-row">${'★'.repeat(Math.round(item.rating))}${'☆'.repeat(5 - Math.round(item.rating))}</span>
          <span class="rating-num">${item.rating} (${item.reviews})</span>
        </div>
        <div class="menu-card-footer">
          <span class="menu-card-price">$${item.price.toFixed(2)}</span>
          <div style="display:flex;align-items:center;gap:8px">
            <div class="qty-control">
              <button class="qty-btn qty-minus">−</button>
              <span class="qty-num">1</span>
              <button class="qty-btn qty-plus">+</button>
            </div>
            <button class="add-cart-btn" data-add-cart>Add</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Re-attach event listeners
  attachMenuListeners();
  reObserveReveal();
  updateLikeBtns();
}

function attachMenuListeners() {
  // Quantity controls
  document.querySelectorAll('.menu-card .qty-minus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const numEl = e.target.closest('.qty-control').querySelector('.qty-num');
      let qty = parseInt(numEl.textContent);
      if (qty > 1) numEl.textContent = qty - 1;
    });
  });
  document.querySelectorAll('.menu-card .qty-plus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const numEl = e.target.closest('.qty-control').querySelector('.qty-num');
      let qty = parseInt(numEl.textContent);
      if (qty < 10) numEl.textContent = qty + 1;
    });
  });

  // Add to cart
  document.querySelectorAll('.menu-card .add-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.menu-card');
      const rawItem = JSON.parse(card.dataset.item);
      const qty = parseInt(card.querySelector('.qty-num').textContent);
      const fullItem = MENU_ITEMS.find(i => i.id === rawItem.id);
      if (window.addToCart) {
        window.addToCart({ ...rawItem, name: fullItem?.name || rawItem.name, quantity: qty });
      }
      btn.textContent = '✓ Added';
      btn.classList.add('added');
      setTimeout(() => {
        btn.textContent = 'Add';
        btn.classList.remove('added');
      }, 1800);
    });
  });

  // Like buttons
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const liked = toggleLike(id);
      btn.textContent = liked ? '♥' : '♡';
      btn.classList.toggle('liked', liked);
    });
  });

  // Quick view
  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      openQuickView(id);
    });
  });
}

/* ---- LIKES ---- */
function getLikes() { return JSON.parse(localStorage.getItem('velour_likes') || '[]'); }
function toggleLike(id) {
  const likes = getLikes();
  const idx = likes.indexOf(id);
  if (idx >= 0) { likes.splice(idx, 1); }
  else { likes.push(id); }
  localStorage.setItem('velour_likes', JSON.stringify(likes));
  return idx < 0;
}
function updateLikeBtns() {
  const likes = getLikes();
  document.querySelectorAll('.like-btn').forEach(btn => {
    const liked = likes.includes(btn.dataset.id);
    btn.textContent = liked ? '♥' : '♡';
    btn.classList.toggle('liked', liked);
  });
}

/* ---- QUICK VIEW ---- */
function openQuickView(id) {
  const item = MENU_ITEMS.find(i => i.id === id);
  if (!item) return;
  const modal = document.getElementById('quickViewModal');
  if (!modal) return;

  modal.querySelector('.qv-img').src = item.image;
  modal.querySelector('.qv-name').textContent = item.name;
  modal.querySelector('.qv-desc').textContent = item.desc;
  modal.querySelector('.qv-price').textContent = `$${item.price.toFixed(2)}`;
  modal.querySelector('.qv-calories').textContent = `${item.calories} cal`;
  modal.querySelector('.qv-rating').textContent = `${'★'.repeat(Math.round(item.rating))} ${item.rating} (${item.reviews} reviews)`;

  const tagsEl = modal.querySelector('.qv-tags');
  tagsEl.innerHTML = item.tags.map(t => `<span class="qv-tag">${t}</span>`).join('');

  const addBtn = modal.querySelector('.qv-add-btn');
  if (addBtn) {
    addBtn.onclick = () => {
      if (window.addToCart) window.addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category, quantity: 1 });
      modal.classList.remove('active');
    };
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

const quickViewModal = document.getElementById('quickViewModal');
if (quickViewModal) {
  quickViewModal.querySelector('.quick-view-close')?.addEventListener('click', () => {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
  });
  quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) {
      quickViewModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* ---- FILTERING & SEARCHING ---- */
function applyFilters() {
  filteredItems = MENU_ITEMS.filter(item => {
    const matchCat = currentCategory === 'all' || item.category === currentCategory;
    const matchSearch = !currentSearch ||
      item.name.toLowerCase().includes(currentSearch) ||
      item.desc.toLowerCase().includes(currentSearch) ||
      item.tags.some(t => t.toLowerCase().includes(currentSearch));
    return matchCat && matchSearch;
  });

  // Sort
  if (currentSort === 'price-low') filteredItems.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-high') filteredItems.sort((a, b) => b.price - a.price);
  else if (currentSort === 'rating') filteredItems.sort((a, b) => b.rating - a.rating);
  else if (currentSort === 'popular') filteredItems.sort((a, b) => b.reviews - a.reviews);
  else if (currentSort === 'name') filteredItems.sort((a, b) => a.name.localeCompare(b.name));

  renderMenu();
  updateCatCounts();
}

function updateCatCounts() {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    const cat = btn.dataset.cat;
    const countEl = btn.querySelector('.cat-count');
    if (!countEl) return;
    const count = cat === 'all' ? MENU_ITEMS.length : MENU_ITEMS.filter(i => i.category === cat).length;
    countEl.textContent = count;
  });
}

/* ---- CATEGORY BUTTONS ---- */
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.cat;
    applyFilters();
  });
});

/* ---- SEARCH ---- */
const searchInput = document.getElementById('menu-search');
if (searchInput) {
  let searchTimer;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      currentSearch = e.target.value.toLowerCase().trim();
      applyFilters();
    }, 300);
  });
}

/* ---- SORT ---- */
const sortSelect = document.getElementById('menu-sort');
if (sortSelect) {
  sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    applyFilters();
  });
}

/* ---- RE-OBSERVE REVEAL ANIMATIONS ---- */
function reObserveReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal:not(.revealed)').forEach(el => observer.observe(el));
}

/* ---- INIT ---- */
if (document.getElementById('menu-grid')) {
  applyFilters();
}

/* Also init featured dish data for home page */
const featuredDishes = MENU_ITEMS.filter(i => i.popular).slice(0, 6);
const featuredSlider = document.querySelector('.dishes-slider');
if (featuredSlider) {
  featuredSlider.innerHTML = featuredDishes.map(item => `
    <div class="dish-card" data-item='${JSON.stringify({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category })}'>
      <div class="dish-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        ${item.badge ? `<span class="dish-badge">${item.badge}</span>` : ''}
        <div class="dish-overlay"></div>
      </div>
      <div class="dish-body">
        <h3 class="dish-name">${item.name}</h3>
        <p class="dish-desc">${item.desc.substring(0, 80)}...</p>
        <div class="dish-footer">
          <span class="dish-price">$${item.price.toFixed(2)}</span>
          <div class="dish-rating">
            <span class="stars">${'★'.repeat(Math.round(item.rating))}</span>
            <span>${item.rating}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}