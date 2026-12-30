/* ==========================================================
   تولفا — السكربت
   1) بيانات المنتجات
   2) روابط الطلب (المتجر الرسمي + واتساب)
   3) الافتتاحية
   4) عرض المنتجات + نافذة المنتج
   6) الحركة عند التمرير
   ========================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1) بيانات المنتجات
     كل المعلومات مأخوذة من ملفات العلب (الوزن، الحبات، المكونات، القيم الغذائية).
     لا تُعرض أسعار في الموقع؛ السعر والطلب في المتجر الرسمي على سلة.
     --------------------------------------------------------- */
  var PRODUCTS = [
    {
      id: 'maamoul-burr', name: 'معمول بر بدون سكر', variant: 'هشة حشوة تمر', category: ['maamoul', 'nosugar'],
      pieces: 24, weight: 340, color: '#A28364', pattern: 'brown',
      image: 'images/products/maamoul-burr.webp', photos: ['images/gallery/jar-burr.webp'],
      ingredients: ['دقيق بر', 'سمن نباتي', 'ماء', 'خميرة', 'مطيبات'],
      nutrition: { energy: 115, protein: 1, fat: 6, carbs: 14, fiber: 2 }
    },
    {
      id: 'maamoul-dukhn', name: 'معمول دخن بدون سكر', variant: 'هشة حشوة تمر', category: ['maamoul', 'nosugar'],
      pieces: 24, weight: 340, color: '#9C9C5D', pattern: 'gold',
      image: 'images/products/maamoul-dukhn.webp', photos: ['images/gallery/jar-dukhn.webp'],
      ingredients: ['دقيق بر', 'سمن نباتي', 'ماء', 'خميرة', 'مطيبات'],
      nutrition: { energy: 106, protein: 1.25, fat: 3.75, carbs: 16.75, fiber: 1.5 }
    },
    {
      id: 'maamoul-abyad', name: 'معمول أبيض بالسكر', variant: 'هشة حشوة تمر', category: ['maamoul'],
      pieces: 24, weight: 340, color: '#8A9986', pattern: 'green',
      image: 'images/products/maamoul-abyad.webp', photos: ['images/gallery/jar-abyad.webp'],
      ingredients: ['دقيق', 'سمن نباتي', 'ماء', 'سكر', 'خميرة', 'مطيبات'],
      nutrition: { energy: 106, protein: 1, fat: 4, carbs: 16, fiber: 1 }
    },
    {
      id: 'maqshousha', name: 'مقشوشة تمر', variant: 'من التراث الحايلي', category: ['sha3biyat'],
      pieces: 18, weight: 400, color: '#4E4E44', pattern: 'charcoal',
      image: 'images/products/maqshousha.webp', photos: ['images/gallery/box-charcoal.webp'],
      ingredients: ['دقيق بر', 'زبدة', 'عجينة تمر فاخر', 'حليب', 'سكر', 'عسل', 'مطيبات', 'سمسم'],
      nutrition: { energy: 89, protein: 1, fat: 4, carbs: 12, fiber: 1 }
    },
    {
      id: 'qursiya-shaeer', name: 'قرصية الشعير', variant: 'حشوة التمر بدون سكر', category: ['sha3biyat', 'nosugar'],
      pieces: 18, weight: 450, color: '#804851', pattern: 'maroon',
      image: 'images/products/qursiya-shaeer.webp', photos: ['images/gallery/box-maroon.webp'],
      ingredients: ['شعير', 'دقيق بر', 'عجينة تمر فاخر', 'بيض', 'نشاء', 'ملح', 'بيكنج بودر', 'جلوكوز', 'زيت نباتي النخيل'],
      nutrition: { energy: 56, protein: 1, fat: 2, carbs: 8, fiber: 1 }
    },
    {
      id: 'qursiya-burr', name: 'قرصية البر بزيت الزيتون', variant: 'حشوة تمر بدون سكر', category: ['sha3biyat', 'nosugar'],
      pieces: 18, weight: 440, color: '#BBA05C', pattern: 'gold',
      image: 'images/products/qursiya-burr.webp', photos: ['images/gallery/box-gold.webp'],
      ingredients: ['دقيق بر', 'شوفان حبة كاملة', 'عجينة تمر فاخرة', 'زيت الزيتون (الجوف)', 'دبس', 'حليب'],
      nutrition: { energy: 97, protein: 1, fat: 4, carbs: 15, fiber: 1 }
    },
    {
      id: 'mini-bites', name: 'ميني بايتس حشوة تمر', variant: 'بر', category: ['sha3biyat'],
      pieces: 30, weight: 450, color: '#5F9D7D', pattern: 'green',
      image: 'images/products/mini-bites.webp', photos: ['images/gallery/box-green.webp'],
      ingredients: ['دقيق بر', 'عجينة تمر فاخر', 'زبدة حيواني', 'حليب', 'هيل', 'سكر'],
      nutrition: { energy: 107, protein: 1, fat: 5, carbs: 15, fiber: 1 }
    },
    {
      id: 'jawziya', name: 'جوزية الحليب المحموس', variant: 'بالكراميل', category: ['sha3biyat'],
      pieces: 20, weight: 365, color: '#665B91', pattern: 'purple',
      image: 'images/products/jawziya.webp', photos: ['images/gallery/box-purple.webp'],
      ingredients: ['دقيق', 'سكر', 'بيض', 'حليب', 'كراميل', 'جلوكوز', 'فانيليا'],
      nutrition: { energy: 115, protein: 4, fat: 7, carbs: 12, fiber: 2 }
    },
    /* منتجات مضافة من صور العميل: order = 'whatsapp'.
       عدد الحبات والوزن والمكونات والقيم الغذائية تُضاف عند تأكيدها، وما دامت ناقصة لا يظهر مكانها شيء */
    {
      id: 'mini-abyad', name: 'ميني بايتس حشوة تمر', variant: 'بالعجينة الفاتحة', category: ['sha3biyat'],
      color: '#8C7F63', pattern: 'gold', order: 'whatsapp',
      image: 'images/products/mini-abyad.webp', photos: ['images/gallery/mini-abyad.webp']
    },
    {
      id: 'jawziya-caramel', name: 'جوزية بالكراميل', variant: 'محشوة بالكراميل', category: ['sha3biyat'],
      color: '#7C6FA0', pattern: 'purple', order: 'whatsapp',
      image: 'images/products/jawziya-caramel.webp', photos: ['images/gallery/jawziya-caramel.webp']
    },
    {
      id: 'habba-kamila', name: 'معمول الحبة الكاملة بالتمر', variant: 'بدون سكر', category: ['maamoul', 'nosugar'],
      weight: 545, color: '#5C6B52', pattern: 'green', order: 'whatsapp',
      image: 'images/products/habba-kamila.webp', photos: ['images/gallery/habba-jar.webp']
    },
    {
      id: 'petitfour-fustuq', name: 'بيتيفور فستق', variant: 'مغطى بالفستق', category: ['petitfour'],
      color: '#85606B', pattern: 'maroon', order: 'whatsapp',
      image: 'images/products/petitfour-fustuq.webp', photos: ['images/gallery/petitfour-1.webp']
    }
  ];

  /* ---------------------------------------------------------
     2) روابط الطلب — كل أزرار الطلب تفتح المتجر الرسمي على سلة
     --------------------------------------------------------- */
  var LINKS = { store: 'https://salla.sa/tolva', whatsapp: '966534228333' };
  /* المعمول والبيتيفور والقرصية: خياران للطلب، المتجر الرسمي وتحته واتساب.
     الباقي: خيار واحد، المتجر، أو واتساب للمنتج اللي فيه order: 'whatsapp' */
  function orderBoth(p) { return p.category.indexOf('maamoul') > -1 || p.category.indexOf('petitfour') > -1 || p.id.indexOf('qursiya') === 0; }
  function canStore(p) { return orderBoth(p) || p.order !== 'whatsapp'; }
  function canWa(p) { return orderBoth(p) || p.order === 'whatsapp'; }
  function waLabel(p) { return orderBoth(p) ? 'اطلب عبر واتساب' : 'استفسر عبر واتساب'; }
  function inquiryUrl(p) {
    return 'https://wa.me/' + LINKS.whatsapp + '?text=' + encodeURIComponent((orderBoth(p) ? 'مرحباً تولفا، أرغب بطلب: ' : 'مرحباً تولفا، أرغب بالاستفسار عن السعر والتوفر وطلب: ') + fullName(p));
  }

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var byId = {}; PRODUCTS.forEach(function (p) { byId[p.id] = p; });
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

  function meta(p) {
    return [p.pieces ? p.pieces + ' حبة' : '', p.weight ? p.weight + ' جرام تقريباً' : ''].filter(Boolean).join(' · ');
  }
  function renderGrid() {
    var grid = $('#productGrid');
    grid.innerHTML = PRODUCTS.map(function (p) {
      var noSugar = p.category.indexOf('nosugar') > -1;
      return '<article class="card" data-reveal="up" data-cat="' + p.category.join(' ') + '" style="--c:' + p.color + ';--pat:' + patUrl(p) + '">' +
        '<button class="card__media" type="button" data-open="' + p.id + '" aria-label="تفاصيل ' + esc(fullName(p)) + '">' +
          (noSugar ? '<span class="card__badge">بدون سكر</span>' : '') +
          '<img src="' + p.image + '" srcset="' + p.image.replace('.webp', '-480.webp') + ' 480w, ' + p.image + ' 820w" sizes="(min-width: 1100px) 230px, (min-width: 900px) 27vw, (min-width: 640px) 40vw, 78vw" alt="' + esc(fullName(p)) + '" loading="lazy" decoding="async" width="820" height="547">' +
        '</button>' +
        '<div class="card__body">' +
          '<h3 class="card__name"><button type="button" data-open="' + p.id + '">' + esc(p.name) + '</button></h3>' +
          '<p class="card__sub">' + esc(p.variant) + '</p>' +
          (meta(p) ? '<p class="card__meta">' + meta(p) + '</p>' : '') +
          '<div class="card__foot">' +
            (canStore(p) ? '<a class="btn btn--primary btn--block card__store" href="' + LINKS.store + '" target="_blank" rel="noopener" aria-label="اطلب ' + esc(p.name) + ' من المتجر الرسمي">اطلب من المتجر الرسمي</a>' : '') +
            (canWa(p) ? '<a class="btn btn--block card__wa ' + (canStore(p) ? 'btn--ghost' : 'btn--primary') + '" href="' + inquiryUrl(p) + '" target="_blank" rel="noopener" aria-label="' + waLabel(p) + ': ' + esc(fullName(p)) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-wa"/></svg>' + waLabel(p) + '</a>' : '') +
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
  var modal = $('#pmodal'), mProduct = null, lastFocus = null;
  function openProduct(id, fromHash) {
    var p = byId[id]; if (!p) return;
    mProduct = p;
    lastFocus = document.activeElement;
    var panel = $('.pmodal__panel', modal);
    panel.style.setProperty('--c', p.color); panel.style.setProperty('--pat', patUrl(p));
    $('#pmTag').textContent = p.category.indexOf('nosugar') > -1 ? 'بدون سكر' : (p.category.indexOf('maamoul') > -1 ? 'معمول' : (p.category.indexOf('petitfour') > -1 ? 'بيتيفور' : 'شعبيات'));
    $('#pmName').textContent = p.name;
    $('#pmSub').textContent = p.variant;
    $('#pmSpecs').innerHTML =
      (p.pieces ? '<div><dt>عدد الحبات</dt><dd>' + p.pieces + '</dd></div>' : '') +
      (p.weight ? '<div><dt>الوزن الصافي ±</dt><dd>' + p.weight + ' جم</dd></div>' : '') +
      (p.nutrition ? '<div><dt>سعرات الحبة</dt><dd>' + p.nutrition.energy + '</dd></div>' : '');
    $('#pmSpecs').hidden = !(p.pieces || p.weight || p.nutrition);
    var n = p.nutrition;
    $('#pmNutri').innerHTML = !n ? '' :
      '<tr><td>الطاقة</td><td>' + n.energy + ' سعرة</td></tr>' +
      '<tr><td>البروتين</td><td>' + n.protein + ' جم</td></tr>' +
      '<tr><td>الدهون الكلية</td><td>' + n.fat + ' جم</td></tr>' +
      '<tr><td>الكربوهيدرات</td><td>' + n.carbs + ' جم</td></tr>' +
      '<tr><td>الألياف الغذائية</td><td>' + n.fiber + ' جم</td></tr>';
    $('#pmIngr').innerHTML = (p.ingredients || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
    $('#pmNutriH').hidden = $('#pmNutri').hidden = !n;
    $('#pmIngrH').hidden = $('#pmIngr').hidden = !p.ingredients;
    $('.pmodal__store', modal).hidden = !canStore(p);
    $('#pmInquiry').hidden = !canWa(p); $('#pmInquiry p').hidden = orderBoth(p);
    if (canWa(p)) { var w = $('#pmWa'); w.href = inquiryUrl(p); $('span', w).textContent = waLabel(p); w.classList.toggle('btn--ghost', orderBoth(p)); w.classList.toggle('btn--primary', !orderBoth(p)); }
    mountImages(p);
    lock(true);
    clearTimeout(mCloseT); modal.classList.remove('is-closing');
    modal.hidden = false; panel.scrollTop = 0; var body = $('.pmodal__body', modal); if (body) body.scrollTop = 0;
    if (!reduceMotion) void panel.offsetWidth;            // نقطة البداية للانتقال
    modal.classList.add('is-open');
    $('.icon-close', modal).focus({ preventScroll: true });
    if (!fromHash && location.hash !== '#p-' + id) history.pushState(null, '', '#p-' + id);
  }

  /* ---- صور النافذة ----
     كل صورة طبقة ثابتة بتنبني مرة وحدة لكل منتج وبتضل محفوظة: ما في تحميل ثاني ولا تبديل src.
     الطبقة الجديدة ما بتظهر إلا بعد ما تجهز بالكامل (decode)، والقديمة بتضل مكانها لحد وقتها، فما بيظهر إطار فاضي. */
  var mSets = {}, mLayers = [], mIdx = 0, mWant = 0, mCloseT = 0;
  function imagesOf(p) {
    if (mSets[p.id]) return mSets[p.id];
    var srcs = [p.image].concat(p.photos || []);
    return (mSets[p.id] = srcs.map(function (src, i) {
      var d = document.createElement('div'), im = new Image();
      d.className = 'pmodal__layer' + (i ? ' is-photo' : ''); im.decoding = 'async'; im.draggable = false;
      im.alt = fullName(p) + (srcs.length > 1 ? ' — صورة ' + (i + 1) + ' من ' + srcs.length : '');
      im.src = src; d.appendChild(im);
      var ready = im.decode ? im.decode().catch(function () {}) : new Promise(function (r) { im.onload = im.onerror = r; });
      var b = document.createElement('button'), th = new Image();
      b.type = 'button'; b.setAttribute('data-img', i); b.setAttribute('aria-label', 'صورة ' + (i + 1) + ' من ' + srcs.length);
      th.alt = ''; th.width = th.height = 54; th.decoding = 'async'; if (srcs.length > 1) th.src = src.replace('.webp', '-t.webp'); b.appendChild(th);
      return { el: d, thumb: b, ready: ready };
    }));
  }
  /* تجهيز الصور قبل الضغط: أول ما يلمس الزائر المنتج، أو لما المنتج يستقر قدامه */
  function warm(id) { if (byId[id]) imagesOf(byId[id]); }
  function mountImages(p) {
    var frame = $('#pmFrame'); mLayers.forEach(function (l) { l.el.remove(); });
    mLayers = imagesOf(p); mIdx = mWant = 0;
    mLayers.forEach(function (l, i) { l.el.classList.toggle('is-on', i === 0); l.el.setAttribute('aria-hidden', i ? 'true' : 'false'); l.el.style.setProperty('--from', '0px'); frame.insertBefore(l.el, frame.firstElementChild); });
    var many = mLayers.length > 1;
    var tb = $('#pmThumbs'); tb.textContent = ''; if (many) mLayers.forEach(function (l) { tb.appendChild(l.thumb); });
    $$('[data-pm]', modal).forEach(function (b) { b.hidden = !many; });
    markThumb(0);
  }
  function markThumb(i) { $$('#pmThumbs button').forEach(function (x, k) { x.classList.toggle('is-active', k === i); x.setAttribute('aria-current', k === i ? 'true' : 'false'); }); }
  function setModalImage(i, dir) {
    var n = mLayers.length; if (n < 2) return;
    i = (i + n) % n; if (i === mWant) return;
    dir = dir || (i > mWant ? 1 : -1); mWant = i; markThumb(i);
    var set = mLayers, next = set[i];
    next.ready.then(function () {
      if (set !== mLayers || mWant !== i || mIdx === i) return;   // الزائر سبقنا لصورة ثانية
      var old = set[mIdx]; mIdx = i;
      old.el.style.setProperty('--from', dir * 22 + 'px'); next.el.style.setProperty('--from', -dir * 22 + 'px');
      /* نقطة بداية الحركة بتنضبط بس إذا الصورة مخفية بالكامل؛ وإلا بترجع من مكانها بدون رمشة */
      if (getComputedStyle(next.el).opacity === '0') { next.el.style.transition = 'none'; void next.el.offsetWidth; next.el.style.transition = ''; }
      set.forEach(function (l, k) { l.el.classList.toggle('is-on', k === i); l.el.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    });
  }
  $$('[data-pm]', modal).forEach(function (b) {
    b.addEventListener('click', function () { var d = +b.getAttribute('data-pm'); setModalImage(mWant + d, d); });
  });
  $('#pmThumbs').addEventListener('click', function (e) { var b = e.target.closest('[data-img]'); if (b) setModalImage(+b.getAttribute('data-img')); });
  onSwipe($('#pmFrame'), function (dir) { setModalImage(mWant + dir, dir); });

  /* قفل الصفحة ورا النافذة، بدون ما تنزاح على الكمبيوتر لما يختفي شريط التمرير */
  var lockY = 0;
  function lock(on) {
    if (on === root.classList.contains('pm-lock')) return;
    if (on) lockY = window.scrollY;
    var bar = on ? window.innerWidth - root.clientWidth : 0;
    root.style.setProperty('--bar', bar + 'px'); root.classList.toggle('pm-lock', on);
  }
  function closeProduct(fromHash) {
    if (modal.hidden || modal.classList.contains('is-closing')) return;
    modal.classList.add('is-closing'); modal.classList.remove('is-open');
    clearTimeout(mCloseT);
    mCloseT = setTimeout(function () { modal.hidden = true; modal.classList.remove('is-closing'); lock(false); }, reduceMotion ? 0 : 300);
    if (!fromHash && /^#p-/.test(location.hash)) history.pushState(null, '', location.pathname + location.search);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
    /* زر الرجوع بالمتصفح ممكن يحرّك الصفحة؛ بنرجّعها لنفس مكان المنتج */
    if (fromHash) { var y = lockY, back = function () { if (Math.abs(window.scrollY - y) > 1) window.scrollTo({ top: y, behavior: 'instant' }); }; back(); requestAnimationFrame(function () { requestAnimationFrame(back); }); }
  }
  function routeFromHash() {
    var m = /^#p-([\w-]+)$/.exec(location.hash);
    if (m && byId[m[1]]) openProduct(m[1], true); else closeProduct(true);
  }

  /* ---------------------------------------------------------
     الأحداث العامة (تفويض)
     --------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    var el;
    if ((el = t.closest('[data-open]'))) { openProduct(el.getAttribute('data-open')); return; }
    if ((el = t.closest('[data-close]'))) { closeProduct(); return; }
    if ((el = t.closest('a[href^="#p-"]'))) { e.preventDefault(); openProduct(el.getAttribute('href').slice(3)); return; }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && modal.classList.contains('is-open')) {
      var kd = e.key === 'ArrowLeft' ? 1 : -1; setModalImage(mWant + kd, kd); return;
    }
    if (e.key !== 'Escape') return;
    closeProduct();
  });
  /* التجهيز المسبق */
  document.addEventListener('pointerdown', function (e) { var o = e.target.closest && e.target.closest('[data-open]'); if (o) warm(o.getAttribute('data-open')); }, { passive: true });
  function initWarm() {
    var net = navigator.connection; if ((net && net.saveData) || !('IntersectionObserver' in window)) return;
    var wait = {}, io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        var id = x.target.getAttribute('data-open'); clearTimeout(wait[id]);
        if (x.isIntersecting) wait[id] = setTimeout(function () { warm(id); io.unobserve(x.target); }, 350);
      });
    }, { threshold: .5 });
    $$('.card__media').forEach(function (m) { io.observe(m); });
  }
  window.addEventListener('popstate', routeFromHash);
  window.addEventListener('hashchange', routeFromHash);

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
     7) مجموعة الحليب المحموس — الطلب من المتجر الرسمي، والاستفسار عبر واتساب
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
      $('#milkWa').href = 'https://wa.me/' + LINKS.whatsapp + '?text=' + encodeURIComponent('مرحباً تولفا، أرغب بالاستفسار عن: معمول بالحليب المحموس — ' + f.name);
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

  /* ---------------------------------------------------------
     8) فيلم الواجهة: 1 فتح العلبة ← 3 الماكرو ← 4 القمح ← 1
     كل مشهد يُحمَّل قبل دوره بقليل، ويتلاشى فوق السابق في آخر ثانية منه.
     إذا تأخر التحميل يبقى آخر إطار ظاهراً، فلا يظهر فراغ ولا قطع.
     y = موضع القصّ العمودي على الكمبيوتر حتى لا يُقصّ المنتج
     --------------------------------------------------------- */
  var SCENES = [{ n: 1, y: '62%' }, { n: 3, y: '52%' }, { n: 4, y: '50%' }];
  var FADE = .95;
  function initHero() {
    var film = $('#heroFilm'), pauseBtn = $('#heroPause');
    if (!film) return { play: function () {} };
    var wide = window.matchMedia('(min-width: 640px)');
    var save = navigator.connection && navigator.connection.saveData;
    // صورة ثابتة للعلبة المفتوحة: عند تقليل الحركة أو توفير البيانات أو منع التشغيل التلقائي
    function still() {
      $$('#heroPoster source').forEach(function (x) { x.srcset = x.srcset.replace('hero-poster', 'hero-still'); });
      var im = $('#heroPoster img'); im.src = im.src.replace('hero-poster', 'hero-still');
    }
    if (reduceMotion || save) { if (save) still(); return { play: function () {} }; }

    var vids = SCENES.map(function (sc) {
      var v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'none';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.tabIndex = -1; v.disablePictureInPicture = true; v.style.setProperty('--y', sc.y);
      film.appendChild(v); return v;
    });
    var cur = 0, z = 1, started = false, fading = false, inView = true, userPaused = false, raf = 0;
    function load(i) {
      var v = vids[i], src = 'media/hero-' + SCENES[i].n + (wide.matches ? '-d' : '-m') + '.mp4';
      if (v.getAttribute('src') !== src) { v.preload = 'auto'; v.src = src; }
    }
    function run(v) { var p = v.play(); return p && p.catch ? p : Promise.resolve(); }
    function cross() {
      var a = vids[cur], ni = (cur + 1) % vids.length, b = vids[ni];
      if (b.readyState < 3) return;
      fading = true; b.style.zIndex = ++z; b.classList.add('is-fading');
      run(b).then(function () {
        void b.offsetWidth; b.classList.add('is-on');
        setTimeout(function () {
          a.classList.remove('is-on', 'is-fading'); a.pause();
          try { a.currentTime = 0; } catch (e) {}
          cur = ni; fading = false;
        }, FADE * 1000 + 60);
      }).catch(function () { fading = false; });
    }
    function tick() {
      raf = requestAnimationFrame(tick);
      var v = vids[cur]; if (!v.duration || fading) return;
      if (v.currentTime > v.duration * .3) load((cur + 1) % vids.length);
      if (v.duration - v.currentTime <= FADE + .04) cross();
    }
    function sync() {
      if (!started) return;
      var on = started && inView && !document.hidden && !userPaused;
      cancelAnimationFrame(raf); raf = 0;
      vids.forEach(function (v, i) {
        if (!on) v.pause();
        else if ((i === cur || v.classList.contains('is-on')) && !v.ended) run(v).catch(function () {});
      });
      if (on) raf = requestAnimationFrame(tick);
    }
    function begin() {
      var v = vids[cur]; load(cur);
      run(v).then(function () {
        v.style.zIndex = ++z; v.classList.add('is-on'); started = true; pauseBtn.hidden = false; sync();
      }).catch(function (e) {
        if (started || !e || e.name !== 'NotAllowedError') return;
        still(); document.addEventListener('pointerdown', function () { begin(); }, { once: true });
      });
    }
    pauseBtn.addEventListener('click', function () {
      userPaused = !userPaused; pauseBtn.classList.toggle('is-paused', userPaused);
      pauseBtn.setAttribute('aria-label', userPaused ? 'تشغيل الفيديو' : 'إيقاف الفيديو'); sync();
    });
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { inView = en[en.length - 1].isIntersecting; sync(); }, { threshold: .08 }).observe(film);
    // عند تدوير الجهاز أو تغيير الحجم: نرجع للمشهد الأول بالنسخة المناسبة
    var onWide = function () {
      vids.forEach(function (v) { v.pause(); v.classList.remove('is-on', 'is-fading'); v.removeAttribute('src'); v.load(); });
      cur = 0; fading = false; if (started) begin();
    };
    if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
    load(0);
    return { play: begin };
  }

  /* التشغيل */
  renderGrid(); initFilters(); initMilk();
  var hero = initHero();
  runIntro(function () { initReveal(); initWarm(); routeFromHash(); hero.play(); });
})();
