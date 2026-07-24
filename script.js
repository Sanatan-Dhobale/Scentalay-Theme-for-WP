const PRODUCTS = [
  { id: 'moh',    name: 'MOH',    notes: 'Floral · Woody · Musk',      price: 4599, tag: 'Hot Sale', category: ['hot', 'women'],        hue: '#c9a0a0' },
  { id: 'genz',   name: 'GEN Z',  notes: 'Fresh · Citrus · Amber',     price: 3299, tag: 'Popular',  category: ['popular', 'unisex'],    hue: '#d9b48f' },
  { id: 'vayu',   name: 'VAYU',   notes: 'Aromatic · Fresh · Marine',  price: 3899, tag: null,       category: ['men'],                  hue: '#8fa9c9' },
  { id: 'aranya', name: 'ARANYA', notes: 'Woody · Aromatic · Green',   price: 4299, tag: null,       category: ['men', 'popular'],        hue: '#5c6e52' },
  { id: 'zafira', name: 'ZAFIRA', notes: 'Oriental · Spice · Amber',   price: 4999, tag: 'Hot Sale', category: ['hot', 'women'],          hue: '#b98a4a' },
  { id: 'noor',   name: 'NOOR',   notes: 'White Floral · Musk',       price: 3699, tag: null,       category: ['women'],                 hue: '#e0cba8' },
  { id: 'kesh',   name: 'KESH',   notes: 'Leather · Oud · Smoke',      price: 5299, tag: 'Popular',  category: ['popular', 'men'],        hue: '#4a3f38' },
  { id: 'tarang', name: 'TARANG', notes: 'Citrus · Green · Musk',      price: 2999, tag: null,       category: ['unisex'],                hue: '#a3c98f' },
];

const JOURNAL = [
  { eyebrow: 'Aromatics Anonymous', title: 'The Art of Layering Scents', excerpt: "How combining two fragrances can create a signature only you wear.", date: 'Nov 18, 2026', hue: 'linear-gradient(150deg,#cbb98f,#7a8a6f)' },
  { eyebrow: 'The Perfume Diaries', title: 'Notes That Age Like Wine', excerpt: 'Why certain base notes deepen and improve on skin over time.', date: 'Nov 12, 2026', hue: 'linear-gradient(150deg,#b98a4a,#3a2f22)' },
  { eyebrow: 'Gentlemanly Surprises', title: 'A Scent for Every Meeting', excerpt: 'Matching fragrance intensity to the room you are walking into.', date: 'Nov 05, 2026', hue: 'linear-gradient(150deg,#8fa9c9,#2b3648)' },
  { eyebrow: 'The Scent Scribe', title: 'Reading a Fragrance Pyramid', excerpt: 'Top, heart and base notes — what they mean before you buy.', date: 'Oct 29, 2026', hue: 'linear-gradient(150deg,#c9a0a0,#4a2f2f)' },
];


const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`;

const bottleSVG = (hue) => `
  <svg class="bottle-icon" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" style="color:${hue};">
    <rect x="80" y="20" width="40" height="30" rx="4" fill="#1c1a17"/>
    <rect x="90" y="50" width="20" height="18" fill="currentColor" opacity="0.9"/>
    <path d="M62 68 h76 q14 0 14 16 v150 q0 34 -24 34 h-56 q-24 0 -24 -34 v-150 q0 -16 14 -16 z" fill="currentColor" opacity="0.85"/>
    <rect x="70" y="150" width="60" height="60" rx="3" fill="#faf3e6" opacity="0.9"/>
  </svg>`;


function renderProducts(filter = 'all') {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category.includes(filter));

  list.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.transitionDelay = `${i * 60}ms`;
    card.innerHTML = `
      <div class="product-media">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
        <span class="wishlist" role="button" aria-label="Add ${p.name} to wishlist" tabindex="0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.35-9.5-8.5C1 9 2.5 5.5 6 5c2-.3 3.7.8 6 3 2.3-2.2 4-3.3 6-3 3.5.5 5 4 3.5 7.5C19 16.65 12 21 12 21z"/></svg>
        </span>
        ${bottleSVG(p.hue)}
      </div>
      <div class="product-info">
        <div class="p-notes">${p.notes}</div>
        <h3>${p.name}</h3>
        <div class="p-row">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="add-btn" aria-label="Add ${p.name} to bag">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5v14"/></svg>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  
  requestAnimationFrame(() => {
    document.querySelectorAll('.product-card').forEach(c => c.classList.add('in-view'));
  });
}


function renderJournal() {
  const grid = document.getElementById('journalGrid');
  if (!grid) return;
  grid.innerHTML = JOURNAL.map(j => `
    <article class="journal-card reveal">
      <div class="journal-media" style="background:${j.hue};"></div>
      <div class="journal-info">
        <div class="j-eyebrow">${j.eyebrow}</div>
        <h4>${j.title}</h4>
        <p>${j.excerpt}</p>
        <div class="j-meta">
          <span class="j-read">Read Post →</span>
          <span class="j-date">${j.date}</span>
        </div>
      </div>
    </article>
  `).join('');
  observeReveal();
}


function initFilters() {
  const tabs = document.getElementById('filterTabs');
  if (!tabs) return;
  tabs.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    tabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
}


function initCategoryRows() {
  document.querySelectorAll('.category-row').forEach(row => {
    row.addEventListener('click', () => {
      document.querySelectorAll('.category-row').forEach(r => r.classList.remove('active'));
      row.classList.add('active');
    });
  });
}


function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('navMain');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}


function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  const msg = document.getElementById('formMsg');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input.value.trim()) {
      msg.textContent = `You're on the list — check ${input.value} for a welcome note.`;
      form.reset();
    }
  });
}


let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
  }
  document.querySelectorAll('.reveal:not(.in-view)').forEach(el => revealObserver.observe(el));
}


document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderJournal();
  initFilters();
  initCategoryRows();
  initMobileNav();
  initNewsletter();
  observeReveal();
});