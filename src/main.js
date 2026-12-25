import './style.css';

const svgImage = (bg, emoji, label) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
    <rect width="600" height="600" rx="24" fill="${bg}"/>
    <circle cx="300" cy="290" r="170" fill="white" opacity=".78"/>
    <text x="300" y="350" text-anchor="middle" font-size="210">${emoji}</text>
    <rect x="70" y="510" width="460" height="54" rx="27" fill="white" opacity=".92"/>
    <text x="300" y="547" text-anchor="middle" font-size="25" font-family="Arial" fill="#29483d" font-weight="700">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const heroImage = (() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600">
    <rect width="900" height="600" fill="#e9eedf"/>
    <circle cx="680" cy="300" r="260" fill="#dfe6c8"/>
    <rect x="170" y="390" width="580" height="210" rx="30" fill="#c5a86d"/>
    <rect x="240" y="180" width="220" height="260" rx="28" fill="#f7f8f3"/>
    <rect x="275" y="215" width="150" height="190" rx="12" fill="#bfcbbb"/>
    <text x="350" y="330" text-anchor="middle" font-size="120">🛒</text>
    <text x="670" y="310" text-anchor="middle" font-size="150">🥬</text>
    <text x="550" y="390" text-anchor="middle" font-size="110">🥖</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
})();

const categories = [
  { name: 'الفواكه والخضر', icon: '🥬', color: '#e6f3df' },
  { name: 'الألبان والبيض', icon: '🥛', color: '#e7f1f7' },
  { name: 'اللحوم والأسماك', icon: '🥩', color: '#f8e6df' },
  { name: 'المشروبات', icon: '🧃', color: '#fff1d6' },
  { name: 'المقاضي الجافة', icon: '🍚', color: '#f3ebd8' },
  { name: 'العناية الشخصية', icon: '🧴', color: '#eee7f5' }
];

const products = [
  { id: 1, name: 'زيت زيتون بكر ممتاز', brand: 'Kazyon', unit: '1 لتر', price: 89.90, oldPrice: 99.90, badge: '-10%', image: svgImage('#f3e5bd', '🫒', 'زيت الزيتون') },
  { id: 2, name: 'حليب كامل الدسم', brand: 'JAYLA', unit: '1 لتر', price: 9.50, oldPrice: null, badge: 'منتج جديد', image: svgImage('#dceaf0', '🥛', 'حليب طازج') },
  { id: 3, name: 'بيسان بلدي', brand: 'FERME', unit: '1 كغ', price: 12.90, oldPrice: 15.50, badge: '-17%', image: svgImage('#ede3cb', '🌾', 'حبوب ومقاضي') },
  { id: 4, name: 'ماء معدني طبيعي', brand: 'Oasis', unit: '6 × 1.5 لتر', price: 24.90, oldPrice: null, badge: null, image: svgImage('#dcecef', '💧', 'ماء معدني') },
  { id: 5, name: 'تمر مجدول فاخر', brand: 'Dawri', unit: '500 غ', price: 39.90, oldPrice: 45.00, badge: '-11%', image: svgImage('#ead8c7', '🌴', 'تمر فاخر') },
  { id: 6, name: 'قهوة سريعة الذوبان', brand: 'Nescafé', unit: '200 غ', price: 54.90, oldPrice: null, badge: null, image: svgImage('#ded2c5', '☕', 'قهوة') }
];

const state = { cart: new Map(), search: '', category: 'الكل' };

function formatPrice(price) {
  return `${price.toFixed(2)} د.م`;
}

function render() {
  const filtered = products.filter((product) =>
    `${product.name} ${product.brand}`.toLowerCase().includes(state.search.toLowerCase())
  );
  const cartCount = [...state.cart.values()].reduce((sum, qty) => sum + qty, 0);
  const cartTotal = [...state.cart.entries()].reduce((sum, [id, qty]) => {
    const product = products.find((item) => item.id === id);
    return sum + product.price * qty;
  }, 0);

  document.querySelector('#app').innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <button class="icon-button menu-button" aria-label="القائمة">
          <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
        <a class="brand" href="#" aria-label="Kazyon Maroc">
          <span class="brand-mark">K</span>
          <span><strong>Kazyon</strong><small>MAROC</small></span>
        </a>
        <div class="header-actions">
          <button class="icon-button" aria-label="تغيير اللغة">ع</button>
          <button class="icon-button" aria-label="الحساب">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>
          </button>
        </div>
      </div>
    </header>

    <main>
      <section class="search-wrap">
        <label class="search-box">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
          <input id="search" type="search" value="${state.search}" placeholder="شوف واش بغيت..." aria-label="البحث عن منتج" />
        </label>
      </section>

      <section class="hero">
        <div class="hero-copy">
          <span class="hero-kicker">عروض نهاية الأسبوع</span>
          <h1>توفير حقيقي.<br/>كل أسبوع.</h1>
          <p>اختياراتك اليومية، بأثمنة كتجركم.</p>
          <button class="hero-button" data-scroll-catalog>تصفّح العروض</button>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="hero-circle"></div>
          <img src="${heroImage}" alt="" />
        </div>
      </section>

      <section class="delivery-strip">
        <div class="delivery-icon">🚚</div>
        <div><strong>توصيل عند بابك</strong><span>متوفر في مناطق مختارة</span></div>
        <button>تغيير</button>
      </section>

      <section class="categories" aria-labelledby="categories-title">
        <div class="section-heading"><h2 id="categories-title">تسوق حسب الفئة</h2></div>
        <div class="category-grid">
          ${categories.map((category) => `
            <button class="category-card" data-category="${category.name}">
              <span class="category-icon" style="background:${category.color}">${category.icon}</span>
              <span>${category.name}</span>
            </button>
          `).join('')}
        </div>
      </section>

      <section class="catalog" id="catalog" aria-labelledby="offers-title">
        <div class="section-heading">
          <div><span class="eyebrow">العروض</span><h2 id="offers-title">عروض كتستاهلها</h2></div>
          <button class="view-all">شوف الكل</button>
        </div>
        <div class="product-grid">
          ${filtered.map(productCard).join('') || '<p class="empty">ما لقيناش هاد المنتوج.</p>'}
        </div>
      </section>

      <section class="app-banner">
        <div>
          <span>تخليد العروض أسهل</span>
          <h2>حمّل تطبيق Kazyon</h2>
          <p>كل العروض، من تليفونك.</p>
        </div>
        <button>أضف للشاشة الرئيسية</button>
      </section>
    </main>

    <button class="cart-bar ${cartCount ? 'visible' : ''}" id="cart-bar" aria-label="عرض العربة">
      <span class="cart-count">${cartCount}</span>
      <span>عربة التسوق</span>
      <strong>${formatPrice(cartTotal)}</strong>
    </button>

    <nav class="bottom-nav" aria-label="التنقل الرئيسي">
      <button class="active"><span>⌂</span><small>الرئيسية</small></button>
      <button><span>▦</span><small>الفئات</small></button>
      <button class="cart-nav"><span>🛒</span><small>العربة</small>${cartCount ? `<b>${cartCount}</b>` : ''}</button>
      <button><span>♡</span><small>المفضلة</small></button>
    </nav>
  `;

  bindEvents();
}

function productCard(product) {
  const qty = state.cart.get(product.id) || 0;
  return `
    <article class="product-card">
      ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
      <button class="favorite" aria-label="إضافة للمفضلة">♡</button>
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy" /></div>
      <div class="product-info">
        <span class="brand-name">${product.brand}</span>
        <h3>${product.name}</h3>
        <span class="unit">${product.unit}</span>
        <div class="product-bottom">
          <div class="price">
            ${product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del>` : ''}
            <strong>${formatPrice(product.price)}</strong>
          </div>
          ${qty
            ? `<div class="quantity"><button data-dec="${product.id}" aria-label="تنقيص الكمية">−</button><span>${qty}</span><button data-inc="${product.id}" aria-label="زيادة الكمية">+</button></div>`
            : `<button class="add-button" data-add="${product.id}" aria-label="إضافة ${product.name} للعربة">+</button>`
          }
        </div>
      </div>
    </article>
  `;
}

function bindEvents() {
  document.querySelector('#search')?.addEventListener('input', (event) => {
    state.search = event.target.value;
    render();
    document.querySelector('#search')?.focus();
  });

  document.querySelector('[data-scroll-catalog]')?.addEventListener('click', () => {
    document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('[data-add]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.add);
      state.cart.set(id, 1);
      render();
    });
  });

  document.querySelectorAll('[data-inc]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.inc);
      state.cart.set(id, state.cart.get(id) + 1);
      render();
    });
  });

  document.querySelectorAll('[data-dec]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.dec);
      const qty = state.cart.get(id) - 1;
      qty > 0 ? state.cart.set(id, qty) : state.cart.delete(id);
      render();
    });
  });

  document.querySelectorAll('.favorite').forEach((button) => {
    button.addEventListener('click', () => button.classList.toggle('selected'));
  });
}

render();
