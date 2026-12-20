const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const byId = id => PRODUCTS.find(p => p.id === id);

/* ---------- Garment illustrations (real photo na ho to) ---------- */
function garment(type, hex) {
  const s = 'stroke="rgba(0,0,0,.28)" stroke-width="2" stroke-linejoin="round"';
  const d = {
    tee: `<path d="M70 28 L38 44 L12 88 L44 104 L58 84 V212 H142 V84 L156 104 L188 88 L162 44 L130 28 Q100 56 70 28Z" fill="${hex}" ${s}/><path d="M70 28 Q100 56 130 28" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="5"/>`,
    hoodie: `<path d="M64 40 L30 62 L10 196 L42 202 L58 112 V216 H142 V112 L158 202 L190 196 L170 62 L136 40 Q100 74 64 40Z" fill="${hex}" ${s}/><path d="M70 36 Q100 4 130 36 Q100 76 70 36Z" fill="rgba(0,0,0,.14)" ${s}/><path d="M72 160 H128 L136 196 H64Z" fill="rgba(0,0,0,.1)" ${s}/><path d="M92 62 V92 M108 62 V92" stroke="rgba(0,0,0,.4)" stroke-width="2.5"/>`,
    shirt: `<path d="M68 26 L36 44 L14 124 L46 132 L58 100 V212 H142 V100 L154 132 L186 124 L164 44 L132 26 L100 52Z" fill="${hex}" ${s}/><path d="M68 26 L100 52 L84 62Z M132 26 L100 52 L116 62Z" fill="rgba(255,255,255,.35)" ${s}/><path d="M100 52 V212" stroke="rgba(0,0,0,.3)" stroke-width="2"/><g fill="rgba(0,0,0,.4)"><circle cx="106" cy="86" r="2.5"/><circle cx="106" cy="124" r="2.5"/><circle cx="106" cy="162" r="2.5"/></g>`,
    pants: `<path d="M60 20 H140 L150 216 H108 L100 96 L92 216 H50Z" fill="${hex}" ${s}/><path d="M60 38 H140" stroke="rgba(0,0,0,.35)" stroke-width="3"/><path d="M100 38 V96" stroke="rgba(0,0,0,.28)" stroke-width="2"/><rect x="108" y="110" width="24" height="26" rx="2" fill="rgba(0,0,0,.1)" ${s}/><rect x="68" y="110" width="24" height="26" rx="2" fill="rgba(0,0,0,.1)" ${s}/>`
  };
  return `<svg viewBox="0 0 200 232" role="img" aria-label="${type}" style="width:100%;height:100%">${d[type]}</svg>`;
}
const media = (p, hex) => p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : garment(p.type, hex || p.colors[0].hex);

/* ---------- Product card ---------- */
function card(p) {
  const off = p.mrp > p.price ? `<s>${inr(p.mrp)}</s><em>${Math.round(100 - p.price / p.mrp * 100)}% off</em>` : '';
  return `<a class="card" href="product.html?id=${p.id}"><div class="thumb">${p.tag ? `<span class="badge">${p.tag}</span>` : ''}${media(p)}</div>
  <h3>${p.name}</h3><div class="meta">${p.cat}</div><div class="price">${inr(p.price)}${off}</div>
  <div class="dots">${p.colors.map(c => `<i style="background:${c.hex}" title="${c.name}"></i>`).join('')}</div></a>`;
}

/* ---------- Cart ---------- */
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; } },
  set(c) { localStorage.setItem('cart', JSON.stringify(c)); renderCart(); },
  key: i => `${i.id}|${i.size}|${i.color}`,
  add(item) {
    const c = this.get(), k = this.key(item), f = c.find(x => this.key(x) === k);
    f ? f.qty += item.qty : c.push(item);
    this.set(c); openCart();
  },
  change(k, d) { const c = this.get(), f = c.find(x => this.key(x) === k); if (!f) return; f.qty += d; this.set(c.filter(x => x.qty > 0)); },
  remove(k) { this.set(this.get().filter(x => this.key(x) !== k)); },
  clear() { this.set([]); },
  count() { return this.get().reduce((a, i) => a + i.qty, 0); },
  subtotal() { return this.get().reduce((a, i) => a + (byId(i.id)?.price || 0) * i.qty, 0); },
  shipping() { const s = this.subtotal(); return s === 0 || s >= STORE.freeShippingAbove ? 0 : STORE.shippingFee; }
};

function renderCart() {
  const c = Cart.get(), sub = Cart.subtotal(), n = Cart.count();
  $$('.cart-n').forEach(e => { e.textContent = n; e.style.display = n ? 'grid' : 'none'; });
  const box = $('#cartItems'); if (!box) return;
  if (!c.length) {
    box.innerHTML = `<div class="empty"><p>Your bag is empty.</p><a class="btn" href="shop.html">Start shopping</a></div>`;
    $('#cartFoot').style.display = 'none'; return;
  }
  box.innerHTML = c.map(i => {
    const p = byId(i.id); if (!p) return ''; const col = p.colors.find(x => x.name === i.color) || p.colors[0], k = Cart.key(i);
    return `<div class="line"><a class="th" href="product.html?id=${p.id}">${media(p, col.hex)}</a>
    <div><b>${p.name}</b><div class="meta">${col.name} · Size ${i.size}</div>
    <div class="mini"><button data-k="${k}" data-d="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-k="${k}" data-d="1" aria-label="Increase">+</button></div>
    <button class="rm" data-rm="${k}">Remove</button></div><b>${inr(p.price * i.qty)}</b></div>`;
  }).join('');
  const left = STORE.freeShippingAbove - sub;
  $('#cartFoot').style.display = '';
  $('#shipNote').innerHTML = left > 0 ? `Add <b>${inr(left)}</b> more for free shipping` : `You've unlocked <b>free shipping</b>`;
  $('#shipFill').style.width = Math.min(100, sub / STORE.freeShippingAbove * 100) + '%';
  $('#cartSub').textContent = inr(sub);
}
const openCart = () => { $('#drawer').classList.add('open'); $('#overlay').classList.add('open'); };
const closeCart = () => { $('#drawer').classList.remove('open'); $('#overlay').classList.remove('open'); };

/* ---------- Header / footer / drawer ---------- */
function mountChrome() {
  const here = location.pathname.split('/').pop() || 'index.html';
  const link = (h, t) => `<a href="${h}" class="${here === h ? 'on' : ''}">${t}</a>`;
  document.body.insertAdjacentHTML('afterbegin', `
  <div class="announce">Free shipping above ${inr(STORE.freeShippingAbove)} · Cash on delivery available · 7-day easy returns</div>
  <header class="site"><div class="wrap bar">
    <button class="icon-btn menu-btn" id="menuBtn" aria-label="Menu">☰</button>
    <a class="logo" href="index.html">${STORE.brand}</a>
    <nav class="nav" id="nav">${link('index.html', 'Home')}${link('shop.html', 'Shop all')}${link('shop.html?cat=T-Shirts', 'T-Shirts')}${link('shop.html?cat=Hoodies', 'Hoodies')}${link('shop.html?cat=Bottoms', 'Bottoms')}</nav>
    <button class="icon-btn" id="cartBtn" aria-label="Open bag">Bag <span class="n cart-n">0</span></button>
  </div></header>
  <div class="overlay" id="overlay"></div>
  <aside class="drawer" id="drawer" aria-label="Shopping bag">
    <header><h2>Your bag</h2><button class="x" id="closeCart" aria-label="Close">×</button></header>
    <div class="items" id="cartItems"></div>
    <div class="foot-cart" id="cartFoot"><div class="note" id="shipNote"></div><div class="ship-bar"><i id="shipFill"></i></div>
      <div class="row total"><span>Subtotal</span><span id="cartSub"></span></div>
      <a class="btn block" href="checkout.html">Checkout</a></div>
  </aside>`);
  const wa = STORE.whatsapp ? `<a href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>` : '';
  document.body.insertAdjacentHTML('beforeend', `<footer class="site"><div class="wrap">
    <div class="fgrid"><div><div class="logo">${STORE.brand}</div><p>${STORE.tagline} Designed in India, made for daily wear.</p></div>
    <div><h4>Shop</h4><a href="shop.html">All products</a><a href="shop.html?cat=T-Shirts">T-Shirts</a><a href="shop.html?cat=Hoodies">Hoodies</a><a href="shop.html?cat=Shirts">Shirts</a><a href="shop.html?cat=Bottoms">Bottoms</a></div>
    <div><h4>Help</h4><a href="info.html#shipping">Shipping</a><a href="info.html#returns">Returns &amp; exchange</a><a href="info.html#size">Size guide</a></div>
    <div><h4>Contact</h4><a href="mailto:${STORE.email}">${STORE.email}</a>${wa}<a href="${STORE.instagram}" target="_blank" rel="noopener">Instagram</a></div></div>
    <div class="copy"><span>© ${new Date().getFullYear()} ${STORE.brand}. All rights reserved.</span><span>Secure payments · UPI · Cards · COD</span></div></div></footer>`);
  $('#menuBtn').onclick = () => $('#nav').classList.toggle('open');
  $('#cartBtn').onclick = openCart; $('#closeCart').onclick = closeCart; $('#overlay').onclick = closeCart;
  document.addEventListener('keydown', e => e.key === 'Escape' && closeCart());
  $('#cartItems').addEventListener('click', e => {
    const t = e.target; if (t.dataset.k) Cart.change(t.dataset.k, +t.dataset.d); if (t.dataset.rm) Cart.remove(t.dataset.rm);
  });
  renderCart();
}
document.addEventListener('DOMContentLoaded', mountChrome);
