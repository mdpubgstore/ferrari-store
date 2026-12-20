/* ===== السلة + الملف الشخصي (تُحقن في كل الصفحات) ===== */
const CART_KEY = 'ferrari_cart_v1';
const PROFILE_KEY = 'ferrari_profile_v1';

function cartGet() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
function cartSet(items) { localStorage.setItem(CART_KEY, JSON.stringify(items)); cartBadge(); }
function cartCount() { return cartGet().reduce((n, i) => n + i.qty, 0); }
function profileGet() { try { return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {}; } catch { return {}; } }

function cartBadge() {
  const b = document.getElementById('cartCount');
  if (!b) return;
  const n = cartCount();
  b.textContent = n;
  b.style.display = n ? 'inline-flex' : 'none';
}

/* أيقونتا الملف والسلة بجانب الشعار */
function mountIcons() {
  const brand = document.querySelector('.brand');
  if (!brand || document.getElementById('iconProfile')) return;
  const wrap = document.createElement('div');
  wrap.className = 'head-icons';
  wrap.innerHTML = `
    <button class="icon-btn" id="iconCart" type="button" aria-label="السلة">🛒<span class="cart-count" id="cartCount">0</span></button>
    <a class="icon-btn" href="profile.html" id="iconProfile" aria-label="ملفي الشخصي">👤</a>`;
  brand.after(wrap);
  wrap.querySelector('#iconCart').addEventListener('click', openCart);
  cartBadge();
}

/* إضافة منتج للسلة من البطاقة */
function addToCart(code) {
  const p = PRODUCTS.find(x => x.code === code);
  if (!p) return;
  const items = cartGet();
  const hit = items.find(i => i.code === code);
  hit ? hit.qty++ : items.push({ code, title: p.title, priceLabel: p.priceLabel, qty: 1 });
  cartSet(items);
  toast(`أُضيف إلى السلة: ${p.title}`);
}

let toastTimer;
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* نافذة السلة */
function openCart() {
  const items = cartGet();
  document.getElementById('modal-title').textContent = `🛒 سلة الطلب (${cartCount()} منتج)`;
  const rows = items.length
    ? items.map(i => `
      <div class="cart-row">
        <span>${i.title} <bdi dir="ltr" class="code">${i.code}</bdi></span>
        <span class="cart-qty">
          <button type="button" onclick="cartQty('${i.code}',-1)">−</button>
          <bdi dir="ltr">${i.qty}</bdi>
          <button type="button" onclick="cartQty('${i.code}',1)">+</button>
        </span>
      </div>`).join('')
    : '<p class="note center">سلتك فارغة — أضف منتجات من الأقسام.</p>';
  document.getElementById('modal-actions').innerHTML = `
    ${rows}
    ${items.length ? `<button class="btn btn-outline" type="button" onclick="if(confirm('إفراغ السلة؟')){cartSet([]);openCart()}">إفراغ السلة</button>
    <a class="btn btn-primary" href="${tgSendOrder()}" target="_blank" rel="noopener">إتمام الطلب عبر تلجرام 💛</a>` : ''}`;
  document.getElementById('modal').hidden = false;
}

function cartQty(code, d) {
  let items = cartGet();
  const hit = items.find(i => i.code === code);
  if (!hit) return;
  hit.qty += d;
  if (hit.qty <= 0) items = items.filter(i => i.code !== code);
  cartSet(items); openCart();
}

function tgSendOrder() {
  const pr = profileGet();
  const lines = cartGet().map(i => `• ${i.code} — ${i.title} ×${i.qty}`).join('\n');
  const who = [pr.name && `الاسم: ${pr.name}`, pr.gameId && `المعرف: ${pr.gameId}`, pr.version && `النسخة: ${pr.version}`].filter(Boolean).join(' | ');
  return `${TG}?text=${encodeURIComponent(`مرحبًا، أرغب بطلب:\n${lines}${who ? '\n' + who : ''}`)}`;
}

/* بطاقات روت الثابتة: زر إضافة للسلة بعد كل بطاقة */
function mountRotCart() {
  document.querySelectorAll('.rotate-grid .card').forEach(cardEl => {
    if (cardEl.querySelector('.add-cart')) return;
    const code = cardEl.querySelector('.code')?.textContent.trim();
    if (!code) return;
    const b = document.createElement('button');
    b.className = 'add-cart'; b.type = 'button'; b.textContent = '🛒 أضف للسلة';
    b.addEventListener('click', () => {
      const items = cartGet();
      const hit = items.find(i => i.code === code);
      hit ? hit.qty++ : items.push({ code, title: `اشتراك ${code === 'RT-WEEK' ? 'أسبوعي' : 'شهري'} — فيراري روت`, priceLabel: 'رابط رسمي', qty: 1 });
      cartSet(items); toast('أُضيف إلى السلة ✅');
    });
    cardEl.appendChild(b);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  /* إنشاء نافذة السلة إن غابت عن الصفحة */
  if (!document.getElementById('modal')) {
    const d = document.createElement('div');
    d.className = 'modal'; d.id = 'modal'; d.hidden = true;
    d.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true"><h4 id="modal-title"></h4><div class="modal-actions" id="modal-actions"></div><button class="modal-close" type="button" onclick="closeModal()">إغلاق</button></div>';
    document.body.appendChild(d);
  }
  mountIcons(); mountRotCart();
  /* زر إضافة داخل بطاقات المنتجات المولّدة JSً */
  document.querySelectorAll('#featured-grid .card, #uc-grid .card, #accounts-grid .card').forEach(() => {});
});

function closeModal() { const m = document.getElementById('modal'); if (m) m.hidden = true; }
document.addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
