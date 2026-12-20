/* ===== مشترك: هيدر/فوتر/بطاقات الصفحات المستقلة ===== */
const TG = 'https://t.me/Ferrari_store24';
const TGC = 'https://t.me/FERRARICHEAT';
function tgLink(text) { return `${TG}?text=${encodeURIComponent(text)}`; }
const tgOrder = tgLink('مرحبًا، أرغب بالطلب من متجر فيراري 🏎️');

const BRAND_HTML = `
  <div class="nav-container">
    <a href="index.html" class="brand">
      <img src="logo.jpg" alt="شعار فيراري ستور" width="48" height="48" />
      <div class="brand-text">
        <h1>فيراري ستور</h1>
        <span>Ferrari Store | PUBG Services</span>
      </div>
    </a>
    <button class="menu-btn" type="button" aria-label="فتح القائمة" aria-expanded="false" id="menuBtn">☰</button>
    <nav class="site-nav" id="siteNav" aria-label="القائمة الرئيسية">
      <a href="uc.html">الشدات</a>
      <a href="subscriptions.html">الاشتراكات</a>
      <a href="accounts.html">الحسابات</a>
      <a href="terms.html">الشروط والخصوصية</a>
    </nav>
    <div class="nav-actions">
      <a class="back-link" href="index.html">رجوع ↩</a>
      <a class="btn-tg" href="${tgOrder}" target="_blank" rel="noopener">اطلب عبر تلجرام 💛</a>
    </div>
  </div>`;

function mountHeader(activePage) {
  const el = document.getElementById('site-header');
  el.innerHTML = BRAND_HTML;
  const btn = document.getElementById('menuBtn'), nav = document.getElementById('siteNav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

const FOOTER_HTML = `
  <p>قناة البيع الرسمية: <a href="${TG}" target="_blank" rel="noopener"><bdi dir="ltr">@Ferrari_store24</bdi></a> — وقناة الموزعين وإيصالات روت: <a href="${TGC}" target="_blank" rel="noopener"><bdi dir="ltr">@FERRARICHEAT</bdi></a></p>
  <p>⚠️ لا نملك أي حساب خارج هاتين القناتين — أي حساب آخر ينتحل الاسم غير مسؤول عنه المتجر. استفسر قبل التحويل.</p>
  <p><a href="terms.html">شروط الاستخدام</a> — <a href="terms.html#privacy">سياسة الخصوصية</a> — <a href="terms.html#about">من نحن</a> — جميع الحقوق محفوظة © 2026 متجر فيراري (Ferrari Store)</p>`;

function mountChrome(title) {
  mountHeader();
  document.getElementById('site-footer').innerHTML = FOOTER_HTML;
  const h = document.querySelector('.page-head h2');
  if (title && h) h.textContent = title;
}

const REGION_LABEL = { global: 'عالمية', korean: 'كورية', vietnamese: 'فيتنامية', taiwanese: 'تايوانية' };

function productCard(p) {
  const isShards = p.type === 'shards';
  return `
  <article class="card" data-version="${p.version}">
    ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
    <div>
      <div class="card-icon">${isShards ? '💎' : '🎮'}</div>
      <span class="code">${p.code}</span>
      <h4>${p.title}</h4>
      <ul>${p.specs.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>
    <div>
      <p class="price">${p.priceLabel}${p.negotiable ? ' <span class="note">(قابل للتفاوض)</span>' : ' <span class="note">(السعر يُحدد عند الاستفسار)</span>'}</p>
      <p class="note">التسليم: ${p.delivery} — ${p.guarantee}</p>
    </div>
    <a class="card-btn" href="${tgLink(`مرحبًا، ${isShards ? 'أريد' : 'أستفسر عن'} ${p.code} — ${p.title} — ${p.priceLabel}`)}" target="_blank" rel="noopener">${isShards ? 'اطلب الآن 💛' : 'استفسر الآن 💬'}</a>
  </article>`;
}

/* كل صفحة تُحمّل نوعها فقط — الشدات للشدات، الحسابات للحسابات، روت ثابت في صفحته */
function loadCatalog(type) {
  return fetch('catalog.json').then(r => r.json())
    .then(d => d.products.filter(p => p.type === type && p.status === 'available'));
}

/* شريط طلب لاصق على الجوال في كل الصفحات */
function mountSticky() {
  if (document.getElementById('stickyCta')) return;
  const a = document.createElement('a');
  a.id = 'stickyCta'; a.className = 'sticky-cta';
  a.href = tgOrder; a.target = '_blank'; a.rel = 'noopener';
  a.textContent = 'اطلب عبر تلجرام 💛';
  document.body.appendChild(a);
  addEventListener('scroll', () => a.classList.toggle('show', scrollY > 400), { passive: true });
}
document.addEventListener('DOMContentLoaded', mountSticky);
