// Todo el dibujo del juego: cada sprite se pinta con rectángulos y recibe un contorno oscuro.
const OUT = '#2e1a10', cache = {};
const R = (g, c, ...l) => { g.fillStyle = c; for (let i = 0; i < l.length; i += 4) g.fillRect(l[i], l[i + 1], l[i + 2], l[i + 3]); };

function sprite(key, w, h, draw) {
  if (cache[key]) return cache[key];
  const c = document.createElement('canvas'); c.width = w + 2; c.height = h + 2;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.translate(1, 1); draw(g); g.setTransform(1, 0, 0, 1, 0, 0);
  const d = g.getImageData(0, 0, w + 2, h + 2).data, a = (x, y) => x >= 0 && y >= 0 && x < w + 2 && y < h + 2 && d[(y * (w + 2) + x) * 4 + 3] > 0;
  g.fillStyle = OUT;
  for (let y = 0; y < h + 2; y++) for (let x = 0; x < w + 2; x++) if (!a(x, y) && (a(x - 1, y) || a(x + 1, y) || a(x, y - 1) || a(x, y + 1))) g.fillRect(x, y, 1, 1);
  return cache[key] = c;
}

/* ---------- granjero ---------- */
const SKIN = ['#f8d3ae', '#eab589', '#c98a5b', '#8f5a38', '#5f3a25'];
const HAIR = ['#3b2417', '#7a4a24', '#d9a441', '#b5432a', '#1f1d24', '#cfcfd6'];
const SHIRT = ['#d2402b', '#e8a92e', '#3f7d2c', '#3a78b8', '#8a4fa3', '#f1efe6'];
const PANTS = ['#35558f', '#5b4636', '#2f3a44', '#7a3b52'];
const HAIRS = ['Corto', 'Largo', 'Rizado', 'Calvo'];

function farmer(o, step = 0) {
  return sprite('f' + JSON.stringify([o.skin, o.hair, o.style, o.shirt, o.pants, o.hat, o.top, step]), 18, 28, g => {
    g.translate(1, 4);
    const sk = SKIN[o.skin], ha = HAIR[o.hair], sh = SHIRT[o.shirt], pa = PANTS[o.pants], st = HAIRS[o.style];
    if (st === 'Largo') R(g, ha, 3, 4, 10, 11);
    // piernas y botas
    const l = step === 1 ? 1 : 0, r = step === 2 ? 1 : 0;
    R(g, pa, 5, 18, 3, 3 - l, 8, 18, 3, 3 - r); R(g, '#4a2c1a', 4, 21 - l, 4, 2, 8, 21 - r, 4, 2);
    // torso
    let body = sh, arm = sh;
    if (o.top === 'impermeable') body = arm = '#f2c12e';
    if (o.top === 'traje') body = arm = '#2b2f45';
    R(g, body, 4, 12, 8, 6); R(g, arm, 2, 12, 2, 4, 12, 12, 2, 4); R(g, sk, 2, 16, 2, 2, 12, 16, 2, 2);
    if (o.top === 'peto') { R(g, pa, 5, 14, 6, 4, 5, 12, 1, 2, 10, 12, 1, 2); R(g, '#ffc93c', 5, 14, 1, 1, 10, 14, 1, 1); }
    if (o.top === 'cuadros') { R(g, '#00000040', 4, 13, 8, 1, 4, 16, 8, 1, 6, 12, 1, 6, 9, 12, 1, 6, 2, 13, 2, 1, 12, 13, 2, 1); R(g, '#5b3a20', 4, 17, 8, 1); }
    if (o.top === 'impermeable') { R(g, '#c78f14', 8, 12, 1, 6); R(g, '#f2c12e', 4, 18, 8, 1); }
    if (o.top === 'traje') { R(g, '#fff', 7, 12, 2, 4); R(g, '#d2402b', 7, 13, 1, 3); }
    // cabeza
    R(g, sk, 4, 4, 8, 8, 3, 7, 1, 2, 12, 7, 1, 2); R(g, '#00000022', 4, 11, 8, 1);
    R(g, OUT, 6, 7, 1, 2, 9, 7, 1, 2); R(g, '#e8786455', 4, 9, 2, 1, 10, 9, 2, 1); R(g, '#a4452f', 7, 10, 2, 1);
    if (st === 'Corto') R(g, ha, 4, 2, 8, 3, 3, 3, 1, 4, 12, 3, 1, 4, 4, 5, 2, 1);
    if (st === 'Largo') R(g, ha, 4, 2, 8, 3, 3, 3, 1, 11, 12, 3, 1, 11, 9, 5, 3, 1);
    if (st === 'Rizado') R(g, ha, 3, 2, 10, 3, 4, 0, 3, 2, 9, 0, 3, 2, 6, 1, 4, 1, 2, 3, 2, 5, 12, 3, 2, 5);
    // sombreros
    const h = o.hat;
    if (h === 'paja') { R(g, '#f0c75a', 1, 3, 14, 2, 4, -1, 8, 4); R(g, '#d2402b', 4, 2, 8, 1); R(g, '#fbe08c', 5, -1, 3, 1); }
    if (h === 'gorra') { R(g, '#3a78b8', 4, 0, 8, 4, 3, 2, 1, 2, 12, 2, 1, 2); R(g, '#2a5a8c', 3, 4, 7, 1); R(g, '#fff', 7, 1, 2, 2); }
    if (h === 'vaquero') { R(g, '#8a5429', 0, 3, 16, 2, 0, 2, 2, 1, 14, 2, 2, 1, 4, -2, 3, 5, 9, -2, 3, 5, 6, -1, 4, 4); R(g, '#ffc93c', 4, 2, 8, 1); }
    if (h === 'lana') { R(g, '#8a4fa3', 4, 0, 8, 3, 3, 2, 10, 1); R(g, '#f1efe6', 3, 3, 10, 2, 7, -3, 3, 3); }
    if (h === 'chistera') { R(g, '#23202b', 2, 3, 12, 1, 4, -4, 8, 7); R(g, '#d2402b', 4, 1, 8, 2); }
    if (h === 'corona') { R(g, '#ffc93c', 4, 1, 8, 3, 4, -1, 1, 2, 7, -2, 2, 3, 11, -1, 1, 2); R(g, '#d2402b', 7, 2, 2, 1); R(g, '#3a78b8', 5, 2, 1, 1, 10, 2, 1, 1); }
    if (h === 'feria') { R(g, '#fff', 1, 3, 14, 2, 4, -2, 8, 5); R(g, '#d2402b', 5, -2, 1, 4, 8, -2, 1, 4, 11, -2, 1, 4); R(g, '#ffc93c', 4, 2, 8, 1); }
  });
}

/* ---------- vaca (mira a la izquierda) ---------- */
function cow(o, step = 0) {
  return sprite('c' + JSON.stringify([o.body, o.head, o.neck, o.coat, step]), 34, 28, g => {
    g.translate(1, 5);
    const [w, s] = [['#fbf6ea', '#5b3a28'], ['#fbf6ea', '#26232b'], ['#c98246', '#f2dcb5'], ['#f3c9cf', '#b9647a']][o.coat];
    R(g, w, 29, 7, 1, 8); R(g, s, 29, 14, 2, 2);
    const a = step === 1 ? 1 : 0, b = step === 2 ? 1 : 0;
    R(g, w, 10, 16, 3, 5 - a, 15, 16, 3, 5 - b, 21, 16, 3, 5 - a, 26, 16, 3, 5 - b);
    R(g, '#4a372d', 10, 20 - a, 3, 1, 15, 20 - b, 3, 1, 21, 20 - a, 3, 1, 26, 20 - b, 3, 1);
    R(g, w, 9, 6, 20, 11); R(g, s, 13, 6, 5, 4, 14, 10, 3, 2, 22, 9, 6, 5, 24, 7, 3, 2); R(g, '#f0a3a8', 19, 16, 4, 2); R(g, '#00000018', 9, 15, 20, 2);
    // ropa del cuerpo
    const dress = (c, d) => { R(g, c, 12, 5, 17, 11, 10, 15, 21, 3); R(g, d, 10, 17, 21, 1, 12, 6, 1, 9); };
    if (o.body === 'rosa') { dress('#f27fa5', '#fff'); R(g, '#d2527d', 14, 13, 15, 1); }
    if (o.body === 'lunares') { dress('#d2402b', '#fff'); for (let i = 0; i < 9; i++) R(g, '#fff', 14 + (i % 5) * 3, 7 + (i / 5 | 0) * 5 + (i % 2) * 2, 1, 1); }
    if (o.body === 'jersey') for (let i = 0; i < 5; i++) R(g, i % 2 ? '#f1efe6' : '#3a78b8', 11 + i * 3, 5, 3, 12);
    if (o.body === 'capa') { R(g, '#8a4fa3', 11, 4, 19, 8, 24, 11, 8, 5); R(g, '#ffc93c', 11, 4, 2, 8, 13, 11, 17, 1); }
    // cabeza
    R(g, w, 2, 3, 9, 9); R(g, s, 7, 3, 4, 4, 11, 4, 2, 2); R(g, '#f5b5b0', 1, 9, 8, 5); R(g, '#a85c5c', 2, 11, 1, 1, 6, 11, 1, 1); R(g, '#e8d9b0', 3, 1, 1, 2, 9, 1, 1, 2);
    R(g, OUT, 3, 6, 1, 2, 7, 6, 1, 2); R(g, '#a85c5c', 4, 13, 3, 1);
    if (o.neck === 'campana') { R(g, '#d2402b', 9, 13, 3, 1); R(g, '#ffc93c', 9, 14, 3, 3); R(g, '#a86a10', 10, 17, 1, 1); }
    if (o.neck === 'pajarita') { R(g, '#d2402b', 7, 14, 2, 3, 11, 14, 2, 3, 9, 15, 2, 1); }
    if (o.neck === 'escarapela') { R(g, '#ffc93c', 12, 7, 5, 5); R(g, '#fff', 13, 8, 3, 3); R(g, '#3a78b8', 12, 12, 2, 4, 15, 12, 2, 4); }
    if (o.head === 'lazo') R(g, '#f27fa5', 3, 0, 3, 3, 8, 0, 3, 3, 6, 1, 2, 1);
    if (o.head === 'flores') { R(g, '#3f7d2c', 2, 2, 9, 1); R(g, '#ffc93c', 2, 0, 2, 2, 8, 0, 2, 2); R(g, '#f27fa5', 5, 0, 2, 2); }
    if (o.head === 'gafas') R(g, '#23202b', 2, 6, 3, 2, 6, 6, 3, 2, 5, 6, 1, 1, 9, 6, 2, 1);
    if (o.head === 'vaquero') { R(g, '#8a5429', 0, 1, 13, 1, 3, -3, 7, 4); R(g, '#ffc93c', 3, 0, 7, 1); }
  });
}

/* ---------- cultivos, fase 0 a 3 ---------- */
function crop(id, n = 3) {
  return sprite('k' + id + n, 14, 16, g => {
    const G = '#3f9a3a', D = '#2c6f2b';
    if (n === 0) return R(g, '#e9c98a', 4, 13, 2, 1, 9, 12, 2, 1);
    if (n === 1) return R(g, G, 6, 11, 2, 4, 4, 10, 2, 2, 8, 10, 2, 2);
    const k = n === 3;
    if (id === 'trigo') for (const [x, y] of [[2, 3], [6, 1], [10, 3]]) { R(g, k ? '#c9962f' : G, x, y + 5, 1, 11 - y); R(g, k ? '#f5cf55' : '#7cc04c', x - 1, y, 3, 6); k && R(g, '#fff0a0', x, y, 1, 4); }
    if (id === 'maiz') { if (!k) return R(g, D, 6, 4, 2, 12, 2, 6, 4, 2, 8, 8, 4, 2); R(g, '#ffd23e', 4, 1, 6, 11, 5, 0, 4, 1); R(g, '#fff0a0', 5, 2, 1, 1, 7, 2, 1, 1, 5, 4, 1, 1, 7, 4, 1, 1, 5, 6, 1, 1, 7, 6, 1, 1); R(g, '#d99a1c', 9, 2, 1, 9, 6, 3, 1, 1, 6, 5, 1, 1, 6, 7, 1, 1); R(g, G, 1, 5, 2, 6, 2, 8, 3, 6, 11, 5, 2, 6, 9, 8, 3, 6, 4, 11, 6, 4); R(g, D, 6, 11, 1, 5, 7, 14, 1, 2, 2, 12, 1, 2, 11, 12, 1, 2); }
    if (id === 'tomate') { R(g, G, 2, 4, 10, 9, 4, 2, 6, 2); R(g, D, 6, 13, 2, 3, 4, 7, 2, 1, 9, 5, 2, 1); k && (R(g, '#e23b2a', 2, 8, 4, 4, 8, 6, 4, 4, 6, 11, 3, 3), R(g, '#ff9a86', 3, 8, 1, 1, 9, 6, 1, 1, 7, 11, 1, 1)); }
    if (id === 'calabaza') { if (!k) return R(g, G, 1, 9, 12, 5, 3, 7, 5, 2); R(g, D, 6, 3, 2, 3); R(g, G, 8, 4, 4, 2); R(g, '#f08a24', 1, 6, 12, 9, 2, 5, 10, 1); R(g, '#c96212', 4, 6, 1, 9, 9, 6, 1, 9, 2, 14, 10, 1); R(g, '#ffb75e', 2, 7, 1, 4); }
    if (id === 'fresa') { R(g, G, 1, 6, 12, 5, 3, 4, 8, 2); R(g, D, 4, 7, 2, 1, 9, 8, 2, 1); if (k) { R(g, '#e5304c', 1, 10, 4, 4, 2, 14, 2, 1, 8, 9, 4, 4, 9, 13, 2, 1); R(g, '#ffe08a', 2, 11, 1, 1, 4, 12, 1, 1, 9, 10, 1, 1, 11, 11, 1, 1); } }
    if (id === 'girasol') { R(g, D, 6, 8, 2, 8); R(g, G, 2, 11, 4, 2, 8, 12, 4, 2); k ? (R(g, '#ffc93c', 3, 1, 8, 8, 5, 0, 4, 10, 2, 3, 10, 4), R(g, '#6b3f24', 5, 3, 4, 4)) : R(g, '#7cc04c', 4, 4, 6, 5); }
    if (id === 'sandia') { if (!k) return R(g, G, 0, 10, 13, 4, 4, 8, 5, 2); R(g, '#2f8f3a', 1, 6, 12, 9, 2, 5, 10, 11); R(g, '#1c5c28', 3, 6, 1, 9, 6, 5, 1, 11, 9, 6, 1, 9); R(g, '#8bd07a', 2, 7, 1, 3); R(g, D, 7, 3, 1, 2); }
  });
}

/* ---------- edificios y animales ---------- */
const house = () => sprite('house', 46, 46, g => {
  R(g, '#a8a29a', 32, 0, 6, 12); R(g, '#f0dcb0', 4, 22, 38, 23); R(g, '#d8bd85', 4, 28, 38, 1, 4, 34, 38, 1, 4, 40, 38, 1);
  for (let i = 0; i < 9; i++) { R(g, i % 2 ? '#c2503a' : '#d8634a', 9 - i, 5 + i * 2, 28 + i * 2, 2); }
  R(g, '#8c3325', 0, 23, 46, 2); R(g, '#7a4a28', 9, 30, 10, 15); R(g, '#9c6539', 10, 31, 8, 14); R(g, '#ffc93c', 16, 38, 1, 2);
  R(g, '#fff6d8', 25, 29, 13, 10); R(g, '#8fd3ea', 26, 30, 5, 8, 32, 30, 5, 8); R(g, '#d6f1fa', 26, 30, 2, 3, 32, 30, 2, 3); R(g, '#3f7d2c', 25, 39, 13, 2); R(g, '#f27fa5', 26, 39, 2, 1, 31, 39, 2, 1, 35, 39, 2, 1);
});
const barn = () => sprite('barn', 48, 50, g => {
  R(g, '#b8382a', 3, 20, 42, 29); R(g, '#98291f', 9, 20, 1, 29, 38, 20, 1, 29);
  const w = [16, 22, 28, 34, 38, 42, 45, 48]; w.forEach((n, i) => { R(g, '#b8382a', 24 - n / 2 + 3, 4 + i * 2, n - 6, 6); R(g, '#6d4a3a', 24 - n / 2, 2 + i * 2, n, 3); R(g, '#8a6250', 24 - n / 2, 2 + i * 2, n, 1); });
  R(g, '#fff', 18, 13, 12, 9); R(g, '#3a2114', 19, 14, 10, 7); R(g, '#f0c75a', 20, 18, 8, 3);
  R(g, '#fff', 13, 28, 22, 21); R(g, '#8c2a20', 14, 29, 9, 20, 25, 29, 9, 20);
  for (let i = 0; i < 9; i++) R(g, '#fff', 14 + i, 29 + i * 2, 1, 3, 33 - i, 29 + i * 2, 1, 3);
});
const tree = (f) => sprite('tree' + f, 26, 32, g => {
  R(g, '#7a4a28', 11, 20, 5, 11); R(g, '#5b3419', 14, 20, 2, 11);
  R(g, '#2f7a34', 2, 8, 22, 13, 5, 3, 16, 20, 8, 1, 10, 3); R(g, '#4a9e3e', 4, 7, 12, 8, 7, 3, 9, 6); R(g, '#6cc04f', 7, 5, 5, 3, 5, 10, 3, 2);
  if (f) R(g, '#e23b2a', 5, 13, 3, 3, 15, 8, 3, 3, 18, 15, 3, 3, 10, 17, 3, 3);
});
const mill = f => sprite('mill' + f, 46, 58, g => {
  for (let i = 0; i < 34; i++) R(g, '#f4ead2', 16 - i / 7 | 0, 23 + i, 14 + 2 * (i / 7 | 0), 1);
  R(g, '#d8c7a0', 27, 24, 3, 33); R(g, '#3a78b8', 15, 17, 16, 6, 18, 14, 10, 3); R(g, '#7a4a28', 19, 45, 8, 12); R(g, '#8fd3ea', 20, 32, 6, 6);
  const a = f * Math.PI / 8;
  for (let q = 0; q < 4; q++) for (let i = 3; i < 21; i++) { const A = a + q * Math.PI / 2, x = 23 + Math.cos(A) * i, y = 21 + Math.sin(A) * i; R(g, '#7a4a28', Math.round(x), Math.round(y), 1, 1); if (i > 6) for (let j = 1; j < 5; j++) R(g, j % 2 ? '#fff' : '#e6dcc4', Math.round(x - Math.sin(A) * j), Math.round(y + Math.cos(A) * j), 1, 1); }
  R(g, '#d2402b', 22, 20, 3, 3);
});
const hen = (f, o = {}) => sprite('hen' + f + (o.head || ''), 11, 14, g => {
  g.translate(0, 3);
  R(g, '#fff', 2, 4, 7, 5, 8, 2, 2, 3); f ? R(g, '#fff', 0, 5, 4, 3) : R(g, '#fff', 1, 1, 3, 5); R(g, '#e3ddd0', 4, 6, 4, 2); const y = f ? 7 : 2, t = f ? 4 : 0; if (!f) R(g, '#d2402b', 2, 0, 2, 1); R(g, OUT, f ? 1 : 2, y - (f ? 1 : 0), 1, 1); R(g, '#f08a24', 0, y + 1, 1, 1, 4, 9, 1, 2, 7, 9, 1, 2);
  if (o.head === 'chistera') { R(g, '#23202b', 0, t, 5, 1, 1, t - 3, 3, 3); R(g, '#d2402b', 1, t - 1, 3, 1); }
  if (o.head === 'fiesta') { R(g, '#f27fa5', 1, t - 1, 3, 2, 2, t - 3, 1, 2); R(g, '#ffc93c', 2, t - 1, 1, 1); }
});
const sheep = (o = {}) => sprite('sheep' + JSON.stringify([o.coat, o.head, o.body]), 21, 20, g => {
  g.translate(1, 4); const w = ['#f6f1e4', '#c9b79a', '#5a5058'][o.coat || 0];
  R(g, '#3a322f', 6, 11, 2, 5, 14, 11, 2, 5); R(g, w, 4, 2, 14, 10, 6, 1, 10, 12); R(g, '#00000022', 7, 9, 10, 2);
  if (o.body === 'jersey') for (let i = 0; i < 6; i++) R(g, i % 2 ? '#fff' : '#3f7d2c', 7 + i * 2, 1, 2, 11);
  if (o.body === 'chubasquero') { R(g, '#f2c12e', 7, 1, 11, 11); R(g, '#c78f14', 7, 11, 11, 1, 12, 2, 1, 9); }
  R(g, '#3a322f', 0, 4, 6, 6); R(g, '#fff', 2, 6, 1, 1); R(g, w, 1, 2, 5, 2);
  if (o.head === 'lazo') R(g, '#f27fa5', 0, 0, 2, 3, 4, 0, 2, 3, 2, 1, 2, 1);
  if (o.head === 'gafas') { R(g, '#ffc93c', 0, 5, 6, 3); R(g, '#23202b', 1, 6, 1, 1, 4, 6, 1, 1); }
});
function goat(o, step = 0) {
  return sprite('goat' + JSON.stringify([o.coat, o.head, o.body, step]), 26, 27, g => {
    g.translate(0, 5); const [w, d] = [['#f4efe2', '#cfc5b0'], ['#b98a5c', '#7d5633'], ['#5b5560', '#38333d']][o.coat];
    const a = step === 1 ? 1 : 0, b = step === 2 ? 1 : 0;
    R(g, d, 9, 14, 2, 7 - a, 13, 14, 2, 7 - b, 18, 14, 2, 7 - a, 22, 14, 2, 7 - b); R(g, w, 8, 8, 16, 8, 23, 5, 2, 4); R(g, d, 12, 8, 6, 3, 8, 15, 16, 1);
    if (o.body === 'chaleco') { R(g, '#3a78b8', 11, 7, 10, 9); R(g, '#ffc93c', 11, 11, 10, 1, 11, 7, 1, 9); }
    if (o.body === 'capa') { R(g, '#d2402b', 10, 7, 14, 6, 19, 12, 7, 4); R(g, '#96261a', 10, 12, 9, 1); }
    R(g, w, 7, 5, 4, 7, 2, 3, 7, 6, 1, 6, 4, 3); R(g, d, 8, 4, 4, 2, 2, 9, 2, 4); R(g, OUT, 4, 4, 1, 2, 1, 7, 1, 1); R(g, '#8a7a5c', 5, 0, 2, 3, 7, -1, 2, 2, 9, 0, 1, 2);
    if (o.head === 'lana') { R(g, '#d2402b', 3, 0, 6, 2, 5, -3, 2, 2); R(g, '#fff', 2, 2, 8, 1); }
    if (o.head === 'corona') R(g, '#ffc93c', 3, 1, 6, 2, 3, -1, 1, 2, 5, -2, 2, 3, 8, -1, 1, 2);
    if (o.body === 'bufanda') { R(g, '#8a4fa3', 6, 9, 5, 3, 6, 12, 2, 4); R(g, '#fff', 8, 9, 1, 3, 6, 14, 2, 1); }
  });
}
function horse(o, step = 0) {
  return sprite('horse' + JSON.stringify([o.coat, o.head, o.body, step]), 38, 38, g => {
    g.translate(0, 5); const [w, m, d] = [['#a5642f', '#3a2114', '#82491f'], ['#f1ece0', '#a8a29a', '#d3cbb9'], ['#3b3440', '#17141c', '#29242e'], ['#dba95c', '#fff3d4', '#b98740']][o.coat];
    const a = step === 1 ? 2 : 0, b = step === 2 ? 2 : 0;
    R(g, m, 34, 13, 3, 12, 33, 11, 2, 4); R(g, w, 13, 20, 3, 11 - a, 28, 20, 3, 11 - b); R(g, d, 17, 20, 3, 11 - b, 32, 19, 2, 11 - a);
    R(g, OUT, 13, 30 - a, 3, 2, 28, 30 - b, 3, 2, 17, 30 - b, 3, 2, 32, 30 - a, 2, 2);
    R(g, w, 12, 12, 22, 10, 14, 11, 18, 1, 10, 4, 7, 13, 12, 3, 5, 3); R(g, d, 14, 21, 19, 1);
    R(g, w, 4, 3, 11, 6, 2, 6, 6, 5, 9, 0, 2, 3); R(g, d, 2, 10, 5, 1); R(g, OUT, 8, 5, 1, 2, 3, 8, 1, 1); R(g, m, 12, 0, 3, 4, 15, 2, 3, 12, 7, 2, 4, 2); o.coat === 0 && R(g, '#fff', 4, 4, 2, 3);
    if (o.body === 'montura') { R(g, '#d2402b', 19, 11, 9, 8); R(g, '#6b3f24', 20, 9, 7, 4, 19, 8, 2, 2, 26, 8, 2, 2); R(g, '#ffc93c', 19, 18, 9, 1, 23, 19, 1, 3); }
    if (o.body === 'manta') { R(g, '#3a78b8', 18, 10, 15, 11); R(g, '#8fd3ea', 21, 10, 1, 11, 26, 10, 1, 11, 18, 13, 15, 1, 18, 17, 15, 1); R(g, '#ffc93c', 18, 20, 15, 1); }
    if (o.body === 'gala') { R(g, '#8a4fa3', 11, 11, 22, 13, 8, 12, 4, 5); R(g, '#ffc93c', 11, 23, 22, 1); for (let i = 0; i < 5; i++) R(g, '#fff', 14 + i * 4, 15, 1, 3, 13 + i * 4, 16, 3, 1); }
    if (o.head === 'vaquero') { R(g, '#8a5429', 3, 1, 13, 1, 6, -3, 7, 4); R(g, '#ffc93c', 6, 0, 7, 1); }
    if (o.head === 'flores') { R(g, '#3f7d2c', 5, 2, 9, 1); R(g, '#ffc93c', 5, 0, 2, 2, 12, 0, 2, 2); R(g, '#f27fa5', 8, 0, 3, 2); }
    if (o.head === 'pluma') { R(g, '#d2402b', 8, -4, 2, 5, 10, -5, 2, 4); R(g, '#ffc93c', 7, 1, 5, 1); }
  });
}
const DRAW = { farmer, cow, horse, goat, sheep: o => sheep(o), hens: o => hen(0, o) };
const stable = () => sprite('stable', 74, 42, g => {
  R(g, '#9c6539', 3, 14, 68, 27); for (let i = 0; i < 9; i++) R(g, '#7a4a28', 3 + i * 8, 14, 1, 27);
  for (let i = 0; i < 6; i++) R(g, i % 2 ? '#3a78b8' : '#4b8ccb', 6 - i, 2 + i * 2, 62 + i * 2, 2); R(g, '#2a5a8c', 0, 14, 74, 2);
  for (const x of [8, 30, 52]) { R(g, '#f1e2bd', x - 1, 19, 16, 22); R(g, '#2e1a10', x, 20, 14, 10); R(g, '#f0c75a', x + 2, 27, 10, 3); R(g, '#b98250', x, 30, 14, 11); R(g, '#7a4a28', x, 35, 14, 1); }
});
const hay = () => sprite('hay', 20, 15, g => { R(g, '#f0c75a', 0, 8, 10, 7, 10, 8, 10, 7, 5, 1, 10, 7); R(g, '#c9962f', 9, 8, 1, 7, 0, 11, 20, 1, 5, 4, 10, 1); });
const rocks = () => sprite('rocks', 26, 15, g => { R(g, '#a8a29a', 2, 6, 22, 9, 7, 1, 11, 6); R(g, '#c9c4bb', 7, 1, 9, 3, 3, 6, 6, 2); R(g, '#857f78', 2, 12, 22, 3, 15, 5, 3, 4); });
const tractor = () => sprite('tractor', 32, 24, g => { R(g, '#3f7d2c', 2, 10, 16, 7, 16, 14, 12, 4); R(g, '#5fae3f', 2, 10, 16, 2); R(g, '#2b5c1e', 17, 1, 12, 2); R(g, '#8fd3ea', 18, 3, 9, 8); R(g, '#3f7d2c', 17, 3, 1, 9, 27, 3, 2, 11); R(g, '#555', 6, 4, 2, 6); R(g, '#23202b', 17, 11, 13, 13, 2, 15, 8, 9); R(g, '#ffc93c', 21, 15, 5, 5, 4, 18, 4, 3); });
const lamp = () => sprite('lamp', 9, 26, g => { R(g, '#3a322f', 4, 8, 1, 17, 2, 24, 5, 2, 1, 0, 7, 2); R(g, '#ffe08a', 2, 2, 5, 6); });
const trophy = () => sprite('trophy', 14, 20, g => { R(g, '#a8a29a', 2, 14, 10, 6); R(g, '#c9c4bb', 2, 14, 10, 1); R(g, '#ffc93c', 4, 1, 6, 7, 6, 8, 2, 4, 4, 12, 6, 2, 2, 2, 1, 4, 11, 2, 1, 4); R(g, '#fff0a0', 5, 2, 1, 4); });
const cart = () => sprite('cart', 34, 28, g => { for (let i = 0; i < 6; i++) R(g, i % 2 ? '#fff' : '#3a78b8', 2 + i * 5, 0, 5, 8); R(g, '#7a4a28', 4, 8, 1, 10, 29, 8, 1, 10); R(g, '#9c6539', 2, 16, 30, 6); R(g, '#e23b2a', 6, 13, 4, 3); R(g, '#f08a24', 12, 12, 5, 4); R(g, '#ffd23e', 20, 12, 3, 4); R(g, '#4a2c1a', 5, 20, 8, 8, 21, 20, 8, 8); R(g, '#c9a45f', 8, 23, 2, 2, 24, 23, 2, 2); });
const saucer = () => sprite('ufo', 30, 14, g => { R(g, '#8fd3ea', 10, 0, 10, 6); R(g, '#b9b4c4', 4, 5, 22, 5, 0, 7, 30, 3); R(g, '#ffc93c', 4, 8, 2, 1, 11, 8, 2, 1, 18, 8, 2, 1, 25, 8, 2, 1); });
const bag = () => sprite('bag', 14, 16, g => { R(g, '#7a4a28', 4, 0, 1, 4, 9, 0, 1, 4, 5, 0, 4, 1); R(g, '#d2402b', 1, 4, 12, 12); R(g, '#96261a', 1, 13, 12, 3); R(g, '#ffc93c', 5, 7, 4, 4); });
const fair = () => sprite('fair', 16, 16, g => { for (let i = 0; i < 4; i++) R(g, i % 2 ? '#fff' : '#d2402b', i * 4, 3, 4, 5); R(g, '#ffc93c', 7, 0, 5, 3); R(g, '#7a4a28', 1, 8, 1, 8, 14, 8, 1, 8); R(g, '#9c6539', 1, 11, 14, 3); });
const pond = () => sprite('pond', 40, 22, g => { R(g, '#4aa7d6', 4, 1, 32, 20, 1, 5, 38, 12); R(g, '#7cc9ea', 6, 4, 10, 1, 22, 9, 9, 1, 9, 15, 8, 1); R(g, '#f27fa5', 28, 14, 3, 2); R(g, '#3f9a3a', 26, 16, 7, 2); });
const flowers = () => sprite('flowers', 24, 9, g => { [0, 5, 10, 15, 20].forEach((x, i) => { R(g, '#3f9a3a', x + 1, 4, 1, 5); R(g, ['#f27fa5', '#ffc93c', '#fff', '#8a4fa3', '#e23b2a'][i], x, 1 + i % 2, 3, 3); }); });

/* ---------- iconos para la interfaz ---------- */
function icon(c, src) { // centra el sprite en un lienzo cuadrado sin deformarlo
  const n = Math.max(src.width, src.height); c.width = c.height = n;
  c.getContext('2d').drawImage(src, (n - src.width) >> 1, (n - src.height) >> 1);
}

/* ---------- escena ---------- */
const W = 180;
function layout(H) {
  const rows = 3, th = 17, ft = H - 66 - rows * th - (H > 350 ? 14 : 4);
  return { H, rows, th, ft, hor: 58, base: 112, pt: 122, pb: ft - 12 };
}
const hash = n => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };

function land(L, night, k = 0) { // cielo, colinas y hierba
  const c = document.createElement('canvas'); c.width = W; c.height = L.H; const g = c.getContext('2d');
  const sky = night ? ['#131a3a', '#1d2750', '#2b3766', '#43497a'] : ['#6fc3ec', '#8bd2f1', '#aee1f4', '#d8f1f2'];
  sky.forEach((s, i) => R(g, s, 0, i * 15, W, 16));
  if (night) { for (let i = 0; i < 30; i++) R(g, '#fff6d8', hash(i) * W | 0, hash(i + 50) * 44 | 0, 1, 1); R(g, '#fff6d8', 82, 10, 10, 10, 80, 12, 14, 6); }
  else R(g, '#ffe27a', 82, 9, 14, 14, 80, 11, 18, 10);
  for (let x = 0; x < W; x += 2) { R(g, '#7fb98a', x, 44 + Math.sin(x / 19 + k) * 5 | 0, 2, 30); R(g, '#58a05a', x, 52 + Math.sin(x / 13 + 2 + k) * 4 | 0, 2, 20); }
  R(g, '#62b341', 0, L.hor + 3, W, L.H);
  for (let i = 0; i < 260; i++) { const x = hash(i) * W | 0, y = L.hor + 6 + hash(i + 300) * (L.H - L.hor) | 0; R(g, i % 3 ? '#54a236' : '#7cc957', x, y, i % 2 ? 2 : 1, 1); if (i % 23 === 0) R(g, i % 2 ? '#fff' : '#ffd95c', x, y - 2, 2, 2); }
  return c;
}
function ground(S, L, night) {
  const c = land(L, night), g = c.getContext('2d');
  // camino
  const P = '#dcb676', Q = '#c69c5c';
  R(g, Q, 19, L.base - 2, 12, L.pb - L.base + 16); R(g, P, 20, L.base - 2, 10, L.pb - L.base + 15); R(g, Q, 0, L.pb + 1, W, 10); R(g, P, 0, L.pb + 2, W, 8);
  for (let i = 0; i < 26; i++) R(g, Q, hash(i + 7) * W | 0, L.pb + 3 + hash(i + 90) * 6 | 0, 2, 1);
  // huerto
  const cols = 6 + S.plots * 2, x0 = (W - cols * 16) / 2;
  R(g, '#5b341d', x0 - 3, L.ft - 3, cols * 16 + 6, L.rows * L.th + 6);
  for (let y = 0; y < L.rows; y++) for (let x = 0; x < cols; x++) { R(g, '#8a5530', x0 + x * 16, L.ft + y * L.th, 15, L.th - 1); R(g, '#744424', x0 + x * 16, L.ft + y * L.th + 5, 15, 1, x0 + x * 16, L.ft + y * L.th + 11, 15, 1); }
  // valla del prado
  const F = S.owned.includes('valla') ? ['#fff', '#cfd6d2'] : ['#a56f3f', '#7a4a28'];
  for (const y of [L.pt, L.pb - 7]) { R(g, F[1], 38, y + 3, W - 42, 1, 38, y + 7, W - 42, 1); R(g, F[0], 38, y + 2, W - 42, 1, 38, y + 6, W - 42, 1); for (let x = 38; x < W - 3; x += 14) { R(g, OUT, x - 1, y - 1, 5, 12); R(g, F[0], x, y, 3, 10); R(g, F[1], x + 2, y, 1, 10); } }
  return c;
}

let bg, bgKey, lights = document.createElement('canvas');
// st: {t, S, stage, crop, dark(0-1), night, fm, cw, fx}
function paint(g, H, st) {
  const { S, t } = st, L = layout(H), own = i => S.owned.includes(i), key = [H, st.night, S.plots, own('valla')].join();
  if (key !== bgKey) { bg = ground(S, L, st.night); bgKey = key; }
  g.drawImage(bg, 0, 0);
  if (!st.night) for (let i = 0; i < 3; i++) { const x = ((t / 260 + i * 80) % 230 | 0) - 40, y = 24 + i * 7; R(g, '#ffffffd0', x, y, 24, 5, x + 5, y - 3, 12, 4); }
  const E = []; // [y base, dibujo]
  const put = (s, x, y, flip, sh = 1, z = y) => E.push([z, () => { if (sh) R(g, '#00000030', x + 2, y - 1, s.width - 3, 3); if (flip) { g.save(); g.translate(x + s.width, 0); g.scale(-1, 1); g.drawImage(s, 0, y - s.height + 1); g.restore(); } else g.drawImage(s, x | 0, y - s.height + 1 | 0); }]);
  if (own('molino')) put(mill((t / 220 | 0) % 4), 62, L.base - 6);
  put(house(), 2, L.base); put(barn(), W - 52, L.base + 2);
  put(tree(own('manzano')), own('molino') ? 105 : 58, L.base - 8); if (!own('molino')) put(tree(0), 86, L.base - 12);
  if (own('flores')) put(flowers(), 50, L.base + 3, 0, 0);
  if (own('trofeo')) put(trophy(), 84, L.base + 3);
  if (own('tractor')) put(tractor(), 96, L.base + 6);
  if (own('farolas')) { put(lamp(), 11, L.pb); put(lamp(), W - 12, L.base + 8); }
  const hens = ['gallina', 'gallina2'].filter(own).length;
  for (let i = 0; i < hens * 2; i++) put(hen((t / 400 + i * 3 | 0) % 5 < 2 ? 1 : 0, S.hens), 4 + i * 9 + Math.sin(t / 3000 + i) * 3 | 0, L.base + 14 + (i % 2) * 11);
  const cs = cow(S.cow, st.cw.walk ? 1 + (t / 220 | 0) % 2 : 0); put(cs, st.cw.x | 0, st.cw.y | 0, st.cw.flip, !st.cw.air, st.cw.air ? 999 : st.cw.y);
  put(farmer(S.farmer, st.fm.walk ? 1 + (t / 170 | 0) % 2 : 0), st.fm.x | 0, st.fm.y | 0);
  const cols = 6 + S.plots * 2, x0 = (W - cols * 16) / 2, all = S.crops;
  if (st.stage >= 0) for (let y = 0; y < L.rows; y++) for (let x = 0; x < cols; x++) {
    const id = st.crop || all[x % all.length]; if (st.cut != null && (x + y * cols) / (cols * L.rows) < st.cut) continue;
    put(crop(id, st.stage), x0 + x * 16 - 1, L.ft + y * L.th + 14, 0, 0);
  }
  if (st.fx === 'mercader') put(cart(), 30, L.pb + 10);
  E.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
  // efectos del resumen
  const f = st.fm, c = st.cw;
  if (st.fx === 'lluvia') for (let i = 0; i < 70; i++) { const y = (hash(i) * H + t / 4) % H; R(g, '#cfeaff', (hash(i + 99) * 200 - y / 12) | 0, y | 0, 1, 5); }
  if (st.fx === 'arcoiris') ['#e23b2a', '#f08a24', '#ffd23e', '#4a9e3e', '#3a78b8', '#8a4fa3'].forEach((q, i) => { for (let a = 0; a < 100; a++) { const A = Math.PI * a / 100; R(g, q, 90 + Math.cos(A) * (84 - i * 2) | 0, 74 - Math.sin(A) * (54 - i * 2) | 0, 3, 2); } });
  if (st.fx === 'siesta') ['z', 'Z'].forEach((_, i) => { const y = f.y - 32 - (t / 90 + i * 9) % 18 | 0, x = f.x + 16 + i * 5 | 0; R(g, '#fff', x, y, 4, 1, x + 2, y + 1, 1, 1, x + 1, y + 2, 1, 1, x, y + 3, 4, 1); });
  if (st.fx === 'ovni') { const s = saucer(), x = c.x + 2 | 0, y = c.y - 62 | 0; g.fillStyle = '#d9ff8a66'; for (let i = 0; i < 40; i++) g.fillRect(x + 11 - i / 4, y + 13 + i, 9 + i / 2, 1); g.drawImage(s, x, y); }
  if (st.fx === 'mimo') for (let i = 0; i < 3; i++) { const x = c.x + 6 + i * 8 | 0, y = c.y - 30 - (t / 80 + i * 7) % 16 | 0; R(g, '#f2496f', x, y, 2, 2, x + 3, y, 2, 2, x, y + 1, 5, 2, x + 1, y + 3, 3, 1, x + 2, y + 4, 1, 1); }
  if (st.fx === 'leche') { R(g, OUT, c.x + 17 | 0, c.y - 5 | 0, 9, 7); R(g, '#c9c4bb', c.x + 18 | 0, c.y - 4 | 0, 7, 5); R(g, '#fff', c.x + 19 | 0, c.y - 4 | 0, 5, 1); }
  if (st.fx === 'tesoro') { R(g, OUT, f.x + 20 | 0, f.y - 8 | 0, 12, 9); R(g, '#9c6539', f.x + 21 | 0, f.y - 7 | 0, 10, 7); R(g, '#ffc93c', f.x + 22 | 0, f.y - 8 | 0, 8, 3); }
  // oscuridad con luces
  const dark = Math.max(st.dark, st.night ? .38 : 0);
  if (dark > .02) {
    lights.width = W; lights.height = H; const q = lights.getContext('2d'); q.fillStyle = `rgba(8,8,26,${dark})`; q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'destination-out';
    const glow = (x, y, r) => { for (let i = 0; i < 3; i++) { const n = r - i * r / 4; q.fillStyle = `rgba(0,0,0,${st.dark > .6 ? .13 : .3})`; for (let yy = -n | 0; yy < n; yy += 2) { const w = Math.sqrt(n * n - yy * yy) / 2 | 0; q.fillRect(x - w * 2, y + yy, w * 4, 2); } } };
    glow(33, L.base - 10, 15); if (own('farolas')) { glow(15, L.pb - 20, 20); glow(W - 8, L.base - 14, 20); }
    if (st.dark > .1) glow(f.x + 16, f.y - 8, 26 + (t / 300 | 0) % 2);
    g.drawImage(lights, 0, 0);
    if (st.dark > .1) { const x = f.x + 17 | 0, y = f.y - 11 | 0; R(g, '#c98a20', x, y, 4, 6); R(g, '#ffd56a', x + 1, y + 1, 2, 4); }
  }
}

/* ---------- el prado: caballos, cabras, oveja y estanque ---------- */
let bg2, bg2Key;
function paintMeadow(g, H, st) {
  const { S, t } = st, L = layout(H), own = i => S.owned.includes(i), bot = L.ft + L.rows * L.th, key = [H, st.night, own('valla'), bot].join();
  if (key !== bg2Key) {
    bg2 = land(L, st.night, 3); const q = bg2.getContext('2d'), F = own('valla') ? ['#fff', '#cfd6d2'] : ['#a56f3f', '#7a4a28'], y = L.base + 6;
    R(q, F[1], 0, y + 3, W, 1, 0, y + 7, W, 1); R(q, F[0], 0, y + 2, W, 1, 0, y + 6, W, 1); for (let x = 3; x < W; x += 14) { R(q, OUT, x - 1, y - 1, 5, 12); R(q, F[0], x, y, 3, 10); R(q, F[1], x + 2, y, 1, 10); }
    R(q, '#c69c5c', 78, y - 8, 26, 24); R(q, '#dcb676', 79, y - 8, 24, 23); bg2Key = key;
  }
  g.drawImage(bg2, 0, 0);
  if (!st.night) for (let i = 0; i < 2; i++) { const x = ((t / 260 + i * 110 + 50) % 230 | 0) - 40; R(g, '#ffffffd0', x, 26 + i * 8, 24, 5, x + 5, 23 + i * 8, 12, 4); }
  const E = [], put = (s, x, y, flip, sh = 1, z = y) => E.push([z, () => { x |= 0; y |= 0; if (sh) R(g, '#00000030', x + 2, y - 1, s.width - 3, 3); g.save(); if (flip) { g.translate(x + s.width, 0); g.scale(-1, 1); g.drawImage(s, 0, y - s.height + 1); } else g.drawImage(s, x, y - s.height + 1); g.restore(); }]);
  put(tree(0), 6, L.base - 10); put(tree(0), 148, L.base - 8); put(stable(), 53, L.base); put(hay(), 130, L.base + 4); put(rocks(), 6, L.base + 32);
  if (own('estanque')) put(pond(), W - 48, bot - 6, 0, 0, 0);
  for (const [k, p] of Object.entries(st.pets)) { const sp = k.replace(/\d/, ''); put(DRAW[sp](S[k], p.walk ? 1 + (t / (p.run ? 90 : 200) | 0) % 2 : 0), p.x, p.y, p.flip, !p.air, p.air ? 999 : p.y); }
  E.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
  if (st.night) R(g, 'rgba(8,8,26,.38)', 0, 0, W, H);
}
