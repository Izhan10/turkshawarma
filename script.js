/* ========== PRODUCT DATA ========== */
const products = [
  {
    id: 1,
    name: "Classic Chicken Shawarma",
    description: "Marinated chicken, garlic sauce, pickles, and fresh veggies wrapped in a warm flatbread.",
    price: 9.99,
    category: "wraps",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop",
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Lamb Shawarma Wrap",
    description: "Tender slow-roasted lamb with tahini, hummus, and crunchy pickled turnips.",
    price: 12.99,
    category: "wraps",
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&h=300&fit=crop",
    badge: ""
  },
  {
    id: 3,
    name: "Mixed Meat Shawarma",
    description: "A generous combo of both chicken and lamb, topped with our signature spicy sauce.",
    price: 13.99,
    category: "wraps",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
    badge: "Popular"
  },
  {
    id: 4,
    name: "Falafel Wrap",
    description: "Crispy falafel with fresh greens, pickled vegetables, and creamy tahini dressing.",
    price: 8.99,
    category: "wraps",
    image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?w=400&h=300&fit=crop",
    badge: "Vegan"
  },
  {
    id: 5,
    name: "Royal Shawarma Platter",
    description: "Generous portions of mixed shawarma with rice, hummus, salad, and grilled veggies.",
    price: 19.99,
    category: "platters",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    badge: "Chef's Pick"
  },
  {
    id: 6,
    name: "Chicken Platter",
    description: "Juicy chicken shawarma served with saffron rice, garlic sauce, and fresh salad.",
    price: 16.99,
    category: "platters",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    badge: ""
  },
  {
    id: 7,
    name: "Lamb Feast Platter",
    description: "Premium lamb slices with basmati rice, grilled tomatoes, and house-made pickles.",
    price: 22.99,
    category: "platters",
    image: "https://images.unsplash.com/photo-1432139509613-5c4255a1d5f7?w=400&h=300&fit=crop",
    badge: "Premium"
  },
  {
    id: 8,
    name: "Adana Kebab",
    description: "Hand-minced spiced lamb kebabs grilled over charcoal, served with lavash bread.",
    price: 15.99,
    category: "kebabs",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop",
    badge: "Spicy"
  },
  {
    id: 9,
    name: "Chicken Shish Kebab",
    description: "Tender marinated chicken pieces grilled on skewers with peppers and onions.",
    price: 14.99,
    category: "kebabs",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop",
    badge: ""
  },
  {
    id: 10,
    name: "Mixed Grill Kebab",
    description: "An assortment of lamb, chicken, and kofte kebabs — the ultimate grilled experience.",
    price: 24.99,
    category: "kebabs",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
    badge: "For Two"
  },
  {
    id: 11,
    name: "Creamy Hummus",
    description: "Silky-smooth chickpea dip drizzled with extra virgin olive oil and paprika.",
    price: 5.99,
    category: "sides",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400&h=300&fit=crop",
    badge: ""
  },
  {
    id: 12,
    name: "Crispy Fries",
    description: "Golden seasoned fries with a side of our signature garlic mayo.",
    price: 4.99,
    category: "sides",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop",
    badge: ""
  },
  {
    id: 13,
    name: "Fattoush Salad",
    description: "Crispy pita chips tossed with mixed greens, tomatoes, and sumac dressing.",
    price: 6.99,
    category: "sides",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    badge: "Fresh"
  },
  {
    id: 14,
    name: "Turkish Ayran",
    description: "Traditional chilled yogurt drink, perfectly salted and refreshing.",
    price: 3.99,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop",
    badge: "Traditional"
  },
  {
    id: 15,
    name: "Fresh Lemonade",
    description: "Hand-squeezed lemonade with a hint of mint and a whisper of rosewater.",
    price: 4.49,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop",
    badge: ""
  },
  {
    id: 16,
    name: "Turkish Tea",
    description: "Double-brewed çay served in a traditional tulip glass. Bold and aromatic.",
    price: 2.99,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&h=300&fit=crop",
    badge: "Classic"
  }
];

/* ========== CART STATE ========== */
let cart = JSON.parse(localStorage.getItem('sultanCart')) || [];

function saveCart() {
  localStorage.setItem('sultanCart', JSON.stringify(cart));
}

/* ========== DOM REFS ========== */
const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.getElementById('menuTabs');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const subtotalAmount = document.getElementById('subtotalAmount');
const whatsappOrder = document.getElementById('whatsappOrder');
const clearCartBtn = document.getElementById('clearCart');
const hamburger = document.getElementById('hamburger');
const mobileOverlay = document.getElementById('mobileOverlay');
const navbar = document.getElementById('navbar');
const scrollTop = document.getElementById('scrollTop');
const heroParallax = document.getElementById('heroParallax');
const sliderTrack = document.getElementById('sliderTrack');
const sliderPrev = document.getElementById('sliderPrev');
const sliderNext = document.getElementById('sliderNext');
const sliderDots = document.getElementById('sliderDots');
const cartBrowseBtn = document.getElementById('cartBrowseBtn');
const newsletterForm = document.getElementById('newsletterForm');

/* ========== RENDER MENU ========== */
function renderMenu(category = 'all') {
  const filtered = category === 'all' ? products : products.filter(p => p.category === category);

  menuGrid.innerHTML = filtered.map(p => `
    <div class="menu-card reveal visible" data-id="${p.id}">
      <div class="menu-card-img">
        <img src="${p.image}" alt="Turkish Shawarma - ${p.name}" loading="lazy">
        ${p.badge ? `<span class="menu-card-badge">${p.badge}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-category">${p.category}</div>
        <h3 class="menu-card-title">${p.name}</h3>
        <p class="menu-card-desc">${p.description}</p>
        <div class="menu-card-footer">
          <span class="menu-card-price">$${p.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" data-id="${p.id}" onclick="addToCart(${p.id})">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ========== FILTER TABS ========== */
menuTabs.addEventListener('click', (e) => {
  if (!e.target.classList.contains('tab-btn')) return;

  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');

  const category = e.target.dataset.category;
  renderMenu(category);
});

/* ========== CART FUNCTIONS ========== */
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();

  // Button feedback
  const btn = document.querySelector(`.add-to-cart-btn[data-id="${id}"]`);
  if (btn) {
    btn.classList.add('added');
    btn.textContent = '✓ Added';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.textContent = 'Add to Cart';
    }, 1200);
  }

  // Badge bump
  cartCount.classList.add('bump');
  setTimeout(() => cartCount.classList.remove('bump'), 300);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getTotalItems() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const total = getTotalItems();
  cartCount.textContent = total;

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartFooter.style.display = 'none';
    // Remove item elements
    document.querySelectorAll('.cart-item').forEach(el => el.remove());
  } else {
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    // Render items
    const itemsHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-img">
          <img src="${item.image}" alt="Turkish Shawarma - ${item.name}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            <span class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</span>
          </div>
        </div>
      </div>
    `).join('');

    // Keep the empty div but replace items
    const existingItems = cartItems.querySelectorAll('.cart-item');
    existingItems.forEach(el => el.remove());
    cartEmpty.insertAdjacentHTML('afterend', itemsHTML);

    subtotalAmount.textContent = `$${getSubtotal().toFixed(2)}`;
  }
}

/* ========== CART DRAWER TOGGLE ========== */
function openCart() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
clearCartBtn.addEventListener('click', clearCart);
cartBrowseBtn.addEventListener('click', () => {
  closeCart();
});

/* ========== WHATSAPP ORDER ========== */
whatsappOrder.addEventListener('click', () => {
  if (cart.length === 0) return;

  let message = '🧆 *Sultan\'s Shawarma Order*\n\n';
  cart.forEach(item => {
    message += `• ${item.name} x${item.qty} — $${(item.price * item.qty).toFixed(2)}\n`;
  });
  message += `\n*Subtotal: $${getSubtotal().toFixed(2)}*`;
  message += '\n\nPlease confirm my order! 🙏';

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/1234567890?text=${encoded}`, '_blank');
});

/* ========== MOBILE MENU ========== */
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileOverlay.classList.toggle('active');
  document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  });
});

/* ========== NAVBAR SCROLL ========== */
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  // Sticky nav style
  if (currentScroll > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll-to-top visibility
  if (currentScroll > 500) {
    scrollTop.classList.add('visible');
  } else {
    scrollTop.classList.remove('visible');
  }

  // Parallax hero
  if (heroParallax) {
    heroParallax.style.transform = `translateY(${currentScroll * 0.3}px)`;
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (currentScroll >= top && currentScroll < bottom) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });

  lastScroll = currentScroll;
});

scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ========== SCROLL REVEAL ========== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

/* ========== TESTIMONIAL SLIDER ========== */
const testimonials = document.querySelectorAll('.testimonial-card');
let currentSlide = 0;
const totalSlides = testimonials.length;

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement('button');
  dot.classList.add('slider-dot');
  if (i === 0) dot.classList.add('active');
  dot.setAttribute('aria-label', `Go to review ${i + 1}`);
  dot.addEventListener('click', () => goToSlide(i));
  sliderDots.appendChild(dot);
}

function goToSlide(index) {
  currentSlide = index;
  sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

sliderPrev.addEventListener('click', () => {
  goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
});

sliderNext.addEventListener('click', () => {
  goToSlide((currentSlide + 1) % totalSlides);
});

// Auto-play
let autoSlide = setInterval(() => {
  goToSlide((currentSlide + 1) % totalSlides);
}, 5000);

// Pause on hover
const sliderEl = document.getElementById('testimonialSlider');
sliderEl.addEventListener('mouseenter', () => clearInterval(autoSlide));
sliderEl.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
});

/* ========== COUNTDOWN TIMERS ========== */
document.querySelectorAll('.countdown').forEach(countdown => {
  let hours = parseInt(countdown.dataset.hours) || 0;
  let minutes = parseInt(countdown.dataset.minutes) || 0;
  let seconds = parseInt(countdown.dataset.seconds) || 0;

  let totalSeconds = hours * 3600 + minutes * 60 + seconds;

  const hEl = countdown.querySelector('[data-type="hours"]');
  const mEl = countdown.querySelector('[data-type="minutes"]');
  const sEl = countdown.querySelector('[data-type="seconds"]');

  function updateCountdown() {
    if (totalSeconds <= 0) return;
    totalSeconds--;

    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    hEl.textContent = String(h).padStart(2, '0');
    mEl.textContent = String(m).padStart(2, '0');
    sEl.textContent = String(s).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
});

/* ========== NEWSLETTER ========== */
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = newsletterForm.querySelector('input');
  const email = input.value;
  if (email) {
    const btn = newsletterForm.querySelector('button');
    btn.textContent = '✓ Subscribed!';
    btn.style.background = '#25D366';
    input.value = '';
    setTimeout(() => {
      btn.textContent = 'Subscribe';
      btn.style.background = '';
    }, 3000);
  }
});

/* ========== HERO ORDER BUTTON ========== */
document.getElementById('heroOrderBtn').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

/* ========== INIT ========== */
renderMenu();
updateCartUI();
