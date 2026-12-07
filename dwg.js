/* Schematic section drawings for the Schueco systems.
   Built from our own data (depth, glass thickness, type). Schematic only - not copied from any catalogue. */
window.sectionSVG = function (x, big) {
  var W = 340, H = big ? 196 : 164, m = 12;
  var d = parseFloat(String(x.d || '70').replace(/[^\d.]/g, '')) || 70;
  var gs = (String(x.gl || '').match(/[\d.]+/g) || []).map(Number);
  var gl = gs.length ? Math.max.apply(null, gs) : 0;
  var cat = x.cat || '', code = x.code || '';
  var variant = /واجهات/.test(cat) ? 'facade'
    : /فولدنج/.test(cat) ? 'fold'
      : /جرار|سلاسب/.test(cat) ? 'slide'
        : /أبواب/.test(cat) ? 'door'
          : /UPVC/.test(x.name || '') ? 'upvc' : 'win';
  var hidden = /BS|PD/.test(code);
  var top = 26, bot = 104, sy = 40, sh = 50;
  var availW = 222;
  var total = Math.max(d, gl * 1.1, 40) * 1.06;
  var k = availW / total;
  var D = Math.max(26, Math.min(availW, d * k));
  var G = gl ? Math.max(3, Math.min(gl * k, D * 0.5)) : 3;
  var x0 = m + 12;
  var nx = Math.max(10, D * (hidden ? 0.18 : 0.3));      // rebate depth
  var sx = x0 + D - nx - (hidden ? 4 : 8);
  var sw = Math.max(8, nx + (hidden ? 0 : 4));
  var cF = '#d7e6ea', cS = '#f2f8fa', cG = '#7fc6da', cB = '#2b7f96', ink = '#456a74', cD = '#1c5367';
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif" direction="ltr">';
  s += '<defs>';
  s += '<marker id="a1" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6 0 L0 3 L6 6 z" fill="' + ink + '"/></marker>';
  s += '<marker id="a2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="' + ink + '"/></marker>';
  s += '</defs>';
  // wall
  s += '<rect x="' + m + '" y="' + (top - 6) + '" width="12" height="' + (bot - top + 12) + '" fill="#e6eff1" stroke="#c6d8dd"/>';
  for (var i = 0; i < 5; i++) s += '<line x1="' + m + '" y1="' + (top - 2 + i * ((bot - top + 6) / 4)) + '" x2="' + (m + 12) + '" y2="' + (top + i * ((bot - top + 6) / 4)) + '" stroke="#c6d8dd" stroke-width="1"/>';

  function rect(xx, yy, ww, hh, fill, stroke, dash) {
    return '<rect x="' + xx.toFixed(1) + '" y="' + yy.toFixed(1) + '" width="' + Math.max(1, ww).toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="1.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"' + (dash ? ' stroke-dasharray="3 2"' : '') + '/>';
  }

  if (variant === 'facade') {
    // mullion + glass both sides
    var mw = Math.max(8, D * 0.22), mx = x0 + D / 2 - mw / 2;
    s += rect(x0, top, D, bot - top, 'none', '#c6d8dd');
    s += rect(mx, top - 4, mw, bot - top + 8, cF, cD);
    s += rect(x0 + 6, top + 8, Math.max(3, Math.min(G, mx - x0 - 12)), bot - top - 16, cG, cB);
    s += rect(mx + mw + 6, top + 8, Math.max(3, Math.min(G, x0 + D - mx - mw - 12)), bot - top - 16, cG, cB);
  } else if (variant === 'slide') {
    var tr = 5;
    s += '<line x1="' + (x0 - 4) + '" y1="' + (bot + tr / 2) + '" x2="' + (x0 + D + 6) + '" y2="' + (bot + tr / 2) + '" stroke="' + cD + '" stroke-width="3"/>';
    s += rect(x0, top, D * 0.62, bot - top - 8, cF, cD);
    s += rect(x0 + D * 0.34, top + 10, D * 0.6, bot - top - 18, cS, cD);
    s += rect(x0 + D * 0.12, top + 8, Math.max(3, Math.min(G, D * 0.16)), bot - top - 20, cG, cB);
    s += rect(x0 + D * 0.48, top + 16, Math.max(3, Math.min(G, D * 0.16)), bot - top - 28, cG, cB);
  } else if (variant === 'fold') {
    s += '<path d="M' + x0 + ' ' + top + ' L' + (x0 + D * 0.34) + ' ' + (top + 12) + ' L' + (x0 + D * 0.34) + ' ' + (bot - 12) + ' L' + x0 + ' ' + bot + ' Z" fill="' + cF + '" stroke="' + cD + '" stroke-width="1.5"/>';
    s += '<path d="M' + (x0 + D * 0.5) + ' ' + (top + 12) + ' L' + (x0 + D * 0.84) + ' ' + top + ' L' + (x0 + D * 0.84) + ' ' + bot + ' L' + (x0 + D * 0.5) + ' ' + (bot - 12) + ' Z" fill="' + cS + '" stroke="' + cD + '" stroke-width="1.5"/>';
    s += rect(x0 + D * 0.16, top + 18, Math.max(3, Math.min(G, D * 0.14)), bot - top - 36, cG, cB);
    s += rect(x0 + D * 0.62, top + 18, Math.max(3, Math.min(G, D * 0.14)), bot - top - 36, cG, cB);
  } else {
    // frame: C-shaped in plan, opening to the right
    s += '<path d="M' + x0 + ' ' + top + ' H' + (x0 + D) + ' V' + (sy - 4) + ' H' + (x0 + D - nx) + ' V' + (sy + sh + 4) + ' H' + (x0 + D) + ' V' + bot + ' H' + x0 + ' Z" fill="' + cF + '" stroke="' + cD + '" stroke-width="1.6" stroke-linejoin="round"/>';
    // sash
    s += rect(sx, sy, sw, sh, cS, cD, hidden);
    // glass
    s += rect(sx + sw * 0.45, top + 4, Math.max(3, Math.min(G, sw * 0.5)), bot - top - 8, cG, cB);
    if (variant === 'door') {
      s += '<line x1="' + (x0 - 2) + '" y1="' + (bot + 3) + '" x2="' + (x0 + D + 4) + '" y2="' + (bot + 3) + '" stroke="' + cD + '" stroke-width="3"/>';
      s += '<rect x="' + (sx - 3) + '" y="' + (sy - 3) + '" width="3" height="' + (sh + 6) + '" fill="' + cB + '"/>';
    }
  }
  // depth dimension
  var dy = bot + 22;
  s += '<line x1="' + x0 + '" y1="' + dy + '" x2="' + (x0 + D) + '" y2="' + dy + '" stroke="' + ink + '" stroke-width="1.1" marker-start="url(#a1)" marker-end="url(#a2)"/>';
  s += '<line x1="' + x0 + '" y1="' + (bot + 2) + '" x2="' + x0 + '" y2="' + (dy + 4) + '" stroke="#b9cdd3" stroke-width="1"/>';
  s += '<line x1="' + (x0 + D) + '" y1="' + (bot + 2) + '" x2="' + (x0 + D) + '" y2="' + (dy + 4) + '" stroke="#b9cdd3" stroke-width="1"/>';
  s += '<text x="' + (x0 + D / 2) + '" y="' + (dy + 15) + '" font-size="11.5" fill="' + ink + '" text-anchor="middle" font-weight="600">العمق ' + x.d + ' مم</text>';
  // legend
  var ly = dy + 32;
  function leg(xx, fill, stroke, label) {
    return '<rect x="' + (xx + 4) + '" y="' + (ly - 8.5) + '" width="9" height="9" rx="1.5" fill="' + fill + '" stroke="' + stroke + '"/>' +
      '<text x="' + xx + '" y="' + ly + '" font-size="9.5" fill="' + ink + '" text-anchor="end">' + label + '</text>';
  }
  var glassTxt = gl ? ('زجاج لحد ' + (gs.length > 1 ? Math.max.apply(null, gs) : gs[0]) + ' مم') : 'زجاج';
  s += leg(W - 14, cF, cD, 'الحلق');
  s += leg(W - 96, cS, cD, variant === 'facade' ? 'الواجهة' : 'الساشة');
  s += leg(W - 186, cG, cB, glassTxt);
  // elevation inset
  var ex = 240, ey = 20, ew = 88, eh = 78;
  s += '<rect x="' + ex + '" y="' + ey + '" width="' + ew + '" height="' + eh + '" fill="#f6fbfc" stroke="#c6d8dd" rx="5"/>';
  if (variant === 'slide') {
    s += '<rect x="' + (ex + 10) + '" y="' + (ey + 20) + '" width="' + (ew / 2 - 6) + '" height="' + (eh - 40) + '" fill="none" stroke="' + cD + '" stroke-width="1.5"/>';
    s += '<rect x="' + (ex + ew / 2 - 4) + '" y="' + (ey + 26) + '" width="' + (ew / 2 - 6) + '" height="' + (eh - 40) + '" fill="none" stroke="' + cB + '" stroke-width="1.5"/>';
    s += '<line x1="' + (ex + 14) + '" y1="' + (ey + eh - 10) + '" x2="' + (ex + ew - 14) + '" y2="' + (ey + eh - 10) + '" stroke="' + ink + '" stroke-width="1.2" marker-start="url(#a1)" marker-end="url(#a2)"/>';
  } else if (variant === 'fold') {
    s += '<polyline points="' + (ex + 12) + ',' + (ey + eh - 16) + ' ' + (ex + 32) + ',' + (ey + 16) + ' ' + (ex + 52) + ',' + (ey + eh - 16) + ' ' + (ex + 72) + ',' + (ey + 16) + '" fill="none" stroke="' + cD + '" stroke-width="1.8"/>';
  } else if (variant === 'facade') {
    for (var c = 1; c < 4; c++) s += '<line x1="' + (ex + c * ew / 4) + '" y1="' + (ey + 6) + '" x2="' + (ex + c * ew / 4) + '" y2="' + (ey + eh - 6) + '" stroke="#c6d8dd" stroke-width="1"/>';
    s += '<line x1="' + (ex + 6) + '" y1="' + (ey + eh / 2) + '" x2="' + (ex + ew - 6) + '" y2="' + (ey + eh / 2) + '" stroke="#c6d8dd" stroke-width="1"/>';
  } else {
    var hx = ex + 12, hy = ey + eh - 14, rw = ew - 26, rh = eh - 26;
    s += '<line x1="' + hx + '" y1="' + hy + '" x2="' + (hx + rw) + '" y2="' + hy + '" stroke="' + cD + '" stroke-width="1.6"/>';
    s += '<line x1="' + hx + '" y1="' + hy + '" x2="' + hx + '" y2="' + (hy - rh) + '" stroke="' + cD + '" stroke-width="1.6"/>';
    s += '<path d="M' + (hx + rw) + ' ' + hy + ' A' + rw + ' ' + rh + ' 0 0 0 ' + hx + ' ' + (hy - rh) + '" fill="none" stroke="' + cB + '" stroke-width="1.2" stroke-dasharray="4 3"/>';
    s += '<circle cx="' + hx + '" cy="' + hy + '" r="2" fill="' + cD + '"/>';
  }
  s += '<text x="' + (ex + ew / 2) + '" y="' + (ey + eh + 12) + '" font-size="9.5" fill="' + ink + '" text-anchor="middle">اتجاه الفتح</text>';
  s += '</svg>';
  return s;
};
