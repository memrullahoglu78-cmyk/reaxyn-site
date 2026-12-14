{
const D = window.__DATA__;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let store = {};
try { store = window.localStorage; } catch (e) { store = {}; }
const load = () => { try { return JSON.parse(store.getItem('reaxyn-quote') || '[]'); } catch (e) { return []; } };
let quote = load();
const save = () => { try { store.setItem('reaxyn-quote', JSON.stringify(quote)); } catch (e) {} };

const LOGO = (h, color, dot) => {
  const sw = h < 60 ? 7 : 5, w = Math.round(h * 160 / 116);
  return `<svg width="${w}" height="${h}" viewBox="0 0 160 116" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><polyline points="54,52 54,22 80,7 106,22 106,52"/><polygon points="54,22 28,13 8,37 26,60 54,52"/><polygon points="106,22 132,13 152,37 134,60 106,52"/><line x1="54" y1="52" x2="68.7" y2="60.5"/><line x1="106" y1="52" x2="91.3" y2="60.5"/><line x1="72.9" y1="77.9" x2="57" y2="102"/><line x1="87.1" y1="77.9" x2="103" y2="102"/><circle cx="80" cy="67" r="13"/><g fill="${dot}" stroke="none"><circle cx="54" cy="52" r="8"/><circle cx="106" cy="52" r="8"/><circle cx="57" cy="102" r="8"/><circle cx="103" cy="102" r="8"/></g></svg>`;
};
const CHEV = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" class="chev"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

let lang = 'tr';
let menuOpen = false, menuCat = D.categories[0].slug, mobileOpen = false;
let sideOpen = [];
const d = () => D.dict[lang];
const pname = (p) => p.name[lang];
const short = (p) => pname(p).split(' (')[0];
const price = (n, cur) => n == null ? d().onRequest : new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { style: 'currency', currency: cur }).format(n);
const fromPrice = (p) => {
  const pr = p.sizes.filter((s) => s.price != null).sort((a, b) => a.price - b.price)[0];
  return pr ? `${esc(pr.size)}: ${price(pr.price, pr.currency)}` : esc(d().onRequest);
};
const href = (path) => '#' + [lang, ...path].filter(Boolean).join('-');

function parse() {
  const h = location.hash.replace(/^#/, '');
  const parts = h.split('-');
  const l = parts[0] === 'en' ? 'en' : 'tr';
  const page = parts[1] || 'home';
  const rest = parts.slice(2).join('-');
  return { l, page, rest };
}

function header() {
  const t = d();
  const count = quote.reduce((n, x) => n + x.qty, 0);
  const other = lang === 'tr' ? 'en' : 'tr';
  const cur = location.hash.replace(/^#(tr|en)/, '') || '';
  const cat = D.categories.find((c) => c.slug === menuCat);
  const prods = D.products.filter((p) => p.category === menuCat);
  const panel = menuOpen ? `<div class="catmenu-panel">
    <ul class="catmenu-cats">${D.categories.map((c) => `<li><button data-mcat="${esc(c.slug)}" class="${c.slug === menuCat ? 'active' : ''}"><span>${esc(c.name[lang])}</span><span class="count">${D.products.filter((p) => p.category === c.slug).length}</span></button></li>`).join('')}
      <li><a href="${href(['catalog'])}" class="catmenu-all">${esc(t.allCatalog)}</a></li></ul>
    <div class="catmenu-products"><a href="${href(['catalog', cat.slug])}" class="catmenu-head">${esc(cat.name[lang])} →</a>
      ${prods.length ? `<div class="catmenu-grid">${prods.map((p) => `<a href="${href(['product', p.code.toLowerCase()])}" class="catmenu-item">${p.svg ? `<img src="${p.svg}" alt="">` : '<span class="noimg"></span>'}<span class="txt"><span class="nm">${esc(short(p))}</span><span class="cas">CAS ${esc(p.cas)}</span></span></a>`).join('')}</div>` : `<p class="muted">${esc(t.menuEmpty)}</p>`}
    </div></div>` : '';
  return `<header class="site-header"><div class="container header-row">
    <a href="${href([])}" class="brand">${LOGO(40, 'currentColor', 'var(--accent)')}<span>REAXYN</span></a>
    <button class="menu-btn" data-act="mobile" aria-expanded="${mobileOpen}">${esc(t.menu)}</button>
    <nav class="nav${mobileOpen ? ' open' : ''}" aria-label="${esc(t.menu)}">
      <div class="catmenu"><button class="catmenu-btn${menuOpen ? ' open' : ''}" data-act="menu" aria-expanded="${menuOpen}">${esc(t.nav.catalog)} ${CHEV}</button></div>
      <a href="${href(['synthesis'])}">${esc(t.nav.synthesis)}</a>
      <a href="${href(['consulting'])}">${esc(t.nav.consulting)}</a>
      <a href="${href(['about'])}">${esc(t.nav.about)}</a>
      <a href="${href(['contact'])}">${esc(t.nav.contact)}</a>
    </nav>
    <div class="header-actions">
      <div class="lang-switch" role="group" aria-label="${esc(t.language)}"><span class="active">${lang.toUpperCase()}</span><a href="#${other}${cur}">${other.toUpperCase()}</a></div>
      <a href="${href(['quote'])}" class="quote-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 2h12v20l-6-4-6 4z"/></svg>${esc(t.quoteList)} (${count})</a>
    </div></div>${panel}</header>`;
}

function footer() {
  const t = d();
  return `<footer class="site-footer"><div class="container footer-row">
    <div><div class="footer-brand">${LOGO(30, '#FFFFFF', '#FDBA74')}<span>REAXYN</span></div><div>Fine chemicals, custom synthesis &amp; consulting</div><div class="site-version">${esc(t.version)} ${esc(D.version)}</div></div>
    <div><div class="footer-head">${esc(t.contactTitle)}</div><div>${esc(D.company.email)} · ${esc(D.company.phone)}</div><div>${esc(D.company.address)}</div></div>
    <div><div class="footer-head">${esc(t.legal)}</div>${Object.entries(t.legalDocs).map(([k, v]) => `<div><a href="${href(['legal', k])}">${esc(v)}</a></div>`).join('')}</div>
  </div></footer>`;
}

const card = (p) => `<a href="${href(['product', p.code.toLowerCase()])}" class="card product-card">
  ${p.svg ? `<img class="structure" src="${p.svg}" alt="">` : ''}
  <div class="code">${esc(p.code)}</div><div class="title">${esc(pname(p))}</div>
  <div class="meta">${esc(d().cas)}: ${esc(p.cas)}<br>${esc(d().purity)}: ${esc(p.purity[lang])}</div>
  <div class="chips">${p.sizes.map((s) => `<span class="chip">${esc(s.size)}</span>`).join('')}</div>
  <div class="from-price">${fromPrice(p)}</div></a>`;

function home() {
  const t = d();
  return `<section class="hero"><div class="container hero-row"><div class="hero-text">
    <p class="kicker light" lang="en">${esc(t.tagline)}</p><h1>${esc(t.heroTitle)}</h1><p class="lead">${esc(t.heroText)}</p>
    <form class="hero-search" data-form="search"><label for="hero-q" class="sr-only">${esc(t.search)}</label><input id="hero-q" name="q" placeholder="${esc(t.searchPlaceholder)}"><button class="btn accent">${esc(t.search)}</button></form>
    <div class="hero-links"><a href="${href(['synthesis'])}">${esc(t.ctaSynthesis)}</a><a href="${href(['consulting'])}" class="muted-link">${esc(t.ctaConsulting)}</a></div>
    </div><div class="hero-art">${LOGO(260, '#94A3B8', 'var(--accent)')}</div></div></section>
  <section class="container section"><div class="section-head"><h2>${esc(t.categories)}</h2><a href="${href(['catalog'])}" class="accent-link">${esc(t.allCatalog)}</a></div>
    <div class="grid cats">${D.categories.map((c) => `<a href="${href(['catalog', c.slug])}" class="card cat-card${c.image ? ' has-img' : ''}">${c.image ? `<img src="${c.image[lang]}" alt="" class="cat-img">` : ''}<div class="title">${esc(c.name[lang])}</div><div class="muted">${esc(c.desc[lang])}</div></a>`).join('')}</div></section>
  <section class="fluo-band"><img src="${D.homeFluo}" alt="" class="fluo-bg"><div class="container fluo-content">
    <p class="kicker light">${esc(t.fluoKicker)}</p><h2>${esc(t.fluoTitle)}</h2><p class="fluo-text">${esc(t.fluoText)}</p>
    <ul class="apps">${(D.categories.find((c) => c.slug === 'fluorescent-dyes') || { apps: { tr: [], en: [] } }).apps[lang].map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
    <a href="${href(['catalog', 'fluorescent-dyes'])}" class="btn accent">${esc(t.fluoCta)}</a><p class="fluo-note">${esc(t.illustrationNote)}</p></div></section>
  <section class="container section"><h2>${esc(t.featured)}</h2><div class="grid products">${D.products.slice(0, 4).map(card).join('')}</div></section>
  <section class="band"><div class="container grid services">
    <div class="service"><p class="kicker">${esc(t.synthesisKicker)}</p><h3>${esc(t.synthesisTitle)}</h3><p class="muted">${esc(t.synthesisText)}</p><a href="${href(['synthesis'])}" class="btn accent">${esc(t.synthesisCta)}</a></div>
    <div class="service"><p class="kicker">${esc(t.consultingKicker)}</p><h3>${esc(t.consultingTitle)}</h3><p class="muted">${esc(t.consultingText)}</p><a href="${href(['consulting'])}" class="btn dark">${esc(t.consultingCta)}</a></div>
  </div></section>
  <section class="container section"><h2>${esc(t.howTitle)}</h2><div class="grid steps">${t.steps.map(([a, b], i) => `<div><div class="step-num">0${i + 1}</div><div class="step-title">${esc(a)}</div><div class="muted">${esc(b)}</div></div>`).join('')}</div></section>`;
}

let searchQ = '';
function catalog(slug) {
  const t = d();
  const cur = D.categories.find((c) => c.slug === slug);
  const side = `<aside class="cat-nav" aria-label="${esc(t.categories)}">
    <a href="${href(['catalog'])}" class="cat-row${!cur ? ' active' : ''}">${esc(t.all)}</a>
    ${D.categories.map((c) => {
      const ps = D.products.filter((p) => p.category === c.slug);
      const open = sideOpen.includes(c.slug);
      return `<div class="cat-group"><button class="cat-row${cur && c.slug === cur.slug ? ' current' : ''}" data-side="${esc(c.slug)}" aria-expanded="${open}"><span>${esc(c.name[lang])}</span><span class="cat-meta">${ps.length}${CHEV.replace('class="chev"', `class="chev${open ? ' up' : ''}"`)}</span></button>
      ${open ? `<ul class="cat-products">${ps.length ? '' : `<li class="muted small">${esc(t.menuEmpty)}</li>`}${ps.map((p) => `<li><a href="${href(['product', p.code.toLowerCase()])}">${esc(short(p))}</a></li>`).join('')}${ps.length && (!cur || c.slug !== cur.slug) ? `<li><a href="${href(['catalog', c.slug])}" class="see-all">${esc(t.seeAll)}</a></li>` : ''}</ul>` : ''}</div>`;
    }).join('')}</aside>`;
  return `<div class="container section catalog">${side}<div class="catalog-main">
    ${cur && cur.image ? `<figure class="cat-banner${cur.theme === 'light' ? ' light' : ''}"><img src="${cur.image[lang]}" alt=""><div class="cat-banner-text"><h1 class="page-title">${esc(cur.name[lang])}</h1><p>${esc(cur.desc[lang])}</p>${cur.apps[lang].length ? `<ul class="apps">${cur.apps[lang].map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}</div>${cur.slug === 'fluorescent-dyes' ? `<figcaption>${esc(t.illustrationNote)}</figcaption>` : ''}</figure>`
      : `<h1 class="page-title">${esc(cur ? cur.name[lang] : t.nav.catalog)}</h1>${cur ? `<p class="muted">${esc(cur.desc[lang])}</p>` : ''}`}
    <label for="catalog-search" class="sr-only">${esc(t.search)}</label>
    <input id="catalog-search" class="input" type="search" value="${esc(searchQ)}" placeholder="${esc(t.searchPlaceholder)}">
    <div id="results"></div></div></div>`;
}
function results(slug) {
  const t = d();
  const n = searchQ.trim().toLowerCase();
  const list = D.products.filter((p) => (!slug || p.category === slug) && (!n || [p.code, p.name.tr, p.name.en, p.cas, p.formula].join(' ').toLowerCase().includes(n)));
  return `<p class="muted small">${list.length} ${esc(t.results)}</p>` + (list.length ? `<div class="grid products">${list.map(card).join('')}</div>` : `<div class="empty"><span class="empty-mark">${LOGO(56, 'currentColor', 'currentColor')}</span>${esc(t.noResults)}</div>`);
}

let pickSize = null;
function product(code) {
  const t = d();
  const p = D.products.find((x) => x.code.toLowerCase() === code);
  if (!p) return notFound();
  const cat = D.categories.find((c) => c.slug === p.category);
  if (!pickSize || !p.sizes.some((s) => s.size === pickSize)) pickSize = p.sizes[0] && p.sizes[0].size;
  const specs = [[t.catNo, p.code], [t.cas, p.cas], [t.formula, p.formula], [t.mw, p.mw ? p.mw + ' g/mol' : ''], [t.purity, p.purity[lang]]].filter((x) => x[1]);
  return `<div class="container section"><nav class="crumbs"><a href="${href(['catalog'])}">${esc(t.nav.catalog)}</a>${cat ? ` / <a href="${href(['catalog', cat.slug])}">${esc(cat.name[lang])}</a>` : ''}</nav>
    <div class="two-col"><div><h1 class="page-title">${esc(pname(p))}</h1>
      ${p.svg ? `<img class="structure-lg" src="${p.svg}" alt="${esc(pname(p))}: ${esc(t.structure)}">` : ''}
      <p class="lead-dark">${esc(p.description[lang])}</p>
      <dl class="specs">${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      ${p.restricted ? `<p class="notice warn">${esc(t.restricted)}</p>` : ''}
      <h2 class="small-head">${esc(t.documents)}</h2><ul class="docs"><li>${esc(t.sds)}: ${esc(t.docsOnRequest)}</li><li>${esc(t.coa)}: ${esc(t.docsOnRequest)}</li></ul></div>
      <div class="panel"><div class="add-quote"><fieldset class="sizes"><legend class="sr-only">${esc(t.packSize)}</legend>
        ${p.sizes.map((s, i) => `<label class="size${s.size === pickSize ? ' selected' : ''}"><input type="radio" name="size" data-size="${esc(s.size)}" ${s.size === pickSize ? 'checked' : ''}><span>${esc(s.size)}</span><span class="price">${price(s.price, s.currency)}</span></label>`).join('')}
      </fieldset><button class="btn dark" data-add="${esc(p.code)}">${esc(t.addToQuote)}</button></div></div></div></div>`;
}

const field = (id, label, type, req, area) => `<div class="field"><label for="${id}">${esc(label)}${req ? ' *' : ''}</label>${area ? `<textarea id="${id}" name="${id}" rows="4" ${req ? 'required' : ''}></textarea>` : `<input id="${id}" name="${id}" type="${type || 'text'}" ${req ? 'required' : ''}>`}</div>`;
const previewNote = () => lang === 'tr' ? 'Önizleme: form şu an gönderilmez. Yayında talepler e-postanıza gelecek.' : 'Preview: the form is not sent. On the live site requests arrive by email.';
const formWrap = (kind, inner) => `<form class="form" data-form="${kind}">${inner}<button class="btn accent">${esc(d().send)}</button></form>`;

function quotePage() {
  const t = d();
  const table = quote.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>${esc(t.catNo)}</th><th>${esc(t.product)}</th><th>${esc(t.packSize)}</th><th>${esc(t.quantity)}</th><th><span class="sr-only">${esc(t.remove)}</span></th></tr></thead><tbody>
    ${quote.map((it, i) => `<tr><td>${esc(it.code)}</td><td>${esc(it.name)}</td><td>${esc(it.size)}</td><td><input aria-label="${esc(t.quantity)}" class="qty" type="number" min="1" value="${it.qty}" data-qty="${i}"></td><td><button class="link-btn" data-rm="${i}">${esc(t.remove)}</button></td></tr>`).join('')}
    </tbody></table></div>` : `<div class="empty"><span class="empty-mark">${LOGO(56, 'currentColor', 'currentColor')}</span>${esc(t.quoteEmpty)}</div>`;
  return `<div class="container section"><h1 class="page-title">${esc(t.quoteTitle)}</h1><div class="two-col"><div>${table}</div>
    <div class="panel">${formWrap('quote', field('name', t.name, 'text', 1) + field('institution', t.institution, 'text', 1) + field('email', t.email, 'email', 1) + field('phone', t.phone, 'tel') + field('notes', t.notes, '', 0, 1))}</div></div></div>`;
}
function service(kind) {
  const t = d();
  const intro = kind === 'synthesis' ? `<p class="kicker">${esc(t.synthesisKicker)}</p><h1 class="page-title">${esc(t.synthesisTitle)}</h1><p class="lead-dark">${esc(t.synthesisText)}</p>`
    : kind === 'consulting' ? `<p class="kicker">${esc(t.consultingKicker)}</p><h1 class="page-title">${esc(t.consultingTitle)}</h1><p class="lead-dark">${esc(t.consultingText)}</p>`
    : `<h1 class="page-title">${esc(t.contactTitle)}</h1><p class="lead-dark">${esc(D.company.email)}<br>${esc(D.company.phone)}<br>${esc(D.company.address)}</p>`;
  const title = kind === 'synthesis' ? t.synthesisFormTitle : kind === 'consulting' ? t.consultingFormTitle : t.contactTitle;
  let f = field('name', t.name, 'text', 1) + field('institution', t.institution) + field('email', t.email, 'email', 1) + field('phone', t.phone, 'tel');
  if (kind === 'synthesis') f += field('target', t.targetMolecule, 'text', 1) + field('amount', t.amount, 'text', 1) + field('purity', t.targetPurity) + field('deadline', t.deadline);
  if (kind === 'consulting') f += field('topic', t.topic, 'text', 1);
  f += field('notes', t.notes, '', kind !== 'synthesis', 1);
  return `<div class="container section two-col"><div>${intro}</div><div class="panel"><h2 class="small-head">${esc(title)}</h2>${formWrap(kind, f)}</div></div>`;
}
const about = () => `<div class="container section narrow"><h1 class="page-title">${esc(d().aboutTitle)}</h1><p class="lead-dark">${esc(d().aboutText)}</p></div>`;
const legal = (doc) => d().legalDocs[doc] ? `<div class="container section narrow"><h1 class="page-title">${esc(d().legalDocs[doc])}</h1><p class="muted">${esc(d().legalPlaceholder)}</p></div>` : notFound();
const notFound = () => `<div class="container section narrow"><h1 class="page-title">404</h1><p><a href="${href([])}">REAXYN</a></p></div>`;

let lastRoute = '';
function render() {
  const r = parse();
  lang = r.l;
  document.documentElement.lang = lang;
  const route = r.page + '/' + r.rest;
  if (route !== lastRoute) {
    menuOpen = false; mobileOpen = false;
    if (r.page === 'catalog') sideOpen = r.rest ? [r.rest] : [];
    if (r.page !== 'catalog') searchQ = '';
    lastRoute = route;
    window.scrollTo(0, 0);
  }
  let body;
  switch (r.page) {
    case 'home': body = home(); break;
    case 'catalog': body = catalog(r.rest); break;
    case 'product': body = product(r.rest); break;
    case 'quote': body = quotePage(); break;
    case 'synthesis': case 'consulting': case 'contact': body = service(r.page); break;
    case 'about': body = about(); break;
    case 'legal': body = legal(r.rest); break;
    default: body = notFound();
  }
  document.getElementById('app').innerHTML = `<div class="preview-bar">${lang === 'tr' ? 'Önizleme · site henüz yayında değil' : 'Preview · site not live yet'}</div>` + header() + `<main>${body}</main>` + footer();
  if (r.page === 'catalog') document.getElementById('results').innerHTML = results(r.rest);
}

const app = document.getElementById('app');
app.addEventListener('click', (e) => {
  const el = e.target.closest('button, a, input');
  if (!el) { if (menuOpen && !e.target.closest('.catmenu-panel')) { menuOpen = false; render(); } return; }
  const ds = el.dataset;
  if (ds.act === 'menu') { menuOpen = !menuOpen; render(); return; }
  if (ds.act === 'mobile') { mobileOpen = !mobileOpen; render(); return; }
  if (ds.mcat) { menuCat = ds.mcat; render(); return; }
  if (ds.side) { sideOpen = sideOpen.includes(ds.side) ? sideOpen.filter((s) => s !== ds.side) : [...sideOpen, ds.side]; render(); return; }
  if (ds.size) { pickSize = ds.size; render(); return; }
  if (ds.add) {
    const p = D.products.find((x) => x.code === ds.add);
    const i = quote.findIndex((x) => x.code === p.code && x.size === pickSize);
    if (i >= 0) quote[i].qty++; else quote.push({ code: p.code, name: short(p), size: pickSize, qty: 1 });
    save(); render();
    const b = app.querySelector('[data-add]'); if (b) { b.textContent = d().added; setTimeout(() => { b.textContent = d().addToQuote; }, 1500); }
    return;
  }
  if (ds.rm) { quote.splice(+ds.rm, 1); save(); render(); return; }
  if (el.tagName === 'A' && el.getAttribute('href') === location.hash) { lastRoute = ''; render(); }
});
app.addEventListener('mouseover', (e) => {
  const b = e.target.closest('[data-mcat]');
  if (b && b.dataset.mcat !== menuCat) { menuCat = b.dataset.mcat; render(); }
});
app.addEventListener('input', (e) => {
  if (e.target.id === 'catalog-search') { searchQ = e.target.value; document.getElementById('results').innerHTML = results(parse().rest); }
  if (e.target.dataset.qty) { quote[+e.target.dataset.qty].qty = Math.max(1, +e.target.value || 1); save(); }
});
app.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.dataset.form === 'search') { searchQ = f.q.value; lastRoute = 'catalog/'; location.hash = href(['catalog']); render(); return; }
  f.outerHTML = `<p class="notice ok" role="status">${esc(previewNote())}</p>`;
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) { menuOpen = false; render(); } });
window.addEventListener('hashchange', render);
render();
}
