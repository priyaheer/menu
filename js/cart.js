/* ============================================
   VELOUR RESTAURANT - CART JAVASCRIPT
============================================ */

'use strict';

const CART_KEY = 'velour_cart';
const DELIVERY_FEE = 4.99;
const TAX_RATE = 0.08;

/* ---- CART STORAGE ---- */
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

/* ---- ADD TO CART ---- */
function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.quantity = Math.min(existing.quantity + (item.quantity || 1), 10);
  } else {
    cart.push({ ...item, quantity: item.quantity || 1 });
  }
  saveCart(cart);
  showToast('success', 'Added to cart!', `${item.name} has been added.`);
  renderCartPage();
}

/* ---- REMOVE FROM CART ---- */
function removeFromCart(itemId) {
  const cart = getCart().filter(i => i.id !== itemId);
  saveCart(cart);
  renderCartPage();
  showToast('info', 'Removed', 'Item removed from cart.');
}

/* ---- UPDATE QUANTITY ---- */
function updateQuantity(itemId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === itemId);
  if (item) {
    item.quantity = Math.max(1, Math.min(item.quantity + delta, 10));
    saveCart(cart);
    renderCartPage();
  }
}

/* ---- CALCULATE TOTALS ---- */
function calculateTotals(cart, couponDiscount = 0) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = subtotal * couponDiscount;
  const taxable = subtotal - discount;
  const tax = taxable * TAX_RATE;
  const delivery = cart.length > 0 ? DELIVERY_FEE : 0;
  const total = taxable + tax + delivery;
  return { subtotal, discount, tax, delivery, total };
}

/* ---- VALID COUPONS ---- */
const COUPONS = {
  'VELOUR10': 0.10,
  'SAVE20': 0.20,
  'FIRSTORDER': 0.15,
  'WELCOME25': 0.25,
};
let activeCoupon = 0;

/* ---- RENDER CART PAGE ---- */
function renderCartPage() {
  const cartContainer = document.getElementById('cart-items');
  const cartSummary = document.getElementById('cart-summary');
  const emptyState = document.getElementById('cart-empty');
  if (!cartContainer) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartContainer.style.display = 'none';
    if (cartSummary) cartSummary.style.display = 'none';
    if (emptyState) emptyState.style.display = 'flex';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  cartContainer.style.display = 'block';
  if (cartSummary) cartSummary.style.display = 'block';

  cartContainer.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        <p class="cart-item-category">${item.category || ''}</p>
        <div class="cart-item-price-row">
          <span class="cart-item-unit-price">$${item.price.toFixed(2)} each</span>
        </div>
      </div>
      <div class="cart-item-controls">
        <div class="qty-control">
          <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
          <span class="qty-num">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
        </div>
        <span class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</span>
        <button class="cart-remove-btn" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
      </div>
    </div>
  `).join('');

  renderSummary();
}

function renderSummary() {
  const summaryEl = document.getElementById('cart-summary');
  if (!summaryEl) return;
  const cart = getCart();
  const { subtotal, discount, tax, delivery, total } = calculateTotals(cart, activeCoupon);

  summaryEl.querySelector('.summary-subtotal').textContent = `$${subtotal.toFixed(2)}`;
  summaryEl.querySelector('.summary-discount').textContent = discount > 0 ? `-$${discount.toFixed(2)}` : '$0.00';
  summaryEl.querySelector('.summary-tax').textContent = `$${tax.toFixed(2)}`;
  summaryEl.querySelector('.summary-delivery').textContent = `$${delivery.toFixed(2)}`;
  summaryEl.querySelector('.summary-total').textContent = `$${total.toFixed(2)}`;

  const discountRow = summaryEl.querySelector('.summary-discount-row');
  if (discountRow) discountRow.style.display = discount > 0 ? 'flex' : 'none';
}

/* ---- COUPON CODE ---- */
const couponForm = document.getElementById('coupon-form');
if (couponForm) {
  couponForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = couponForm.querySelector('input');
    const code = input?.value.trim().toUpperCase();
    const feedbackEl = document.getElementById('coupon-feedback');

    if (COUPONS[code] !== undefined) {
      activeCoupon = COUPONS[code];
      if (feedbackEl) {
        feedbackEl.textContent = `✓ Code applied! ${Math.round(activeCoupon * 100)}% discount`;
        feedbackEl.className = 'coupon-feedback success';
      }
      renderSummary();
      showToast('success', 'Coupon applied!', `${Math.round(activeCoupon * 100)}% discount activated.`);
    } else {
      activeCoupon = 0;
      if (feedbackEl) {
        feedbackEl.textContent = '✕ Invalid coupon code';
        feedbackEl.className = 'coupon-feedback error';
      }
      renderSummary();
    }
  });
}

/* ---- CHECKOUT ---- */
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    const cart = getCart();
    if (cart.length === 0) {
      showToast('error', 'Cart is empty', 'Add items before checking out.');
      return;
    }
    // Demo checkout
    showToast('success', 'Order placed!', 'Thank you! Your order is being prepared. 🎉');
    setTimeout(() => {
      localStorage.removeItem(CART_KEY);
      updateCartCount();
      renderCartPage();
    }, 1500);
  });
}

/* ---- ADD TO CART FROM MENU/HOME BUTTONS ---- */
document.querySelectorAll('[data-add-cart]').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('[data-item]');
    if (!card) return;
    const item = JSON.parse(card.dataset.item);
    const qtyEl = card.querySelector('.qty-num');
    const qty = qtyEl ? parseInt(qtyEl.textContent) : 1;
    addToCart({ ...item, quantity: qty });

    btn.textContent = '✓ Added';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.classList.remove('added');
    }, 1800);
  });
});

/* ---- INIT ---- */
updateCartCount();
renderCartPage();

/* Export for other scripts */
window.addToCart = addToCart;
window.updateCartCount = updateCartCount;