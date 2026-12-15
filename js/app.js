const menuItems = [
  { id: 1, name: 'Masala Dosa', category: 'South Indian', price: 60, rating: 4.9, popular: true, veg: true, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700&q=80&auto=format&fit=crop', desc: 'Crispy dosa with spiced potato filling' },
  { id: 2, name: 'Veg Meals', category: 'North Indian', price: 80, rating: 4.8, popular: true, veg: true, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=80&auto=format&fit=crop', desc: 'Complete wholesome lunch plate' },
  { id: 3, name: 'Paneer Burger', category: 'Fast Food', price: 55, rating: 4.7, popular: true, veg: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=80&auto=format&fit=crop', desc: 'Crispy paneer patty with fresh vegetables' },
  { id: 4, name: 'Filter Coffee', category: 'Beverages', price: 25, rating: 4.9, popular: true, veg: true, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80&auto=format&fit=crop', desc: 'Fresh South Indian filter coffee' },
  { id: 5, name: 'Samosa', category: 'Snacks', price: 20, rating: 4.6, popular: false, veg: true, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80&auto=format&fit=crop', desc: 'Golden pastry with savoury potato filling' },
  { id: 6, name: 'Veg Puff', category: 'Snacks', price: 30, rating: 4.5, popular: false, veg: true, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=700&q=80&auto=format&fit=crop', desc: 'Flaky pastry with mixed vegetables' },
  { id: 7, name: 'Idli Sambar', category: 'Breakfast', price: 40, rating: 4.7, popular: true, veg: true, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700&q=80&auto=format&fit=crop', desc: 'Soft idli served with sambar and chutney' },
  { id: 8, name: 'Veg Fried Rice', category: 'Fast Food', price: 70, rating: 4.6, popular: false, veg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700&q=80&auto=format&fit=crop', desc: 'Wok-tossed rice with garden vegetables' },
  { id: 9, name: 'Chocolate Milkshake', category: 'Beverages', price: 65, rating: 4.8, popular: true, veg: true, image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=700&q=80&auto=format&fit=crop', desc: 'Creamy chocolate shake, served chilled' },
  { id: 10, name: 'Gulab Jamun', category: 'Desserts', price: 35, rating: 4.7, popular: false, veg: true, image: 'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=700&q=80&auto=format&fit=crop', desc: 'Soft, warm sweet dumplings in syrup' }
];

function getMenu() { return menuItems; }

function buildFoodCard(item) {
  return `
    <article class="food-card">
      <div class="food-card-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <span class="food-badge">${item.veg ? 'VEG' : 'POPULAR'}</span>
      </div>
      <div class="food-card-body">
        <div class="food-card-top">
          <h3>${item.name}</h3>
          <span class="food-rating">★ ${item.rating}</span>
        </div>
        <p class="food-card-desc">${item.desc}</p>
        <div class="food-card-bottom">
          <span class="food-price">₹${item.price}</span>
          <button class="add-btn" type="button" data-add="${item.id}" aria-label="Add ${item.name} to cart">+</button>
        </div>
      </div>
    </article>`;
}

function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(el => observer.observe(el));
}

function refreshAddButtons() {
  document.querySelectorAll('[data-add]').forEach(button => {
    if (button.dataset.ready) return;
    button.dataset.ready = 'true';
    button.addEventListener('click', () => {
      const item = menuItems.find(entry => entry.id === Number(button.dataset.add));
      if (!item) return;
      const cart = JSON.parse(localStorage.getItem('campusBitesCart') || '[]');
      const existing = cart.find(entry => entry.id === item.id);
      if (existing) existing.quantity = (existing.quantity || 1) + 1;
      else cart.push({ ...item, quantity: 1 });
      localStorage.setItem('campusBitesCart', JSON.stringify(cart));
      updateCartBadge();
      button.textContent = '✓';
      setTimeout(() => { button.textContent = '+'; }, 700);
    });
  });
}

function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem('campusBitesCart') || '[]');
  const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  document.querySelectorAll('.cart-badge').forEach(badge => {
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
  });
}

function initNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(open));
    });
  }
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-page]').forEach(link => {
    if (link.dataset.page === page) link.classList.add('active');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  updateCartBadge();
  refreshAddButtons();
});
