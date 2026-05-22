/* ============================================
   VELOUR RESTAURANT - ADMIN DASHBOARD JS
============================================ */

'use strict';

/* ---- SIDEBAR NAVIGATION ---- */
const sidebarItems = document.querySelectorAll('.sidebar-item');
const adminPanels = document.querySelectorAll('.admin-panel');

sidebarItems.forEach(item => {
  item.addEventListener('click', () => {
    const target = item.dataset.panel;
    sidebarItems.forEach(i => i.classList.remove('active'));
    adminPanels.forEach(p => p.classList.remove('active'));
    item.classList.add('active');
    const panel = document.getElementById(`panel-${target}`);
    if (panel) panel.classList.add('active');
  });
});

/* ---- DARK MODE TOGGLE ---- */
const darkToggle = document.getElementById('darkModeToggle');
if (darkToggle) {
  const isDark = localStorage.getItem('admin_dark') !== 'false';
  document.body.classList.toggle('admin-dark', isDark);
  darkToggle.checked = isDark;

  darkToggle.addEventListener('change', () => {
    document.body.classList.toggle('admin-dark', darkToggle.checked);
    localStorage.setItem('admin_dark', darkToggle.checked);
  });
}

/* ---- CHART.JS ANALYTICS ---- */
function initCharts() {
  // Revenue Chart
  const revenueCtx = document.getElementById('revenueChart');
  if (revenueCtx && window.Chart) {
    new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Revenue ($)',
          data: [42000, 55000, 48000, 62000, 58000, 75000, 81000, 79000, 85000, 91000, 88000, 96000],
          borderColor: '#c9a84c',
          backgroundColor: 'rgba(201,168,76,0.08)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#c9a84c',
          pointRadius: 5,
          pointHoverRadius: 8,
          borderWidth: 2,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `$${ctx.raw.toLocaleString()}` } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#888' } },
          y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#888', callback: v => '$' + (v/1000).toFixed(0) + 'k' } }
        }
      }
    });
  }

  // Orders Donut
  const ordersCtx = document.getElementById('ordersChart');
  if (ordersCtx && window.Chart) {
    new Chart(ordersCtx, {
      type: 'doughnut',
      data: {
        labels: ['Dine-in', 'Delivery', 'Takeaway', 'Online'],
        datasets: [{
          data: [38, 32, 18, 12],
          backgroundColor: ['#c9a84c', '#e8c97a', '#8b6914', '#3d2c08'],
          borderColor: '#111',
          borderWidth: 3,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: '#888', padding: 16, boxWidth: 12 } } },
        cutout: '65%',
      }
    });
  }

  // Category Chart
  const catCtx = document.getElementById('categoryChart');
  if (catCtx && window.Chart) {
    new Chart(catCtx, {
      type: 'bar',
      data: {
        labels: ['Pizza', 'Burgers', 'Indian', 'Chinese', 'Pasta', 'Drinks', 'Desserts'],
        datasets: [{
          label: 'Sales',
          data: [420, 380, 310, 280, 260, 240, 195],
          backgroundColor: 'rgba(201,168,76,0.7)',
          borderColor: '#c9a84c',
          borderWidth: 1,
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#888' } },
          y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#888' } }
        }
      }
    });
  }
}

// Load Chart.js dynamically
const chartScript = document.createElement('script');
chartScript.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
chartScript.onload = initCharts;
document.head.appendChild(chartScript);

/* ---- ORDERS TABLE ---- */
const SAMPLE_ORDERS = [
  { id: '#ORD-8821', customer: 'James Wilson', items: 'Truffle Tagliatelle × 2', total: '$57.98', status: 'completed', time: '2 min ago' },
  { id: '#ORD-8820', customer: 'Sophia Chen', items: 'Butter Chicken, Naan × 3', total: '$72.50', status: 'preparing', time: '8 min ago' },
  { id: '#ORD-8819', customer: 'Marcus Rivera', items: 'Velour Classic × 2, Negroni', total: '$54.97', status: 'pending', time: '12 min ago' },
  { id: '#ORD-8818', customer: 'Emma Thompson', items: 'Dark Chocolate Soufflé × 4', total: '$59.96', status: 'completed', time: '18 min ago' },
  { id: '#ORD-8817', customer: 'Amir Patel', items: 'Dim Sum Platter, Peking Duck', total: '$59.98', status: 'completed', time: '25 min ago' },
  { id: '#ORD-8816', customer: 'Luna Nakamura', items: 'Velour Sunset × 3, Margherita', total: '$67.96', status: 'cancelled', time: '31 min ago' },
  { id: '#ORD-8815', customer: 'Oliver Grant', items: 'Lobster Bisque Risotto × 2', total: '$65.98', status: 'preparing', time: '38 min ago' },
  { id: '#ORD-8814', customer: 'Isabella Moore', items: 'Mango Panna Cotta, Matcha', total: '$22.98', status: 'completed', time: '45 min ago' },
];

function renderOrdersTable() {
  const tbody = document.getElementById('orders-tbody');
  if (!tbody) return;
  tbody.innerHTML = SAMPLE_ORDERS.map(order => `
    <tr>
      <td class="order-id">${order.id}</td>
      <td>${order.customer}</td>
      <td class="order-items">${order.items}</td>
      <td><strong>${order.total}</strong></td>
      <td><span class="status-badge ${order.status}">${order.status}</span></td>
      <td class="order-time">${order.time}</td>
      <td>
        <div class="table-actions">
          <button class="tbl-btn view" onclick="alert('Viewing ${order.id}')">View</button>
          ${order.status === 'pending' ? `<button class="tbl-btn approve" onclick="this.closest('tr').querySelector('.status-badge').className='status-badge preparing';this.closest('.table-actions').innerHTML='<button class=\\'tbl-btn view\\'>View</button>'">Approve</button>` : ''}
        </div>
      </td>
    </tr>
  `).join('');
}

renderOrdersTable();

/* ---- CUSTOMERS TABLE ---- */
const CUSTOMERS = [
  { name: 'James Wilson', email: 'james@example.com', visits: 24, spent: '$1,234', joined: 'Jan 2024', vip: true },
  { name: 'Sophia Chen', email: 'sophia@example.com', visits: 18, spent: '$986', joined: 'Mar 2024', vip: true },
  { name: 'Marcus Rivera', email: 'marcus@example.com', visits: 12, spent: '$654', joined: 'Feb 2024', vip: false },
  { name: 'Emma Thompson', email: 'emma@example.com', visits: 31, spent: '$1,876', joined: 'Oct 2023', vip: true },
  { name: 'Amir Patel', email: 'amir@example.com', visits: 9, spent: '$432', joined: 'May 2024', vip: false },
  { name: 'Luna Nakamura', email: 'luna@example.com', visits: 22, spent: '$1,102', joined: 'Dec 2023', vip: true },
];

function renderCustomersTable() {
  const tbody = document.getElementById('customers-tbody');
  if (!tbody) return;
  tbody.innerHTML = CUSTOMERS.map(c => `
    <tr>
      <td>
        <div class="customer-cell">
          <div class="customer-avatar">${c.name.split(' ').map(n => n[0]).join('')}</div>
          <div>
            <div class="customer-name">${c.name} ${c.vip ? '<span class="vip-badge">VIP</span>' : ''}</div>
            <div class="customer-email">${c.email}</div>
          </div>
        </div>
      </td>
      <td>${c.visits}</td>
      <td><strong>${c.spent}</strong></td>
      <td class="joined-date">${c.joined}</td>
      <td>
        <div class="table-actions">
          <button class="tbl-btn view">Profile</button>
        </div>
      </td>
    </tr>
  `).join('');
}

renderCustomersTable();

/* ---- MENU MANAGEMENT ---- */
let adminMenuItems = [
  { id: 'm1', name: 'Truffle Margherita', category: 'Pizza', price: 22.99, status: 'active', stock: 'Available' },
  { id: 'm2', name: 'The Velour Classic', category: 'Burgers', price: 18.99, status: 'active', stock: 'Available' },
  { id: 'm3', name: 'Aged Negroni', category: 'Drinks', price: 16.99, status: 'active', stock: 'Available' },
  { id: 'm4', name: 'Dark Chocolate Soufflé', category: 'Desserts', price: 14.99, status: 'active', stock: 'Limited' },
  { id: 'm5', name: 'Butter Chicken Royal', category: 'Indian', price: 19.99, status: 'active', stock: 'Available' },
  { id: 'm6', name: 'Peking Duck', category: 'Chinese', price: 34.99, status: 'inactive', stock: 'Out of Stock' },
];

function renderMenuTable() {
  const tbody = document.getElementById('menu-tbody');
  if (!tbody) return;
  tbody.innerHTML = adminMenuItems.map(item => `
    <tr data-id="${item.id}">
      <td class="item-name">${item.name}</td>
      <td>${item.category}</td>
      <td><strong>$${item.price.toFixed(2)}</strong></td>
      <td><span class="status-badge ${item.status}">${item.status}</span></td>
      <td><span class="stock-badge ${item.stock.toLowerCase().replace(' ', '-')}">${item.stock}</span></td>
      <td>
        <div class="table-actions">
          <button class="tbl-btn edit" onclick="editMenuItem('${item.id}')">Edit</button>
          <button class="tbl-btn delete" onclick="deleteMenuItem('${item.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function deleteMenuItem(id) {
  if (confirm('Delete this menu item?')) {
    adminMenuItems = adminMenuItems.filter(i => i.id !== id);
    renderMenuTable();
    showToast('info', 'Item deleted', 'Menu item has been removed.');
  }
}

function editMenuItem(id) {
  const item = adminMenuItems.find(i => i.id === id);
  if (!item) return;
  const modal = document.getElementById('editMenuModal');
  if (modal) {
    modal.querySelector('[name="name"]').value = item.name;
    modal.querySelector('[name="category"]').value = item.category;
    modal.querySelector('[name="price"]').value = item.price;
    modal.querySelector('[name="status"]').value = item.status;
    modal.dataset.editId = id;
    modal.classList.add('active');
  }
}

window.editMenuItem = editMenuItem;
window.deleteMenuItem = deleteMenuItem;

const editMenuModal = document.getElementById('editMenuModal');
if (editMenuModal) {
  editMenuModal.querySelector('.close-edit')?.addEventListener('click', () => editMenuModal.classList.remove('active'));
  editMenuModal.querySelector('form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = editMenuModal.dataset.editId;
    const item = adminMenuItems.find(i => i.id === id);
    if (item) {
      item.name = editMenuModal.querySelector('[name="name"]').value;
      item.category = editMenuModal.querySelector('[name="category"]').value;
      item.price = parseFloat(editMenuModal.querySelector('[name="price"]').value);
      item.status = editMenuModal.querySelector('[name="status"]').value;
      renderMenuTable();
      editMenuModal.classList.remove('active');
      showToast('success', 'Updated!', 'Menu item has been updated.');
    }
  });
}

/* Add new item */
const addItemForm = document.getElementById('add-item-form');
if (addItemForm) {
  addItemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = addItemForm.querySelector('[name="name"]').value.trim();
    const category = addItemForm.querySelector('[name="category"]').value;
    const price = parseFloat(addItemForm.querySelector('[name="price"]').value);

    if (!name || !category || !price) return;

    adminMenuItems.push({ id: 'new_' + Date.now(), name, category, price, status: 'active', stock: 'Available' });
    renderMenuTable();
    addItemForm.reset();
    showToast('success', 'Item added!', `${name} has been added to the menu.`);
  });
}

renderMenuTable();

/* ---- RESERVATIONS TABLE ---- */
const RESERVATIONS = [
  { id: 'R-201', name: 'Alexander Chen', date: 'Today, 7:30 PM', guests: 4, table: 'T-12', status: 'confirmed' },
  { id: 'R-202', name: 'Priya Sharma', date: 'Today, 8:00 PM', guests: 2, table: 'T-6', status: 'confirmed' },
  { id: 'R-203', name: 'William Scott', date: 'Today, 8:30 PM', guests: 6, table: 'T-18', status: 'pending' },
  { id: 'R-204', name: 'Nadia Petrov', date: 'Tomorrow, 7:00 PM', guests: 3, table: 'T-9', status: 'confirmed' },
  { id: 'R-205', name: 'Diego Flores', date: 'Tomorrow, 7:30 PM', guests: 8, table: 'T-22', status: 'pending' },
];

function renderReservationsTable() {
  const tbody = document.getElementById('reservations-tbody');
  if (!tbody) return;
  tbody.innerHTML = RESERVATIONS.map(r => `
    <tr>
      <td>${r.id}</td>
      <td><strong>${r.name}</strong></td>
      <td>${r.date}</td>
      <td>${r.guests} guests</td>
      <td>${r.table}</td>
      <td><span class="status-badge ${r.status}">${r.status}</span></td>
      <td>
        <div class="table-actions">
          ${r.status === 'pending' ? `<button class="tbl-btn approve">Confirm</button>` : ''}
          <button class="tbl-btn delete">Cancel</button>
        </div>
      </td>
    </tr>
  `).join('');
}

renderReservationsTable();

/* ---- ADMIN STATS COUNTERS ---- */
function animateAdminCounters() {
  document.querySelectorAll('.admin-counter').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const isFloat = el.dataset.float === 'true';
    const duration = 1500;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
      if (current >= target) clearInterval(timer);
    }, duration / steps);
  });
}

const adminObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateAdminCounters();
    adminObserver.disconnect();
  }
}, { threshold: 0.2 });

const adminCards = document.querySelector('.admin-cards');
if (adminCards) adminObserver.observe(adminCards);