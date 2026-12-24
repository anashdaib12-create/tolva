/* ==========================================================
   تولفا — السكربت
   1) بيانات المنتجات (مكان واحد لتعديل الأسعار وكل شيء)
   2) إعدادات الدفع (سلة + واتساب)
   3) الافتتاحية
   4) عرض المنتجات + نافذة المنتج
   5) السلة (localStorage) + الإشعار + إتمام الطلب
   6) الحركة عند التمرير
   ========================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1) بيانات المنتجات
     كل المعلومات مأخوذة من ملفات العلب (الوزن، الحبات، المكونات، القيم الغذائية).
     الأسعار مؤقتة — عدّلها من هنا فقط.
     sallaProductId / sku: تُعبّأ لاحقاً عند توفر أرقام المنتجات من سلة.
     --------------------------------------------------------- */
  var PRODUCTS = [
    {
      id: 'maamoul-burr', name: 'معمول هشة حشوة تمر', variant: 'بر بدون سكر', category: ['maamoul', 'nosugar'],
      price: 20, pieces: 24, weight: 340, color: '#A28364', pattern: 'brown',
      image: 'images/products/maamoul-burr.webp', photos: ['images/gallery/jar-burr.jpg'],
      ingredients: ['دقيق بر', 'سمن نباتي', 'ماء', 'خميرة', 'مطيبات'],
      nutrition: { energy: 115, protein: 1, fat: 6, carbs: 14, fiber: 2 },
      sallaProductId: null, sku: null
    },
    {
      id: 'maamoul-dukhn', name: 'معمول هشة حشوة تمر', variant: 'دخن بدون سكر', category: ['maamoul', 'nosugar'],
      price: 20, pieces: 24, weight: 340, color: '#9C9C5D', pattern: 'gold',
      image: 'images/products/maamoul-dukhn.webp', photos: ['images/gallery/jar-dukhn.jpg'],
      ingredients: ['دقيق بر', 'سمن نباتي', 'ماء', 'خميرة', 'مطيبات'],
      nutrition: { energy: 106, protein: 1.25, fat: 3.75, carbs: 16.75, fiber: 1.5 },
      sallaProductId: null, sku: null
    },
    {
      id: 'maamoul-abyad', name: 'معمول هشة حشوة تمر', variant: 'أبيض بالسكر', category: ['maamoul'],
      price: 20, pieces: 24, weight: 340, color: '#8A9986', pattern: 'green',
      image: 'images/products/maamoul-abyad.webp', photos: ['images/gallery/jar-abyad.jpg'],
      ingredients: ['دقيق', 'سمن نباتي', 'ماء', 'سكر', 'خميرة', 'مطيبات'],
      nutrition: { energy: 106, protein: 1, fat: 4, carbs: 16, fiber: 1 },
      sallaProductId: null, sku: null
    },
    {
      id: 'maqshousha', name: 'مقشوشة تمر', variant: 'من التراث الحايلي', category: ['sha3biyat'],
      price: 30, pieces: 18, weight: 400, color: '#4E4E44', pattern: 'charcoal',
      image: 'images/products/maqshousha.webp', photos: ['images/gallery/box-charcoal.jpg'],
      ingredients: ['دقيق بر', 'زبدة', 'عجينة تمر فاخر', 'حليب', 'سكر', 'عسل', 'مطيبات', 'سمسم'],
      nutrition: { energy: 89, protein: 1, fat: 4, carbs: 12, fiber: 1 },
      sallaProductId: null, sku: null
    },
    {
      id: 'qursiya-shaeer', name: 'قرصية الشعير', variant: 'حشوة التمر بدون سكر', category: ['sha3biyat', 'nosugar'],
      price: 30, pieces: 18, weight: 450, color: '#804851', pattern: 'maroon',
      image: 'images/products/qursiya-shaeer.webp', photos: ['images/gallery/box-maroon.jpg'],
      ingredients: ['شعير', 'دقيق بر', 'عجينة تمر فاخر', 'بيض', 'نشاء', 'ملح', 'بيكنج بودر', 'جلوكوز', 'زيت نباتي النخيل'],
      nutrition: { energy: 56, protein: 1, fat: 2, carbs: 8, fiber: 1 },
      sallaProductId: null, sku: null
    },
    {
      id: 'qursiya-burr', name: 'قرصية البر بزيت الزيتون', variant: 'حشوة تمر بدون سكر', category: ['sha3biyat', 'nosugar'],
      price: 30, pieces: 18, weight: 440, color: '#BBA05C', pattern: 'gold',
      image: 'images/products/qursiya-burr.webp', photos: ['images/gallery/box-gold.jpg'],
      ingredients: ['دقيق بر', 'شوفان حبة كاملة', 'عجينة تمر فاخرة', 'زيت الزيتون (الجوف)', 'دبس', 'حليب'],
      nutrition: { energy: 97, protein: 1, fat: 4, carbs: 15, fiber: 1 },
      sallaProductId: null, sku: null
    },
    {
      id: 'mini-bites', name: 'ميني بايتس حشوة تمر', variant: 'بر', category: ['sha3biyat'],
      price: 30, pieces: 30, weight: 450, color: '#5F9D7D', pattern: 'green',
      image: 'images/products/mini-bites.webp', photos: ['images/gallery/box-green.jpg'],
      ingredients: ['دقيق بر', 'عجينة تمر فاخر', 'زبدة حيواني', 'حليب', 'هيل', 'سكر'],
      nutrition: { energy: 107, protein: 1, fat: 5, carbs: 15, fiber: 1 },
      sallaProductId: null, sku: null
    },
    {
      id: 'jawziya', name: 'جوزية الحليب المحموس', variant: 'بالكراميل', category: ['sha3biyat'],
      price: 30, pieces: 20, weight: 365, color: '#665B91', pattern: 'purple',
      image: 'images/products/jawziya.webp', photos: ['images/gallery/box-purple.jpg'],
      ingredients: ['دقيق', 'سكر', 'بيض', 'حليب', 'كراميل', 'جلوكوز', 'فانيليا'],
      nutrition: { energy: 115, protein: 4, fat: 7, carbs: 12, fiber: 2 },
      sallaProductId: null, sku: null
    }
  ];

  /* ---------------------------------------------------------
     2) إعدادات الدفع
     - رابط الدفع الحالي في سلة هو صفحة دفع موجودة، ولا ينقل منتجات موقعنا تلقائياً.
     - المزامنة الفعلية تحتاج واجهة سلة (Storefront Checkout APIs) + أرقام منتجات سلة + خادم وسيط.
       عند جهوزها: فعّل sallaSync واكتب الدالة syncCartToSalla (موجودة بالأسفل).
     --------------------------------------------------------- */
  var CHECKOUT = {
    currency: 'ر.س',
    whatsapp: '966534228333',
    sallaCheckoutUrl: 'https://salla.sa/tolva/checkout-next/nLoJANdw9lzeg85Waqx4EP1x6GbBXxExGXyQbG0Z6BmykYjK2MVOrX7R?currency=SAR&has_apple_pay=true',
    sallaStoreUrl: 'https://salla.sa/tolva',
    sallaStoreIdentifier: '592273972',
    sallaSync: false,          // يبقى false حتى يتوفر الربط الخلفي
    syncEndpoint: ''           // مثال لاحقاً: https://api.your-domain.com/salla/cart
  };

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var byId = {}; PRODUCTS.forEach(function (p) { byId[p.id] = p; });
  var money = function (n) { return (Math.round(n * 100) / 100).toLocaleString('ar-SA-u-nu-latn') + ' ' + CHECKOUT.currency; };
  var fullName = function (p) { return p.name + ' — ' + p.variant; };
  var patUrl = function (p) { return "url('images/brand/pattern-" + p.pattern + ".png')"; };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------------------------------------------------------
     3) الافتتاحية: أخضر ← اللوقو ← الشعار ← وقفة ← انتقال للكريمي
     --------------------------------------------------------- */
  /* افتتاحية الخط: قلم وهمي بيمشي على خط منتصف كل حرف من الشعار الأصلي.
     كل ضربة مقسومة لقطع قصيرة بعرض سماكة الحرف بمكانها، وهي قناع
     بيكشف الشعار الفيكتور الأصلي. بالنهاية بنشيل الأقنعة كلها.
     أداء: الأطوال محسوبة مسبقاً، رأس القلم طبقة HTML بتتحرك بـ transform،
     الحروف اللي ما إجا دورها مخفية، واللي خلصت بينشال قناعها فوراً. */
  function runIntro(done) {
    var intro = $('#intro');
    if (!intro || !root.classList.contains('intro-on')) { if (intro) intro.remove(); done(); return; }
    var stage = $('#introStage'), nib = $('#tvNib'), svg = stage.querySelector('svg');
    var RUNS = JSON.parse($('#introRuns').textContent);
    var SPEED = { word: 1500, dot: 0, orn: 2600, tag: 3900, tagdot: 0 };
    var BASE  = { word: .03, dot: .075, orn: .02, tag: .012, tagdot: .05 };
    var AIR   = { word: 2600, dot: 3200, orn: 4200, tag: 4200, tagdot: 4200 };
    var VB_X = 600, VB_Y = 348, VB_W = 526, NIB_R = 6.5;
    var easeRun = function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; };
    var easeDot = function (t) { return 1 - Math.pow(1 - t, 3); };
    var major = function (ph) { return ph === 'tagdot' ? 'tag' : ph; };

    // نقاط كل قطعة من الـ d نفسه (مرة وحدة) عشان نحسب مكان القلم بدون getPointAtLength
    function parse(el) {
      var n = el.getAttribute('d').match(/-?[\d.]+/g).map(Number), pts = [], cum = [0];
      for (var i = 0; i < n.length; i += 2) pts.push([n[i], n[i + 1]]);
      for (var j = 1; j < pts.length; j++) cum.push(cum[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
      return { pts: pts, cum: cum };
    }
    function pointAt(sg, len) {
      var g = sg.geo || (sg.geo = parse(sg.el)), c = g.cum, k = 1;
      while (k < c.length - 1 && c[k] < len) k++;
      var a = g.pts[k - 1], b = g.pts[k], span = (c[k] - c[k - 1]) || 1, f = Math.max(0, Math.min(1, (len - c[k - 1]) / span));
      return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f };
    }

    var groups = {}, left = {};
    Array.prototype.forEach.call(intro.querySelectorAll('.el'), function (g) { groups[g.getAttribute('data-el')] = g; });
    var plan = [], t = .3, last = null, lastPh = null;
    RUNS.forEach(function (r) {
      var ph = r[1], segs = r[0].map(function (id) {
        var el = document.getElementById(id);
        return { el: el, L: parseFloat(el.getAttribute('data-l')), c: parseFloat(el.getAttribute('data-c')) || parseFloat(el.getAttribute('data-l')), w: parseFloat(el.getAttribute('stroke-width')) };
      });
      var C = 0; segs.forEach(function (sg) { sg.c0 = C; C += sg.c; });
      var p0 = pointAt(segs[0], 0);
      if (last) {
        var d = Math.hypot(p0.x - last.x, p0.y - last.y);
        var air = (lastPh && major(lastPh) !== major(ph) ? .07 : (ph === 'word' ? .012 : .004)) + d / AIR[ph];
        plan.push({ type: 'air', a: last, b: p0, t0: t, dur: air });
        t += air;
      }
      var dot = ph === 'dot' || ph === 'tagdot';
      var dur = dot ? BASE[ph] : BASE[ph] + C / SPEED[ph];
      plan.push({ type: 'run', segs: segs, C: C, ph: ph, t0: t, dur: dur, dot: dot, idx: -1, g: r[2] });
      left[r[2]] = (left[r[2]] || 0) + 1;
      segs.forEach(function (sg) {
        sg.el.style.strokeDasharray = sg.L + ' ' + (sg.L + sg.w * 2 + 4);
        sg.el.style.strokeDashoffset = sg.L;
      });
      t += dur;
      var ls = segs[segs.length - 1]; last = pointAt(ls, ls.L); lastPh = ph;
    });
    var TOTAL = t, raf, start, ended = false, finished = false, timers = [], scale = 1, nibOn = false, first = 0;

    function measure() { scale = svg.getBoundingClientRect().width / VB_W; nib.style.setProperty('--nib', (NIB_R * 2 * scale).toFixed(2) + 'px'); }
    function full(sg) { sg.el.style.strokeOpacity = 1; sg.el.style.strokeDasharray = 'none'; }
    function setNib(x, y, r, o) {
      nib.style.transform = 'translate3d(' + ((x - VB_X) * scale).toFixed(1) + 'px,' + ((y - VB_Y) * scale).toFixed(1) + 'px,0) scale(' + (r / NIB_R).toFixed(3) + ')';
      nib.style.opacity = o; nibOn = true;
    }
    function frame(now) {
      var s = (now - start) / 1000, nibSet = false;
      for (var i = first; i < plan.length; i++) {
        var p = plan[i];
        if (s < p.t0) break;
        var k = Math.min(1, (s - p.t0) / p.dur);
        if (p.type === 'air') {
          if (k < 1) { var e = easeRun(k); setNib(p.a.x + (p.b.x - p.a.x) * e, p.a.y + (p.b.y - p.a.y) * e, 3, .28); nibSet = true; }
          else if (i === first) first++;
          continue;
        }
        if (p.done) { if (i === first) first++; continue; }
        if (p.idx < 0) groups[p.g].removeAttribute('visibility');
        var x = (p.dot ? easeDot(k) : easeRun(k)) * p.C, j = Math.max(0, p.idx);
        while (j < p.segs.length - 1 && p.segs[j].c0 + p.segs[j].c <= x) j++;
        for (var q = Math.max(0, p.idx); q < j; q++) full(p.segs[q]);
        p.idx = j;
        var sg = p.segs[j], f = Math.max(0, Math.min(1, (x - sg.c0) / sg.c)), len = sg.L * f;
        sg.el.style.strokeOpacity = 1;
        sg.el.style.strokeDashoffset = sg.L - len;
        if (k >= 1) {
          p.segs.forEach(full); p.done = true;
          // الحرف خلص: نشيل قناعه (نفس الشكل بالضبط، بس أخف على الرسم)
          if (--left[p.g] === 0) groups[p.g].removeAttribute('mask');
        } else {
          var pt = pointAt(sg, len);
          setNib(pt.x, pt.y, p.ph === 'word' ? Math.max(3.2, Math.min(6.5, sg.w * .55)) : 2.6, .95); nibSet = true;
        }
      }
      if (!nibSet && nibOn) { nib.style.opacity = 0; nibOn = false; }
      if (s < TOTAL + .05) raf = requestAnimationFrame(frame); else written();
    }
    // خلصت الكتابة: الشعار الأصلي بدون أقنعة، وهج خفيف، وقفة، وبعدين الموقع
    function written() {
      if (ended) return; ended = true;
      cancelAnimationFrame(raf);
      nib.style.opacity = 0;
      plan.forEach(function (p) { if (p.type === 'run') p.segs.forEach(full); });
      Object.keys(groups).forEach(function (k) { groups[k].removeAttribute('mask'); groups[k].removeAttribute('visibility'); });
      intro.classList.add('is-done');
      stage.classList.add('is-settle');
      timers.push(setTimeout(finish, 1100));
    }
    function finish() {
      if (finished) return; finished = true;
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', measure);
      intro.classList.add('is-out');
      root.classList.remove('intro-on');
      try { sessionStorage.setItem('tolva-intro', '1'); } catch (e) {}
      done();
      setTimeout(function () { intro.remove(); }, 1000);
    }
    intro.addEventListener('click', function () { if (!ended) written(); else finish(); });
    window.addEventListener('resize', measure);
    measure();
    // نبدأ على الفريم الجاي عشان ما يصير أي وميض
    requestAnimationFrame(function (n) { start = n; raf = requestAnimationFrame(frame); });
  }

  /* ---------------------------------------------------------
     4) المنتجات
     --------------------------------------------------------- */
  /* سحب أفقي باللمس — في الاتجاه العربي: السحب لليمين = التالي */
  function onSwipe(el, cb) {
    if (!el) return;
    var x0 = null, y0 = 0, t0 = 0;
    el.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3 && Date.now() - t0 < 900) cb(dx > 0 ? 1 : -1);
    }, { passive: true });
  }

  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>';
  function renderGrid() {
    var grid = $('#productGrid');
    grid.innerHTML = PRODUCTS.map(function (p) {
      var noSugar = p.category.indexOf('nosugar') > -1;
      return '<article class="card" data-reveal="up" data-cat="' + p.category.join(' ') + '" style="--c:' + p.color + ';--pat:' + patUrl(p) + '">' +
        '<button class="card__media" type="button" data-open="' + p.id + '" aria-label="تفاصيل ' + esc(fullName(p)) + '">' +
          (noSugar ? '<span class="card__badge">بدون سكر</span>' : '') +
          '<img src="' + p.image + '" alt="' + esc(fullName(p)) + '" loading="lazy" width="820" height="547">' +
        '</button>' +
        '<div class="card__body">' +
          '<h3 class="card__name">' + esc(p.name) + '</h3>' +
          '<p class="card__sub">' + esc(p.variant) + '</p>' +
          '<p class="card__meta">' + p.pieces + ' حبة · ' + p.weight + ' جرام تقريباً</p>' +
          '<div class="card__foot">' +
            '<span class="price"><b>' + p.price + '</b><small>' + CHECKOUT.currency + '</small></span>' +
            '<div class="card__actions">' +
              '<button class="card__more" type="button" data-open="' + p.id + '">التفاصيل</button>' +
              '<button class="add-btn" type="button" data-add="' + p.id + '" aria-label="أضف ' + esc(fullName(p)) + ' إلى السلة">' + PLUS + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function initFilters() {
    $$('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        var f = c.getAttribute('data-filter');
        $$('.chip').forEach(function (x) { var on = x === c; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on); });
        $$('.card').forEach(function (card) {
          var show = f === 'all' || card.getAttribute('data-cat').split(' ').indexOf(f) > -1;
          card.classList.toggle('is-hidden', !show);
          if (show) card.classList.add('is-visible');
        });
      });
    });
  }

  /* نافذة المنتج — رابطها #p-معرف المنتج (يمكن مشاركته) */
  var modal = $('#pmodal'), mQty = 1, mProduct = null, lastFocus = null;
  function openProduct(id, fromHash) {
    var p = byId[id]; if (!p) return;
    mProduct = p; mQty = 1;
    lastFocus = document.activeElement;
    var panel = $('.pmodal__panel', modal);
    panel.style.setProperty('--c', p.color); panel.style.setProperty('--pat', patUrl(p));
    $('#pmTag').textContent = p.category.indexOf('nosugar') > -1 ? 'بدون سكر' : (p.category.indexOf('maamoul') > -1 ? 'معمول' : 'شعبيات');
    $('#pmName').textContent = p.name;
    $('#pmSub').textContent = p.variant;
    $('#pmPrice').innerHTML = '<b>' + p.price + '</b><small>' + CHECKOUT.currency + '</small>';
    $('#pmSpecs').innerHTML =
      '<div><dt>عدد الحبات</dt><dd>' + p.pieces + '</dd></div>' +
      '<div><dt>الوزن الصافي ±</dt><dd>' + p.weight + ' جم</dd></div>' +
      '<div><dt>سعرات الحبة</dt><dd>' + p.nutrition.energy + '</dd></div>';
    var n = p.nutrition;
    $('#pmNutri').innerHTML =
      '<tr><td>الطاقة</td><td>' + n.energy + ' سعرة</td></tr>' +
      '<tr><td>البروتين</td><td>' + n.protein + ' جم</td></tr>' +
      '<tr><td>الدهون الكلية</td><td>' + n.fat + ' جم</td></tr>' +
      '<tr><td>الكربوهيدرات</td><td>' + n.carbs + ' جم</td></tr>' +
      '<tr><td>الألياف الغذائية</td><td>' + n.fiber + ' جم</td></tr>';
    $('#pmIngr').innerHTML = p.ingredients.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
    // الصور: صورة المنتج + صور العلبة/المرطبان
    mImgs = [p.image].concat(p.photos || []);
    mIdx = -1;
    $('#pmThumbs').innerHTML = mImgs.length > 1 ? mImgs.map(function (src, i) {
      return '<button type="button" data-img="' + i + '" aria-label="صورة ' + (i + 1) + ' من ' + mImgs.length + '"><img src="' + src + '" alt="" loading="lazy"></button>';
    }).join('') : '';
    $$('#pmThumbs button').forEach(function (b) {
      b.addEventListener('click', function () { setModalImage(+b.getAttribute('data-img')); });
    });
    $$('[data-pm]', modal).forEach(function (b) { b.hidden = mImgs.length < 2; });
    setModalImage(0, true);
    updateModalQty();
    modal.hidden = false; document.body.style.overflow = 'hidden';
    panel.scrollTop = 0; var body = $('.pmodal__body', modal); if (body) body.scrollTop = 0;
    $('.icon-close', modal).focus({ preventScroll: true });
    if (!fromHash && location.hash !== '#p-' + id) history.pushState(null, '', '#p-' + id);
  }
  /* معرض النافذة: أسهم + سحب + لوحة المفاتيح، مع انتقال ناعم */
  var mImgs = [], mIdx = 0, mFadeT = null;
  function setModalImage(i, instant) {
    var n = mImgs.length; if (!n) return;
    i = (i + n) % n; if (i === mIdx) return;
    mIdx = i;
    var img = $('#pmImg');
    var apply = function () {
      img.src = mImgs[i]; img.alt = fullName(mProduct) + (n > 1 ? ' — صورة ' + (i + 1) + ' من ' + n : '');
      img.classList.toggle('is-photo', i > 0);
      var show = function () { img.classList.remove('is-fading'); };
      if (img.complete) requestAnimationFrame(show); else { img.onload = show; img.onerror = show; }
    };
    clearTimeout(mFadeT);
    if (instant || reduceMotion) { apply(); img.classList.remove('is-fading'); }
    else { img.classList.add('is-fading'); mFadeT = setTimeout(apply, 180); }
    $$('#pmThumbs button').forEach(function (x, k) { x.classList.toggle('is-active', k === i); x.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  }
  $$('[data-pm]', modal).forEach(function (b) {
    b.addEventListener('click', function () { setModalImage(mIdx + +b.getAttribute('data-pm')); });
  });
  onSwipe($('#pmFrame'), function (dir) { if (mImgs.length > 1) setModalImage(mIdx + dir); });
  function updateModalQty() { $('#pmQty').textContent = mQty; $('[data-q="-1"]', modal).disabled = mQty <= 1; }
  function closeProduct(fromHash) {
    if (modal.hidden) return;
    modal.hidden = true; document.body.style.overflow = '';
    if (!fromHash && /^#p-/.test(location.hash)) history.pushState(null, '', location.pathname + location.search);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  function routeFromHash() {
    var m = /^#p-([\w-]+)$/.exec(location.hash);
    if (m && byId[m[1]]) openProduct(m[1], true); else closeProduct(true);
  }

  /* ---------------------------------------------------------
     5) السلة — محفوظة في localStorage: { productId: quantity }
     --------------------------------------------------------- */
  var CART_KEY = 'tolva-cart-v1';
  var cart = load();
  function load() {
    try {
      var c = JSON.parse(localStorage.getItem(CART_KEY) || '{}') || {};
      Object.keys(c).forEach(function (k) { if (!byId[k] || !(c[k] > 0)) delete c[k]; else c[k] = Math.min(99, Math.floor(c[k])); });
      return c;
    } catch (e) { return {}; }
  }
  function save() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function lines() { return Object.keys(cart).map(function (id) { var p = byId[id]; return { p: p, qty: cart[id], total: p.price * cart[id] }; }); }
  function totals() { var l = lines(); return { count: l.reduce(function (s, x) { return s + x.qty; }, 0), sum: l.reduce(function (s, x) { return s + x.total; }, 0), lines: l }; }

  function add(id, qty) {
    if (!byId[id]) return;
    cart[id] = Math.min(99, (cart[id] || 0) + (qty || 1));
    save(); renderCart(); bumpBadge(); showToast(byId[id], qty || 1);
  }
  function setQty(id, qty) { if (qty <= 0) delete cart[id]; else cart[id] = Math.min(99, qty); save(); renderCart(); }

  var badge = $('#cartBadge'), drawer = $('#drawer');
  function renderCart() {
    var t = totals();
    badge.hidden = t.count === 0; badge.textContent = t.count;
    $('#cartBtn').setAttribute('aria-label', 'سلة التسوق — ' + t.count + ' قطعة، ' + money(t.sum));
    $('#drawerCount').textContent = t.count ? '(' + t.count + ' قطعة)' : '';
    $('#sumCount').textContent = t.count;
    $('#sumTotal').textContent = money(t.sum);
    drawer.classList.toggle('is-empty', t.count === 0);
    $('#cartList').innerHTML = t.lines.map(function (l) {
      var p = l.p;
      return '<li class="cart-item" style="--c:' + p.color + '">' +
        '<div class="cart-item__img"><img src="' + p.image + '" alt=""></div>' +
        '<div>' +
          '<div class="cart-item__top"><h3>' + esc(fullName(p)) + '</h3>' +
            '<button class="rm-btn" type="button" data-rm="' + p.id + '" aria-label="حذف ' + esc(fullName(p)) + '"><svg viewBox="0 0 24 24"><use href="#ic-trash"/></svg></button></div>' +
          '<p class="cart-item__unit">سعر الوحدة: ' + money(p.price) + '</p>' +
          '<div class="cart-item__row">' +
            '<div class="qty qty--sm"><button type="button" data-inc="' + p.id + '" aria-label="زيادة">+</button><output>' + l.qty + '</output><button type="button" data-dec="' + p.id + '" aria-label="تقليل">−</button></div>' +
            '<span class="cart-item__sub">' + money(l.total) + '</span>' +
          '</div>' +
        '</div></li>';
    }).join('');
  }
  function bumpBadge() { var b = $('#cartBtn'); b.classList.remove('is-bump'); void b.offsetWidth; b.classList.add('is-bump'); }

  function openCart() { closeToast(); drawer.hidden = false; document.body.style.overflow = 'hidden'; $('.drawer__head .icon-close').focus({ preventScroll: true }); }
  function closeCart() { drawer.hidden = true; if (modal.hidden) document.body.style.overflow = ''; }

  /* إشعار الإضافة */
  var toast = $('#toast'), toastTimer = null, toastLeft = 0, toastStart = 0, TOAST_MS = 5000;
  function showToast(p, qty) {
    clearTimeout(toastTimer);
    $('#toastImgWrap').style.setProperty('--c', p.color);
    $('#toastImg').src = p.image;
    $('#toastName').textContent = fullName(p) + (qty > 1 ? ' × ' + qty : '');
    $('#toastPrice').textContent = money(p.price * qty);
    toast.classList.remove('is-out'); toast.hidden = false;
    var bar = $('#toastBar'); bar.style.animation = 'none'; void bar.offsetWidth;
    bar.style.animation = 'tbar ' + TOAST_MS + 'ms linear forwards';
    bar.style.animationPlayState = 'running';
    toastLeft = TOAST_MS; toastStart = Date.now();
    toastTimer = setTimeout(closeToast, TOAST_MS);
  }
  function closeToast() {
    if (toast.hidden) return; clearTimeout(toastTimer);
    toast.classList.add('is-out'); setTimeout(function () { toast.hidden = true; toast.classList.remove('is-out'); }, 340);
  }
  // يتوقف المؤقت عند التفاعل مع الإشعار
  toast.addEventListener('pointerenter', function () { clearTimeout(toastTimer); toastLeft -= Date.now() - toastStart; $('#toastBar').style.animationPlayState = 'paused'; });
  toast.addEventListener('pointerleave', function () { toastStart = Date.now(); $('#toastBar').style.animationPlayState = 'running'; toastTimer = setTimeout(closeToast, Math.max(800, toastLeft)); });
  $('#toastX').addEventListener('click', closeToast);
  $('#toastView').addEventListener('click', function () { closeProduct(); openCart(); });

  /* إتمام الطلب */
  var co = $('#checkout');
  function openCheckout() {
    var t = totals();
    if (!t.count) { openCart(); return; }
    closeToast();
    $('#coList').innerHTML = t.lines.map(function (l) { return '<li><span>' + esc(fullName(l.p)) + ' × ' + l.qty + '</span><b>' + money(l.total) + '</b></li>'; }).join('');
    $('#coTotal').textContent = money(t.sum);
    co.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeCheckout() { co.hidden = true; if (modal.hidden && drawer.hidden) document.body.style.overflow = ''; }

  function orderText() {
    var t = totals();
    var out = ['السلام عليكم، أرغب بطلب التالي من تولفا:', ''];
    t.lines.forEach(function (l, i) { out.push((i + 1) + '. ' + fullName(l.p) + ' — الكمية: ' + l.qty + ' — ' + money(l.total)); });
    out.push('', 'عدد القطع: ' + t.count, 'المجموع الفرعي: ' + money(t.sum));
    return out.join('\n');
  }

  /* نقطة الربط المستقبلي مع سلة (معزولة):
     يجب أن تُنفّذ عبر خادم وسيط يملك صلاحيات سلة، ويُرجع رابط دفع لسلة مُنشأة بنفس المنتجات.
     لا تضع أي مفاتيح سرية في هذا الملف. */
  function syncCartToSalla(items) {
    if (!CHECKOUT.sallaSync || !CHECKOUT.syncEndpoint) return Promise.resolve(null);
    var payload = items.map(function (l) { return { salla_product_id: l.p.sallaProductId, sku: l.p.sku, quantity: l.qty }; });
    if (payload.some(function (x) { return !x.salla_product_id && !x.sku; })) return Promise.resolve(null);
    return fetch(CHECKOUT.syncEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ store: CHECKOUT.sallaStoreIdentifier, items: payload }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return d && d.checkout_url ? d.checkout_url : null; })
      .catch(function () { return null; });
  }

  $('#coSalla').addEventListener('click', function () {
    var btn = this; btn.disabled = true;
    // نحتفظ بنسخة من الطلب (لا نحذف السلة أبداً عند الانتقال)
    try { sessionStorage.setItem('tolva-last-order', orderText()); } catch (e) {}
    syncCartToSalla(totals().lines).then(function (url) {
      window.location.href = url || CHECKOUT.sallaCheckoutUrl;
    });
  });
  $('#coWa').addEventListener('click', function () {
    window.open('https://wa.me/' + CHECKOUT.whatsapp + '?text=' + encodeURIComponent(orderText()), '_blank', 'noopener');
  });

  /* ---------------------------------------------------------
     الأحداث العامة (تفويض)
     --------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    var el;
    if ((el = t.closest('[data-add]'))) { e.preventDefault(); add(el.getAttribute('data-add'), 1); return; }
    if ((el = t.closest('[data-open]'))) { openProduct(el.getAttribute('data-open')); return; }
    if ((el = t.closest('[data-inc]'))) { var i = el.getAttribute('data-inc'); setQty(i, (cart[i] || 0) + 1); return; }
    if ((el = t.closest('[data-dec]'))) { var d = el.getAttribute('data-dec'); setQty(d, (cart[d] || 0) - 1); return; }
    if ((el = t.closest('[data-rm]'))) { setQty(el.getAttribute('data-rm'), 0); return; }
    if ((el = t.closest('[data-checkout]'))) { closeCart(); openCheckout(); return; }
    if ((el = t.closest('[data-close]'))) { closeProduct(); return; }
    if ((el = t.closest('[data-close-cart]'))) { closeCart(); var g = el.getAttribute('data-goto'); if (g) location.hash = g; return; }
    if ((el = t.closest('[data-close-co]'))) { closeCheckout(); return; }
    if ((el = t.closest('a[href^="#p-"]'))) { e.preventDefault(); openProduct(el.getAttribute('href').slice(3)); return; }
  });
  $('#cartBtn').addEventListener('click', openCart);
  $$('[data-q]', modal).forEach(function (b) {
    b.addEventListener('click', function () { mQty = Math.max(1, Math.min(99, mQty + (+b.getAttribute('data-q')))); updateModalQty(); });
  });
  $('#pmAdd').addEventListener('click', function () { if (mProduct) add(mProduct.id, mQty); });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !modal.hidden && drawer.hidden && co.hidden && mImgs.length > 1) {
      setModalImage(mIdx + (e.key === 'ArrowLeft' ? 1 : -1)); return;
    }
    if (e.key !== 'Escape') return;
    if (!co.hidden) closeCheckout(); else if (!drawer.hidden) closeCart(); else if (!modal.hidden) closeProduct(); else closeToast();
  });
  window.addEventListener('popstate', routeFromHash);
  window.addEventListener('hashchange', routeFromHash);
  // تحديث السلة إذا تغيّرت من تبويب آخر
  window.addEventListener('storage', function (e) { if (e.key === CART_KEY) { cart = load(); renderCart(); } });

  /* قائمة الجوال */
  var menuBtn = $('#menuBtn'), nav = $('#nav');
  menuBtn.addEventListener('click', function () { var o = nav.classList.toggle('is-open'); menuBtn.setAttribute('aria-expanded', o); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); }); });

  /* ---------------------------------------------------------
     6) الحركة عند التمرير + بارالاكس خفيف
     --------------------------------------------------------- */
  function initReveal() {
    $$('[data-stagger]').forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (k, i) { if (k.hasAttribute('data-reveal')) k.style.setProperty('--d', Math.min(i % 4, 3) * 90 + 'ms'); });
    });
    var els = $$('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-visible'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-visible'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    els.forEach(function (e) { io.observe(e); });

    var par = $$('[data-parallax]');
    if (par.length) {
      var tick = false;
      window.addEventListener('scroll', function () {
        if (tick) return; tick = true;
        requestAnimationFrame(function () {
          var y = window.scrollY;
          par.forEach(function (el) { el.style.transform = 'translate3d(0,' + (-y * +el.getAttribute('data-parallax')) + 'px,0)'; });
          tick = false;
        });
      }, { passive: true });
    }
  }

  /* ---------------------------------------------------------
     7) مجموعة الحليب المحموس — عرض فقط، الطلب عبر واتساب
     الأسماء منقولة حرفياً من ملصقات العلب. لا أسعار ولا مكونات بعد.
     --------------------------------------------------------- */
  var MILK = [
    { id: 'classic', name: 'التمر كلاسيك', en: 'Maamoul with Dates classic', tone: '#EFE6D6', w: { closed: 1568 } },
    { id: 'caramel-pecan', name: 'التمر بالكراميل والبيكان', en: 'Roasted Powder Milk Maamoul with Caramel and Pecan Dates', tone: '#E9DDD0', w: { closed: 1932 } },
    { id: 'rahash-pistachio', name: 'التمر بالرهش والفستق', en: 'Maamoul with Rahash and Pistachios Dates', tone: '#E8E1D2', w: { closed: 1568 } }
  ];
  var MILK_VIEWS = [
    { k: 'open', label: 'العلبة مفتوحة' },
    { k: 'detail', label: 'عن قرب' },
    { k: 'closed', label: 'العلبة مغلقة' }
  ];
  function initMilk() {
    var stage = $('#milkStage'); if (!stage) return;
    var slidesEl = $('#milkSlides'), thumbsEl = $('#milkThumbs'), tabsEl = $('#milkTabs');
    var cur = -1, idx = 0, layer = null, turn = 0, MILK_KEY = 'tolva-milk-flavor';
    var srcOf = function (f, v, w) { return 'images/collection/' + f.id + '-' + v + '-' + w + '.webp'; };
    var srcset = function (f, v) {
      var full = (f.w[v] || 1568);
      return [480, 800, full].map(function (w) { return srcOf(f, v, w) + ' ' + w + 'w'; }).join(', ');
    };
    tabsEl.innerHTML = MILK.map(function (f, i) {
      return '<button class="milk__tab" type="button" role="tab" id="milkTab-' + f.id + '" aria-controls="milkDetail" data-milk="' + i + '">' +
        '<span class="milk__pic"><img src="images/collection/' + f.id + '-piece.webp" alt="" width="296" height="370" loading="lazy" decoding="async"></span>' +
        '<span class="milk__cap">' + esc(f.name) + '</span></button>';
    }).join('');
    function show(i) {
      var n = MILK_VIEWS.length; i = (i + n) % n; idx = i;
      $$('.milk__slide', layer).forEach(function (s, k) { var on = k === i; s.classList.toggle('is-active', on); s.setAttribute('aria-hidden', on ? 'false' : 'true'); });
      $$('button', thumbsEl).forEach(function (b, k) { b.classList.toggle('is-active', k === i); b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      $('#milkView').textContent = MILK_VIEWS[i].label + ' · ' + (i + 1) + ' / ' + n;
    }
    /* تلاشٍ متقاطع: الصورة الجديدة تظهر فوق القديمة بعد اكتمال تحميلها، فلا يظهر فراغ */
    function swapLayer(next, instant) {
      var mine = ++turn;
      layer = next;
      if (instant || reduceMotion) { slidesEl.innerHTML = ''; slidesEl.appendChild(next); return; }
      next.classList.add('is-entering');
      slidesEl.appendChild(next);
      var started = false;
      var go = function () {
        if (started) return; started = true;
        if (mine !== turn) { next.remove(); return; }
        void next.offsetWidth; next.classList.remove('is-entering');
        setTimeout(function () { while (mine === turn && slidesEl.firstChild !== next) slidesEl.firstChild.remove(); }, 800);
      };
      var img = $$('.milk__slide img:not(.milk__blur)', next)[idx];
      if (img.decode) img.decode().then(go, go); else { img.onload = go; img.onerror = go; }
      setTimeout(go, 2500);
    }
    function select(fi, focusTab) {
      if (fi === cur) return;
      var first = cur < 0; cur = fi; var f = MILK[fi];
      try { sessionStorage.setItem(MILK_KEY, f.id); } catch (e) {}
      $$('.milk__tab', tabsEl).forEach(function (b, k) {
        var on = k === fi; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
        if (on && focusTab) b.focus();
      });
      $('#milkDetail').setAttribute('aria-labelledby', 'milkTab-' + f.id);
      var next = document.createElement('div');
      next.className = 'milk__layer'; next.style.setProperty('--tone', f.tone);
      next.innerHTML = MILK_VIEWS.map(function (v, k) {
        var sq = f.w[v.k] === 1932;
        return '<figure class="milk__slide milk__slide--' + v.k + (sq ? ' is-square' : '') + (k === idx ? ' is-active' : '') + '">' +
          (sq ? '<img class="milk__blur" src="' + srcOf(f, v.k, 480) + '" alt="" aria-hidden="true" loading="lazy">' : '') +
          '<img src="' + srcOf(f, v.k, 800) + '" srcset="' + srcset(f, v.k) + '" sizes="(min-width: 900px) 520px, 92vw" ' +
          'alt="معمول بالحليب المحموس — ' + esc(f.name) + ' — ' + v.label + '" decoding="async"' + (first ? ' loading="lazy"' : '') + '></figure>';
      }).join('');
      swapLayer(next, first);
      if (first) thumbsEl.innerHTML = MILK_VIEWS.map(function (v, k) {
        return '<button type="button" data-mv="' + k + '" aria-label="' + v.label + '"><img src="' + srcOf(f, v.k, 480) + '" alt="" loading="lazy" decoding="async"><span>' + v.label + '</span></button>';
      }).join('');
      else $$('img', thumbsEl).forEach(function (im, k) {
        var pre = new Image(); pre.onload = function () { if (cur === fi) im.src = pre.src; }; pre.src = srcOf(f, MILK_VIEWS[k].k, 480);
      });
      var name = $('#milkName'); name.textContent = f.name;
      $('#milkEn').textContent = f.en;
      $('#milkWa').href = 'https://wa.me/' + CHECKOUT.whatsapp + '?text=' + encodeURIComponent('مرحباً تولفا، أرغب بالاستفسار عن: معمول بالحليب المحموس — ' + f.name);
      var det = $('#milkDetail'); det.classList.remove('is-in'); void det.offsetWidth; det.classList.add('is-in');
      show(idx);
    }
    tabsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-milk]'); if (b) select(+b.getAttribute('data-milk')); });
    tabsEl.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0; if (!d) return;
      e.preventDefault(); select((cur + d + MILK.length) % MILK.length, true);
    });
    thumbsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-mv]'); if (b) show(+b.getAttribute('data-mv')); });
    $$('[data-gal]', stage).forEach(function (b) { b.addEventListener('click', function () { show(idx + +b.getAttribute('data-gal')); }); });
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx + 1); } else if (e.key === 'ArrowRight') { e.preventDefault(); show(idx - 1); }
    });
    onSwipe(stage, function (dir) { show(idx + dir); });
    var saved = null; try { saved = sessionStorage.getItem(MILK_KEY); } catch (e) {}
    var start = 0; MILK.forEach(function (f, i) { if (f.id === saved) start = i; });
    select(start);
  }

  /* التشغيل */
  renderGrid(); initFilters(); renderCart(); initMilk();
  runIntro(function () { initReveal(); routeFromHash(); });
})();
