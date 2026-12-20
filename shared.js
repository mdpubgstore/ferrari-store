/* ===== مشترك: هيدر/فوتر/بطاقات الصفحات المستقلة ===== */
const TG = 'https://t.me/Ferrari_store24';
const TGC = 'https://t.me/FERRARICHEAT';

const BRAND_HTML = `
  <div class="nav-container">
    <a href="index.html" class="brand">
      <img src="logo.jpg" alt="شعار فيراري ستور" width="48" height="48" />
      <div class="brand-text">
        <h1>فيراري ستور</h1>
        <span>Ferrari Store | PUBG Services</span>
      </div>
    </a>
    <nav aria-label="القائمة الرئيسية">
      <a href="uc.html">الشدات</a>
      <a href="subscriptions.html">الاشتراكات</a>
      <a href="accounts.html">الحسابات</a>
    </nav>
    <a class="btn-tg back-btn" href="index.html">→ رجوع للرئيسية</a>
  </div>`;

const FOOTER_HTML = `
  <p>للطلب والاستفسار: <a href="${TG}" target="_blank" rel="noopener">@Ferrari_store24</a> — ولأسعار الموزعين وإيصالات روت: <a href="${TGC}" target="_blank" rel="noopener">@FERRARICHEAT</a></p>
  <p>⚠️ الحساب الرسمي الوحيد @Ferrari_store24 — أي حساب آخر ينتحل الاسم غير مسؤول عنه المتجر. استفسر قبل التحويل.</p>
  <p><a href="index.html">رجوع للرئيسية</a> — جميع الحقوق محفوظة © 2026 متجر فيراري (Ferrari Store)</p>`;

function mountChrome(title) {
  document.getElementById('site-header').innerHTML = BRAND_HTML;
  document.getElementById('site-footer').innerHTML = FOOTER_HTML;
  const h = document.querySelector('.page-head h2');
  if (h) h.textContent = title;
}

function tgLink(text) { return `${TG}?text=${encodeURIComponent(text)}`; }

function productCard(p) {
  return `
  <article class="card" data-version="${p.version}">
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
    <a class="card-btn" href="${tgLink(`مرحبًا، أريد ${p.code} — ${p.title} — ${p.priceLabel}`)}" target="_blank" rel="noopener">${p.type === 'shards' ? 'اطلب الآن 💛' : 'استفسر الآن 💬'}</a>
  </article>`;
}

function loadCatalog(type) {
  return fetch('catalog.json').then(r => r.json())
    .then(d => d.products.filter(p => p.type === type && p.status === 'available'));
}
