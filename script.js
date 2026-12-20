const TG = 'https://t.me/Ferrari_store24';
const VERSION_AR = { global: 'عالمية', korean: 'كورية', vietnamese: 'فيتنامية', taiwanese: 'تايوانية' };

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
    <button class="card-btn" type="button" onclick="openOrder('${p.code}')">${p.type === 'shards' ? 'اطلب الآن' : 'استفسر الآن'}</button>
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

fetch('catalog.json')
  .then(r => r.json())
  .then(({ products }) => {
    PRODUCTS = products;
    document.getElementById('shards-grid').innerHTML =
      products.filter(p => p.type === 'shards' && p.status === 'available').map(p => card(p)).join('');
    document.getElementById('accounts-grid').innerHTML =
      products.filter(p => p.type === 'account' && p.status === 'available')
        .map(p => card(p, 'account-card')).join('');
    initFilters();
  });

function initFilters() {
  const map = { all: null, global: ['global'], regions: ['korean', 'vietnamese', 'taiwanese'] };
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const allow = map[btn.dataset.filter];
      document.querySelectorAll('.account-card').forEach(c => {
        c.style.display = !allow || allow.includes(c.dataset.version) ? 'flex' : 'none';
      });
    });
  });
}

/* ===== Modal (نافذة اختيار الباقة/الإيصال) ===== */
const ROAT = {
  week:  { title: 'الاشتراك الأسبوعي — RT-WEEK', buy: 'https://MDPUBG90.zbni.co/u/txXFT' },
  month: { title: 'الاشتراك الشهري — RT-MONTH',  buy: 'https://MDPUBG90.zbni.co/u/sz2Di' }
};
function openRoat(plan) {
  const p = ROAT[plan];
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-actions').innerHTML = `
    <a class="btn btn-primary" href="${p.buy}" target="_blank" rel="noopener">🛒 شراء الاشتراك</a>
    <a class="card-btn" href="https://t.me/FERRARICHEAT" target="_blank" rel="noopener">📩 إرسال إيصال الدفع — @FERRARICHEAT</a>`;
  document.getElementById('modal').hidden = false;
}
function closeModal() { document.getElementById('modal').hidden = true; }
document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* شريط CTA لاصق يظهر بعد التمرير (جوال) */
const cta = document.getElementById('stickyCta');
addEventListener('scroll', () => cta.classList.toggle('show', scrollY > 500), { passive: true });
