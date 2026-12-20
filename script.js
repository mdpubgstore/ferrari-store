const TG = 'https://t.me/Ferrari_store24';

function orderLink(p) {
  const verb = p.type === 'shards' ? 'أريد' : 'أستفسر عن';
  const text = `مرحبًا، ${verb} ${p.code} — ${p.title} — ${p.priceLabel}`;
  return `${TG}?text=${encodeURIComponent(text)}`;
}

function card(p, extraClass = '') {
  return `
  <article class="card ${extraClass}" data-version="${p.version}">
    ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
    <div>
      <div class="card-icon">${p.type === 'shards' ? '💎' : '🎮'}</div>
      <span class="code">${p.code}</span>
      <h4>${p.title}</h4>
      <ul>${p.specs.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>
    <div>
      <p class="price">${p.priceLabel}${p.negotiable ? ' <span class="note">(قابل للتفاوض)</span>' : ' <span class="note">(السعر يُحدد عند الاستفسار)</span>'}</p>
      <p class="note">التسليم: ${p.delivery} — ${p.guarantee}</p>
    </div>
    <button class="card-btn" type="button" onclick="openOrder('${p.code}')">${p.type === 'shards' ? 'اطلب الآن 💛' : 'استفسر الآن 💬'}</button>
  </article>`;
}

/* زر واحد لكل بطاقة → نافذة اختيار الباقة/تأكيد الطلب */
let PRODUCTS = [];
function openOrder(code) {
  const p = PRODUCTS.find(x => x.code === code);
  if (!p) return;
  document.getElementById('modal-title').textContent = `${p.title} — ${p.code}`;
  document.getElementById('modal-actions').innerHTML = `
    ${(p.plans || []).map(pl => `<a class="btn btn-primary" href="${TG}?text=${encodeURIComponent(`مرحبًا، أريد ${p.code} — باقة ${pl}`)}" target="_blank" rel="noopener">اطلب باقة ${pl}</a>`).join('')}
    <a class="card-btn" href="${orderLink(p)}" target="_blank" rel="noopener">💬 طلب عام عبر تلجرام (@Ferrari_store24)</a>`;
  document.getElementById('modal').hidden = false;
}
function closeModal() { document.getElementById('modal').hidden = true; }
document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* المنتجات المميزة: شُريت أكثر من مرة ومن أكثر من عميل */
fetch('catalog.json')
  .then(r => r.json())
  .then(({ products }) => {
    PRODUCTS = products;
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    const hot = products.filter(p => p.status === 'available' && p.timesSold > 1 && p.buyers > 1);
    hot.sort((a, b) => b.timesSold - a.timesSold);
    grid.innerHTML = hot.length
      ? hot.map(p => card({ ...p, badge: `🔥 ${p.timesSold} عمليات شراء` })).join('')
      : '<p class="note center">لا توجد منتجات مميزة حاليًا — ستظهر هنا تلقائيًا عند تكرار الشراء.</p>';
  });

/* شريط CTA لاصق يظهر بعد التمرير (جوال) */
const cta = document.getElementById('stickyCta');
addEventListener('scroll', () => cta.classList.toggle('show', scrollY > 500), { passive: true });
