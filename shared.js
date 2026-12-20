/* ===== مشترك: هيدر/فوتر/بطاقات الصفحات المستقلة ===== */
const TG = 'https://t.me/Ferrari_store24';
const TGC = 'https://t.me/FERRARICHEAT';
function tgLink0(t){return TG+'?text='+encodeURIComponent(t);}
const tgOrder = tgLink0('مرحبًا، أرغب بالطلب من متجر فيراري 🏎️');

const BRAND_HTML = `
  <div class="nav-container">
    <a href="index.html" class="brand">
      <img src="logo.jpg" alt="شعار فيراري ستور" width="48" height="48" />
      <div class="brand-text">
        <h1>فيراري ستور</h1>
        <span>Ferrari Store | PUBG Services</span>
      </div>
    </a>

    <div class="head-icons">
      <button class="icon-btn" id="iconCart" type="button" aria-label="السلة">🛒<span class="cart-count" id="cartCount">0</span></button>
    </div>
    <a class="btn-tg tg-handle-btn" href="${tgOrder}" target="_blank" rel="noopener"><bdi dir="ltr">@Ferrari_store24</bdi></a>
  </div>`;


const FOOTER_HTML = `
  <p>للطلب والاستفسار: <a class="tg-u" href="${TG}" target="_blank" rel="noopener"><bdi dir="ltr">@Ferrari_store24</bdi></a> — ولأسعار الموزعين وإيصالات روت: <a class="tg-u" href="${TGC}" target="_blank" rel="noopener"><bdi dir="ltr">@FERRARICHEAT</bdi></a></p>
  <p>⚠️ الحساب الرسمي الوحيد <bdi dir="ltr">@Ferrari_store24</bdi> — أي حساب آخر ينتحل الاسم غير مسؤول عنه المتجر. استفسر قبل التحويل.</p>
  <p><a href="index.html">رجوع للرئيسية</a> — <a href="terms.html">شروط الاستخدام</a> — <a href="terms.html#privacy">سياسة الخصوصية</a> — <a href="terms.html#about">من نحن</a> — جميع الحقوق محفوظة © 2026 متجر فيراري (Ferrari Store)</p>`;

function mountChrome(title) {
  document.getElementById('site-header').innerHTML = BRAND_HTML;
  document.getElementById('site-footer').innerHTML = FOOTER_HTML;
  const h = document.querySelector('.page-head h2');
  if (h) h.textContent = title;
}

function tgLink(text) { return `${TG}?text=${encodeURIComponent(text)}`; }

const REGION_LABEL = { global: 'عالمية', korean: 'كورية', vietnamese: 'فيتنامية', taiwanese: 'تايوانية' };

let CATALOG_CACHE = [];
function productCard(p) {
  const isShards = p.type === 'shards';
  return `
  <article class="card mini-card" data-version="${p.version}" tabindex="0" role="button" aria-label="عرض تفاصيل ${p.title}" onclick="openDetail('${p.code}')" onkeydown="if(event.key==='Enter')openDetail('${p.code}')">
    ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
    <div class="mini-top">
      ${p.video ? `<img class="mini-thumb" src="${p.poster || ''}" alt="لمحة من فيديو ${p.title}" loading="lazy" decoding="async"><span class="play-chip">▶ فيديو</span>` : `<div class="card-icon">${isShards ? '💎' : '🎮'}</div>`}
      <span class="code">${p.code}</span>
      <h4>${p.title}</h4>
    </div>
    <p class="price">${p.priceLabel}${p.negotiable ? ' <span class="note">(قابل للتفاوض)</span>' : ''}</p>
    <span class="mini-hint">اضغط لعرض التفاصيل والفيديو ⌄</span>
  </article>`;
}

/* نافذة تفاصيل المنتج + الفيديو */
function openDetail(code) {
  const p = CATALOG_CACHE.find(x => x.code === code);
  if (!p) return;
  const isShards = p.type === 'shards';
  const m = document.getElementById('modal');
  document.getElementById('modal-title').textContent = `${p.title} — ${p.code}`;
  document.getElementById('modal-actions').innerHTML = `
    ${p.video ? `<video class="detail-video" src="${p.video}" poster="${p.poster || ''}" controls preload="metadata" playsinline></video>` : ''}
    <ul class="detail-specs">${p.specs.map(x => `<li>${x}</li>`).join('')}</ul>
    <p class="price">${p.priceLabel}${p.negotiable ? ' <span class="note">(قابل للتفاوض)</span>' : ''}</p>
    <p class="note">التسليم: ${p.delivery} — ${p.guarantee}</p>
    ${p.binding ? `<p class="note"><bdi dir="ltr">${p.binding}</bdi></p>` : ''}
    ${p.contact ? `<p class="contact-line">لتواصل: <a href="${TG}" target="_blank" rel="noopener"><bdi dir="ltr">${p.contact}</bdi></a></p>` : ''}
    <a class="btn btn-primary" href="${tgLink(`مرحبًا، ${isShards ? 'أريد' : 'أستفسر عن'} ${p.code} — ${p.title} — ${p.priceLabel}`)}" target="_blank" rel="noopener">${isShards ? 'اطلب الآن 💛' : 'استفسر الآن 💬'}</a>
    <button class="add-cart" type="button" onclick="addToCart('${p.code}')">🛒 أضف للسلة</button>`;
  m.classList.add('wide'); m.hidden = false;
}

/* كل صفحة تُحمّل نوعها فقط — الشدات للشدات، الحسابات للحسابات، روت ثابت في صفحته */
function loadCatalog(type) {
  return fetch('catalog.json?cb=' + Date.now()).then(r => r.json()).then(d => {
    CATALOG_CACHE = d.products;
    return d.products.filter(p => p.type === type && p.status === 'available');
  });
}
