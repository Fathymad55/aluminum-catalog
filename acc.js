/* Schematic part drawings for the accessory items.
   Each drawing is built from the item's own category, name keywords and colour.
   No dimensions are invented: these are illustrative views, labelled as such. */
window.accSVG = function (x, big) {
  var W = big ? 300 : 172, H = big ? 190 : 88;
  var c = x.color || '';
  var col = /اسود/.test(c) ? '#2f3438' : /فضي|استانلس|ستانلس/.test(c) ? '#c3ced3' : /ذهبي/.test(c) ? '#d5ab52' : /نحاس/.test(c) ? '#b57a4c' : /ابيض/.test(c) ? '#f4f8f9' : '#9db4bc';
  var dark = '#1c5367', ink = '#456a74', line = '#1c5367';
  var n = x.name || '', f = x.fn || '';
  var k = (x.cat || '') + ' ' + n;
  var cat = /مفصل/.test(k) ? 'hinge' : /كونر|كونرات/.test(k) ? 'corner' : /كاوتش|جوان/.test(k) ? 'gasket'
    : /مالتي/.test(k) ? 'multi' : /مقابض|اكرة|أكرة/.test(k) ? 'handle' : /سكاك|كالون/.test(k) ? 'lock'
      : /عجل/.test(k) ? 'wheel' : /ترباس/.test(k) ? 'bolt' : /كرتن/.test(k) ? 'curtain' : 'other';
  var hasKey = /مفتاح/.test(n) || /مفتاح/.test(f);
  var auto = /اتوماتيك|أوتوماتيك/.test(n);
  var double = /مزدوج|دوبل/.test(n);
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif" direction="ltr">';
  s += '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="' + col + '"/><stop offset="1" stop-color="' + dark + '"/></linearGradient></defs>';
  var cx = W / 2, cy = H / 2 - 2, u = big ? 1.7 : 0.92;      // u = unit scale
  function R(xx, yy, w, h, fill, stroke, r) { return '<rect x="' + xx + '" y="' + yy + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + fill + '" stroke="' + (stroke || line) + '" stroke-width="1.4"/>'; }

  if (cat === 'hinge') {
    s += R(cx - 34 * u, cy - 26 * u, 16 * u, 52 * u, 'url(#g1)', line, 3);
    s += R(cx + 18 * u, cy - 26 * u, 16 * u, 52 * u, 'url(#g1)', line, 3);
    s += R(cx - 18 * u, cy - 22 * u, 36 * u, 44 * u, 'url(#g1)', line, 4);
    for (var i = 0; i < 3; i++) s += '<circle cx="' + (cx - 12 * u + i * 12 * u) + '" cy="' + (cy - 12 * u) + '" r="2.6" fill="' + dark + '"/>';
    s += '<line x1="' + (cx - 18 * u) + '" y1="' + (cy + 6 * u) + '" x2="' + (cx + 18 * u) + '" y2="' + (cy + 6 * u) + '" stroke="' + dark + '" stroke-width="1.2" opacity=".5"/>';
  } else if (cat === 'corner') {
    s += '<path d="M' + (cx - 40 * u) + ' ' + (cy - 26 * u) + ' h28 v14 h-14 v28 h-14 z" fill="url(#g1)" stroke="' + line + '" stroke-width="1.4"/>';
    s += '<path d="M' + (cx + 12 * u) + ' ' + (cy + 26 * u) + ' h-28 v-14 h14 v-28 h14 z" fill="url(#g1)" stroke="' + line + '" stroke-width="1.4" opacity=".92"/>';
    s += '<circle cx="' + (cx - 32 * u) + '" cy="' + (cy - 6 * u) + '" r="2.6" fill="#fff" stroke="' + line + '"/>';
    s += '<circle cx="' + (cx + 32 * u) + '" cy="' + (cy + 6 * u) + '" r="2.6" fill="#fff" stroke="' + line + '"/>';
  } else if (cat === 'gasket') {
    s += '<path d="M' + (cx - 54 * u) + ' ' + cy + ' q10 -22 ' + (22 * u) + ' 0 q10 22 ' + (22 * u) + ' 0 q10 -22 ' + (22 * u) + ' 0 q10 22 ' + (22 * u) + ' 0" fill="none" stroke="url(#g1)" stroke-width="' + (11 * u) + '" stroke-linecap="round"/>';
    s += '<path d="M' + (cx - 54 * u) + ' ' + cy + ' q10 -22 ' + (22 * u) + ' 0 q10 22 ' + (22 * u) + ' 0 q10 -22 ' + (22 * u) + ' 0 q10 22 ' + (22 * u) + ' 0" fill="none" stroke="' + line + '" stroke-width="1" opacity=".45"/>';
    s += '<circle cx="' + (cx - 32 * u) + '" cy="' + (cy - 10 * u) + '" r="' + (7 * u) + '" fill="none" stroke="' + line + '" stroke-width="1.2" stroke-dasharray="3 2"/>';
  } else if (cat === 'multi') {
    s += R(cx - 5 * u, cy - 34 * u, 10 * u, 68 * u, 'url(#g1)', line, 3);
    var ys = [-24, 0, 24];
    ys.forEach(function (yy) {
      s += '<path d="M' + (cx - 5 * u) + ' ' + (cy + yy * u) + ' h-16 v10 h16" fill="none" stroke="' + dark + '" stroke-width="3"/>';
      s += '<circle cx="' + (cx - 21 * u) + '" cy="' + (cy + yy * u + 5) + '" r="2.4" fill="' + dark + '"/>';
    });
    if (hasKey) s += '<circle cx="' + (cx + 14 * u) + '" cy="' + (cy + 26 * u) + '" r="5" fill="none" stroke="' + dark + '" stroke-width="1.6"/>';
  } else if (cat === 'handle') {
    s += '<circle cx="' + (cx - 24 * u) + '" cy="' + cy + '" r="' + (9 * u) + '" fill="url(#g1)" stroke="' + line + '" stroke-width="1.4"/>';
    s += R(cx - 18 * u, cy - 4 * u, 44 * u, 8 * u, 'url(#g1)', line, 4);
    s += '<circle cx="' + (cx - 24 * u) + '" cy="' + cy + '" r="3" fill="' + dark + '"/>';
    if (hasKey) s += '<circle cx="' + (cx - 24 * u) + '" cy="' + (cy + 15 * u) + '" r="3" fill="none" stroke="' + dark + '"/>';
  } else if (cat === 'lock') {
    s += R(cx - 30 * u, cy - 12 * u, 34 * u, 24 * u, 'url(#g1)', line, 4);
    s += '<path d="M' + (cx + 4 * u) + ' ' + (cy - 6 * u) + ' h16 v-8 h6 v8 h6 v12 h-28" fill="none" stroke="' + dark + '" stroke-width="3"/>';
    if (hasKey) s += '<circle cx="' + (cx - 18 * u) + '" cy="' + cy + '" r="4" fill="#fff" stroke="' + dark + '" stroke-width="1.3"/>';
    if (auto) s += '<path d="M' + (cx - 26 * u) + ' ' + (cy - 4 * u) + ' q4 -6 8 0 q4 6 8 0" fill="none" stroke="' + dark + '" stroke-width="1.4"/>';
    if (double) s += R(cx - 30 * u, cy + 16 * u, 30 * u, 12 * u, 'url(#g1)', line, 4);
  } else if (cat === 'wheel') {
    s += '<circle cx="' + (cx - 6 * u) + '" cy="' + cy + '" r="' + (18 * u) + '" fill="url(#g1)" stroke="' + line + '" stroke-width="1.4"/>';
    s += '<circle cx="' + (cx - 6 * u) + '" cy="' + cy + '" r="' + (7 * u) + '" fill="none" stroke="' + dark + '" stroke-width="1.6"/>';
    s += R(cx + 10 * u, cy - 10 * u, 22 * u, 20 * u, 'url(#g1)', line, 4);
    s += '<line x1="' + (cx - 24 * u) + '" y1="' + (cy + 18 * u) + '" x2="' + (cx + 26 * u) + '" y2="' + (cy + 18 * u) + '" stroke="' + ink + '" stroke-width="1.2" stroke-dasharray="4 3"/>';
  } else if (cat === 'bolt') {
    s += R(cx - 36 * u, cy - 5 * u, 56 * u, 10 * u, 'url(#g1)', line, 3);
    s += '<circle cx="' + (cx + 26 * u) + '" cy="' + cy + '" r="6" fill="url(#g1)" stroke="' + line + '" stroke-width="1.4"/>';
    s += '<path d="M' + (cx + 32 * u) + ' ' + (cy - 6 * u) + ' h14 v12 h-14" fill="none" stroke="' + dark + '" stroke-width="2.4"/>';
  } else if (cat === 'curtain') {
    s += R(cx - 42 * u, cy - 30 * u, 14 * u, 60 * u, 'url(#g1)', line, 3);
    s += '<path d="M' + (cx - 28 * u) + ' ' + (cy - 24 * u) + ' L' + (cx + 30 * u) + ' ' + (cy - 10 * u) + ' l0 20 L' + (cx - 28 * u) + ' ' + (cy + 24 * u) + ' z" fill="url(#g1)" stroke="' + line + '" stroke-width="1.4"/>';
    s += '<circle cx="' + (cx - 28 * u) + '" cy="' + (cy - 24 * u) + '" r="3" fill="' + dark + '"/><circle cx="' + (cx - 28 * u) + '" cy="' + (cy + 24 * u) + '" r="3" fill="' + dark + '"/>';
  } else {
    s += R(cx - 26 * u, cy - 20 * u, 52 * u, 40 * u, 'url(#g1)', line, 6);
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (10 * u) + '" fill="none" stroke="' + dark + '" stroke-width="1.6"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + dark + '"/>';
  }
  s += '</svg>';
  return s;
};
