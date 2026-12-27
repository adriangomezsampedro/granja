// Reglas, pantallas y guardado.
{
const $ = id => document.getElementById(id), KEY = 'granja-estudio-v1', GRACE = 120;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// min = minutos de estudio por unidad; val = monedas por unidad; cost = precio de las semillas
const CROPS = {
  trigo: { n: 'Trigo', min: 1, val: 1 }, maiz: { n: 'Maíz', min: 2, val: 2 }, tomate: { n: 'Tomate', min: 3, val: 3 }, calabaza: { n: 'Calabaza', min: 6, val: 6 },
  fresa: { n: 'Fresa', min: 4, val: 5, cost: 150 }, girasol: { n: 'Girasol', min: 8, val: 10, cost: 300 }, sandia: { n: 'Sandía', min: 10, val: 13, cost: 500 }
};
// w = de quién es, s = dónde se pone, p = precio (0 gratis, -1 solo en ferias)
const ITEMS = {
  paja: { n: 'De paja', w: 'farmer', s: 'hat', p: 0 }, gorra: { n: 'Gorra', w: 'farmer', s: 'hat', p: 60 }, lana: { n: 'Gorro de lana', w: 'farmer', s: 'hat', p: 90 }, vaquero: { n: 'Vaquero', w: 'farmer', s: 'hat', p: 140 }, chistera: { n: 'Chistera', w: 'farmer', s: 'hat', p: 350 }, corona: { n: 'Corona', w: 'farmer', s: 'hat', p: 1000 }, feria: { n: 'De feria', w: 'farmer', s: 'hat', p: -1 },
  peto: { n: 'Peto', w: 'farmer', s: 'top', p: 0 }, cuadros: { n: 'Camisa de cuadros', w: 'farmer', s: 'top', p: 80 }, impermeable: { n: 'Chubasquero', w: 'farmer', s: 'top', p: 160 }, traje: { n: 'Traje', w: 'farmer', s: 'top', p: 400 },
  campana: { n: 'Cencerro', w: 'cow', s: 'neck', p: 40 }, lazo: { n: 'Lazo', w: 'cow', s: 'head', p: 50 }, pajarita: { n: 'Pajarita', w: 'cow', s: 'neck', p: 70 }, floresv: { n: 'Corona de flores', w: 'cow', s: 'head', p: 90, k: 'flores' }, gafas: { n: 'Gafas de sol', w: 'cow', s: 'head', p: 120 }, rosa: { n: 'Vestido rosa', w: 'cow', s: 'body', p: 150 }, vaquerov: { n: 'Sombrero', w: 'cow', s: 'head', p: 170, k: 'vaquero' }, lunares: { n: 'Vestido de lunares', w: 'cow', s: 'body', p: 220 }, jersey: { n: 'Jersey de rayas', w: 'cow', s: 'body', p: 180 }, capa: { n: 'Capa real', w: 'cow', s: 'body', p: 450 }, escarapela: { n: 'Escarapela', w: 'cow', s: 'neck', p: -1 },
  montura: { n: 'Montura', w: 'horse', s: 'body', p: 120 }, manta: { n: 'Manta', w: 'horse', s: 'body', p: 170 }, gala: { n: 'Traje de gala', w: 'horse', s: 'body', p: 380 }, vaqueroh: { n: 'Sombrero', w: 'horse', s: 'head', p: 140, k: 'vaquero' }, floresh: { n: 'Flores', w: 'horse', s: 'head', p: 90, k: 'flores' }, pluma: { n: 'Penacho', w: 'horse', s: 'head', p: 200 },
  bufanda: { n: 'Bufanda', w: 'goat', s: 'body', p: 80 }, chaleco: { n: 'Chaleco', w: 'goat', s: 'body', p: 130 }, capag: { n: 'Capa', w: 'goat', s: 'body', p: 210, k: 'capa' }, lanag: { n: 'Gorro de lana', w: 'goat', s: 'head', p: 90, k: 'lana' }, coronag: { n: 'Corona', w: 'goat', s: 'head', p: 320, k: 'corona' },
  jerseys: { n: 'Jersey', w: 'sheep', s: 'body', p: 120, k: 'jersey' }, chubasquero: { n: 'Chubasquero', w: 'sheep', s: 'body', p: 160 }, lazos: { n: 'Lazo', w: 'sheep', s: 'head', p: 60, k: 'lazo' }, gafass: { n: 'Gafas', w: 'sheep', s: 'head', p: 100, k: 'gafas' },
  fiesta: { n: 'Gorros de fiesta', w: 'hens', s: 'head', p: 70 }, chisterah: { n: 'Minichisteras', w: 'hens', s: 'head', p: 150, k: 'chistera' },
  cabra: { n: 'Cabra', w: 'farm', pet: 'goat', p: 220, d: () => goat({ coat: 0 }) }, cabra2: { n: 'Otra cabra', w: 'farm', pet: 'goat2', after: 'cabra', p: 350, d: () => goat({ coat: 1 }) }, caballo: { n: 'Caballo', w: 'farm', pet: 'horse', p: 500, d: () => horse({ coat: 0 }) }, caballo2: { n: 'Otro caballo', w: 'farm', pet: 'horse2', after: 'caballo', p: 850, d: () => horse({ coat: 1 }) },
  flores: { n: 'Flores', w: 'farm', p: 40, d: flowers }, gallina: { n: 'Dos gallinas', w: 'farm', pet: 'hens', p: 80, d: () => hen(0) }, manzano: { n: 'Manzano', w: 'farm', p: 100, d: () => tree(1) }, farolas: { n: 'Farolas', w: 'farm', p: 120, d: lamp }, valla: { n: 'Valla blanca', w: 'farm', p: 150, d: () => sprite('fen', 16, 12, g => R(g, '#fff', 1, 0, 3, 12, 12, 0, 3, 12, 0, 3, 16, 2, 0, 8, 16, 2)) }, gallina2: { n: 'Dos gallinas más', w: 'farm', pet: 'hens', after: 'gallina', p: 180, d: () => hen(1) }, estanque: { n: 'Estanque', w: 'farm', p: 250, d: pond }, oveja: { n: 'Oveja', w: 'farm', pet: 'sheep', p: 300, d: () => sheep() }, molino: { n: 'Molino', w: 'farm', p: 600, d: () => mill(1) }, tractor: { n: 'Tractor', w: 'farm', p: 800, d: tractor }, trofeo: { n: 'Trofeo', w: 'farm', p: -1, d: trophy }
};
const PETS = { cow: '', hens: 'gallina', sheep: 'oveja', goat: 'cabra', goat2: 'cabra2', horse: 'caballo', horse2: 'caballo2' }; // animal: compra que lo trae
const KIND = { cow: 'la vaca', hens: 'las gallinas', sheep: 'la oveja', goat: 'las cabras', horse: 'los caballos' }, kind = k => k.replace(/\d/, '');
const COATS = { cow: ['#5b3a28', '#26232b', '#c98246', '#f3c9cf'], sheep: ['#f6f1e4', '#c9b79a', '#5a5058'], goat: ['#f4efe2', '#b98a5c', '#5b5560'], horse: ['#a5642f', '#f1ece0', '#3b3440', '#dba95c'] };
const PRIZES = ['escarapela', 'feria', 'trofeo'], PLOT = [200, 450];
const fresh = () => ({ v: 2, t: 0, rest: {}, coins: 60, inv: { trigo: 10 }, crops: ['trigo', 'maiz', 'tomate', 'calabaza'], plots: 0, owned: ['paja', 'peto'], fairs: [], log: [], session: null, last: { crop: 'trigo', mins: 50, sound: false },
  farmer: { name: 'Paco', skin: 0, hair: 0, style: 0, shirt: 0, pants: 0, hat: 'paja', top: 'peto' }, cow: { name: 'Manchas', coat: 0, body: '', head: '', neck: '' },
  hens: { head: '' }, sheep: { name: 'Nube', coat: 0, body: '', head: '' }, goat: { name: 'Chispa', coat: 0, body: '', head: '' }, goat2: { name: 'Lola', coat: 1, body: '', head: '' }, horse: { name: 'Trueno', coat: 0, body: '', head: '' }, horse2: { name: 'Canela', coat: 1, body: '', head: '' } });
// Partidas de la versión 1: cada cultivo tenía otros minutos. Se convierte lo guardado para que valga las mismas horas.
const OLD = { trigo: 1, tomate: 1, maiz: 2, calabaza: 2, fresa: 5, girasol: 5, sandia: 10 };
function load(d) {
  if (!d.v) {
    d.v = 2; d.rest = {}; const conv = o => { for (const k in o) { const m = o[k] * OLD[k]; o[k] = Math.floor(m / CROPS[k].min); d.rest[k] = 0; const x = m % CROPS[k].min; if (x) d.inv.trigo = (d.inv.trigo || 0) + x; } };
    conv(d.inv);
    for (const f of d.fairs || []) for (const o of [f.order, f.got]) { let x = 0; for (const k in o) { const m = o[k] * OLD[k]; o[k] = Math.floor(m / CROPS[k].min); x += m % CROPS[k].min; } if (x) o.trigo = (o.trigo || 0) + x; }
  }
  return { ...fresh(), ...d };
}

/* ---------- guardado: en este móvil y, si se puede, en la cuenta ---------- */
let S = fresh(), cloud = null, cloudOK = false, cloudT;
try { const j = JSON.parse(localStorage.getItem(KEY)); if (j) S = load(j); } catch {}
const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
let writing = Promise.resolve();
const push = () => { if (!cloudOK) return; clearTimeout(cloudT); cloudT = setTimeout(() => { const d = JSON.parse(JSON.stringify(S)); writing = writing.then(() => cloud.set(d)).catch(() => {}); }, 900); };
function save() { S.t = Date.now(); local(); push(); hud(); }
async function pull() {
  if (!cloud) return;
  try {
    const s = await cloud.get(); if (s.metadata?.fromCache && !s.exists) return;
    const d = s.exists && JSON.parse(JSON.stringify(s.data()));
    cloudOK = true;
    if (d && d.t > S.t && !S.session && !film) { S = load(d); local(); hud(); view && show(view); if (S.session) resume(); }
    else if (S.t && (!d || d.t < S.t)) push();
  } catch {}
}
(async () => { try { const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]); const id = user && await user.id(); if (db && id) { cloud = db.doc(`data/users/${id}/granja`); await pull(); } } catch {} })();

/* ---------- utilidades ---------- */
const day = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const date = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const until = s => Math.round((date(s) - date(day())) / 864e5);
const nice = s => date(s).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
const dur = m => m < 60 ? `${m} min` : `${m / 60 | 0} h${m % 60 ? ` ${m % 60} min` : ''}`;
const ms = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
const inv = c => S.inv[c] || 0, add = (c, n) => S.inv[c] = inv(c) + n;
const star = () => { const k = Object.keys(CROPS).slice(0, 4), n = date(day()) / 864e5 | 0; return k[n * 7 % 4]; }; // cultivo mejor pagado hoy
const price = (c, n) => Math.round(n * CROPS[c].val * (c === star() ? 1.2 : 1));
const gives = (c, m) => Math.floor((m + (S.rest[c] || 0)) / CROPS[c].min), spare = (c, m) => (m + (S.rest[c] || 0)) % CROPS[c].min; // lo que no llega a una unidad se guarda
let toastT; const toast = m => { $('toast').textContent = m; $('toast').hidden = false; clearTimeout(toastT); toastT = setTimeout(() => $('toast').hidden = true, 2600); };
const coinHTML = '<span class="coin"></span>';
function icons(root) {
  root.querySelectorAll('canvas[data-i]').forEach(c => { const [k, v] = c.dataset.i.split(':');
    icon(c, k === 'crop' ? crop(v) : k === 'bag' ? bag() : k === 'fair' ? fair() : k === 'bars' ? sprite('bars', 16, 16, g => { R(g, '#5fae3f', 0, 9, 4, 7, 6, 5, 4, 11, 12, 0, 4, 16); R(g, '#a6dd7c', 0, 9, 4, 2, 6, 5, 4, 2, 12, 0, 4, 2); }) : k === 'hat' ? farmer({ ...fresh().farmer }) : k === 'plot' ? sprite('plot', 16, 16, g => { R(g, '#8a5530', 0, 0, 16, 16); R(g, '#5b341d', 0, 5, 16, 1, 0, 11, 16, 1); }) : k === 'me' ? DRAW[kind(v)](S[v]) : wear(v)); });
}
const val = k => ITEMS[k].k || k;
const wear = k => { const i = ITEMS[k]; return i.w === 'farm' ? i.d() : i.w === 'farmer' ? farmer({ ...S.farmer, [i.s]: k }) : DRAW[i.w]({ ...S[i.w], body: '', head: '', neck: '', [i.s]: val(k) }); };
function hud() {
  $('coins').textContent = S.coins.toLocaleString('es-ES');
  $('today').textContent = 'Hoy ' + dur(S.log.filter(l => l.d === day()).reduce((a, l) => a + l.m, 0));
  $('dot').hidden = !S.fairs.some(f => until(f.date) <= 0);
}

/* ---------- pantallas ---------- */
let per = { k: 'week', off: 0, sel: '' }, view = '', tab = { shop: 'farmer', dress: 'farmer' }, draft = null, pick = null;
const tabs = (v, l) => `<div class="tabs">${l.map(([k, n]) => `<button data-a="tab" data-v="${v}:${k}" class="${tab[v] === k ? 'on' : ''}">${n}</button>`).join('')}</div>`;
const V = {
  plant() {
    pick ||= { ...S.last }; const c = CROPS[pick.crop];
    return ['¿Qué plantas hoy?', `<div class="grid seeds">${S.crops.map(k => `<button class="tile ${k === pick.crop ? 'on' : ''}" data-a="crop" data-v="${k}"><canvas data-i="crop:${k}"></canvas>${CROPS[k].n}<small>${CROPS[k].min} min</small></button>`).join('')}</div>
      <div class="row mins"><button class="btn" data-a="min" data-v="-5" aria-label="5 minutos menos">−</button><div style="text-align:center"><b>${pick.mins}</b><br>minutos</div><button class="btn" data-a="min" data-v="5" aria-label="5 minutos más">+</button></div>
      <div class="tabs">${[25, 50, 90, 120].map(m => `<button data-a="mins" data-v="${m}" class="${pick.mins === m ? 'on' : ''}">${m}</button>`).join('')}</div>
      <p class="give">Cosecharás ${gives(pick.crop, pick.mins)} de ${c.n.toLowerCase()}${spare(pick.crop, pick.mins) ? `<br><span style="font-size:15px">y te guardas ${spare(pick.crop, pick.mins)} min para la próxima</span>` : ''}</p>
      <button class="btn go" data-a="start" style="font-size:22px">Plantar y empezar</button>
      <p class="soft">Si pasas más de 2 minutos en total fuera de la app, pierdes la cosecha. Deja el móvil encendido: la pantalla se queda casi negra.</p>
      <label class="check"><input type="checkbox" id="sound" ${pick.sound ? 'checked' : ''}> Avisar con un sonido al terminar</label>
      <button class="link" data-a="demo">Ver una demo de 10 segundos (no da cosecha)</button>`];
  },
  store() {
    const need = k => S.fairs.reduce((a, f) => a + Math.max(0, (f.order[k] || 0) - (f.got[k] || 0)), 0), l = S.crops.filter(k => inv(k));
    return ['Almacén', `<p>Hoy el mercado paga un 20 % más por <b>${CROPS[star()].n.toLowerCase()}</b>.</p>` + (l.length ? l.map(k => `<div class="item"><canvas data-i="crop:${k}"></canvas><div class="f"><h3>${inv(k)} de ${CROPS[k].n.toLowerCase()}</h3><small>${need(k) ? `La feria pide ${need(k)}` : `Valen ${price(k, inv(k))} monedas`}</small></div>${inv(k) > 10 ? `<button class="btn" data-a="sell" data-v="${k}:10">10</button>` : ''}<button class="btn" data-a="sell" data-v="${k}:all">Vender todo</button></div>`).join('') : '<p>No te queda nada. Estudia un rato y vuelve con la cosecha.</p><button class="btn go" data-a="open" data-v="plant">Plantar algo</button>')];
  },
  shop() {
    const w = tab.shop, own = k => S.owned.includes(k), G = h => `<div class="grid">${h}</div>`, tile = (id, n, p, ic, has) => `<button class="tile ${has ? 'on' : S.coins < p ? 'no' : ''}" data-a="buy" data-v="${id}" ${has ? 'disabled' : ''}><canvas data-i="${ic}"></canvas>${n}<small>${has ? 'Ya es tuyo' : coinHTML + p}</small></button>`;
    const list = f => Object.entries(ITEMS).filter(([, i]) => i.p > 0 && f(i)).sort((a, b) => a[1].p - b[1].p).map(([k, i]) => tile(k, i.n, i.p, 'item:' + k, own(k))).join('');
    let h;
    if (w === 'farmer') h = G(list(i => i.w === 'farmer'));
    if (w === 'pets') h = G(list(i => i.pet && (!i.after || own(i.after)))) + Object.keys(KIND).filter(k => !PETS[k] || own(PETS[k])).map(k => `<h3>Ropa para ${KIND[k]}</h3>` + G(list(i => i.w === k))).join('');
    if (w === 'farm') h = G(Object.entries(CROPS).filter(([, c]) => c.cost).map(([k, c]) => tile('seed-' + k, 'Semillas de ' + c.n.toLowerCase(), c.cost, 'crop:' + k, S.crops.includes(k))).join('') + (S.plots < 2 ? tile('plot', 'Ampliar el huerto', PLOT[S.plots], 'plot', false) : '') + list(i => i.w === 'farm' && !i.pet));
    const c = goal();
    return ['Tienda', tabs('shop', [['farmer', 'Granjero'], ['pets', 'Animales'], ['farm', 'Granja']]) + `<div><div class="bar" role="img" aria-label="Granja completada al ${c.pc} %"><span style="width:${c.pc}%"></span></div><p class="soft" style="margin-top:8px">${c.has} de ${c.all} cosas conseguidas${c.has === c.all ? '. ¡Granja completada!' : c.left ? ` · te faltan unas ${c.h} h de estudio` : '. Solo te quedan los premios de las ferias'}</p></div>` + h];
  },
  dress() {
    const w = tab.dress, K = kind(w), o = S[w], sw = (k, l) => `<div class="sw">${l.map((c, i) => `<button style="background:${c}" class="${o[k] === i ? 'on' : ''}" data-a="set" data-v="${k}:${i}" aria-label="Color ${i + 1}"></button>`).join('')}</div>`;
    const who = ['farmer', ...Object.keys(PETS).filter(k => !PETS[k] || S.owned.includes(PETS[k]))];
    const slot = (s, t, none = 1) => { if (!Object.values(ITEMS).some(i => i.w === K && i.s === s)) return ''; const l = Object.entries(ITEMS).filter(([k, i]) => i.w === K && i.s === s && S.owned.includes(k)); return `<h3>${t}</h3>` + (l.length ? `<div class="grid">${none ? `<button class="tile ${o[s] ? '' : 'on'}" data-a="set" data-v="${s}:">Nada</button>` : ''}${l.map(([k, i]) => `<button class="tile ${o[s] === val(k) ? 'on' : ''}" data-a="set" data-v="${s}:${val(k)}"><canvas data-i="item:${k}"></canvas>${i.n}</button>`).join('')}</div>` : '<p class="soft">Aún no tienes nada para esta parte.</p>'); };
    return ['Vestidor', `<div class="who">${who.map(k => `<button class="tile ${k === w ? 'on' : ''}" data-a="tab" data-v="dress:${k}"><canvas data-i="me:${k}"></canvas>${esc(S[k].name || 'Gallinas')}</button>`).join('')}</div><div class="stage"><canvas data-i="me:${w}"></canvas></div>${o.name ? `<label>Nombre<input type="text" id="name" maxlength="14" autocomplete="off" value="${esc(o.name)}"></label>` : ''}` +
      (w === 'farmer' ? `<h3>Piel</h3>${sw('skin', SKIN)}<h3>Peinado</h3><div class="tabs">${HAIRS.map((n, i) => `<button data-a="set" data-v="style:${i}" class="${o.style === i ? 'on' : ''}">${n}</button>`).join('')}</div>${sw('hair', HAIR)}<h3>Camisa</h3>${sw('shirt', SHIRT)}<h3>Pantalón</h3>${sw('pants', PANTS)}${slot('hat', 'Sombrero')}${slot('top', 'Ropa', 0)}`
        : (COATS[K] ? `<h3>Pelaje</h3>${sw('coat', COATS[K])}` : '') + slot('body', 'Ropa') + slot('head', 'Cabeza') + slot('neck', 'Cuello')) + `<button class="btn" data-a="toshop" data-v="${w}">Comprar más ropa</button>`];
  },
  fair() {
    if (draft) return ['Nueva feria', `<label>Examen<input type="text" id="fname" maxlength="30" autocomplete="off" placeholder="Estadística" value="${esc(draft.name)}"></label><div class="two"><label>Día del examen<input type="date" id="fdate" min="${day(new Date(Date.now() + 864e5))}" value="${draft.date}"></label><label>Horas de estudio<input type="number" id="fhours" inputmode="numeric" min="1" max="200" value="${draft.hours}"></label></div>
      <h3>Te pedirán</h3><div class="grid" id="ord">${ordHTML(draft.order)}</div><button class="btn" data-a="roll">Cambiar el pedido</button><button class="btn go" data-a="mkfair">Apuntarme a la feria</button>`];
    return ['Feria', S.fairs.map(f => {
      const tot = mins(f.order), got = mins(f.got), full = got >= tot, d = until(f.date), can = Object.keys(f.order).some(k => inv(k) && (f.got[k] || 0) < f.order[k]);
      return `<div class="card"><div><h3>${esc(f.name)}</h3><p class="soft">${nice(f.date)} · ${d > 1 ? `faltan ${d} días` : d === 1 ? 'es mañana' : d === 0 ? 'es hoy' : 'ya ha pasado'}</p></div>
      <div class="grid">${Object.entries(f.order).map(([k, n]) => `<div class="tile ${(f.got[k] || 0) >= n ? 'on' : ''}"><canvas data-i="crop:${k}"></canvas>${f.got[k] || 0} de ${n}</div>`).join('')}</div>
      <div class="bar" role="img" aria-label="${Math.round(got / tot * 100)} % cargado"><span style="width:${got / tot * 100}%"></span></div><p>${dur(got)} de ${dur(tot)} de estudio en el carro</p>
      ${full && d > 0 ? `<p class="give">Carro lleno. Cobras ${reward(f)} monedas el día ${date(f.date).getDate()}.</p>` : ''}
      ${d <= 0 && (full || d < 0) ? `<button class="btn go" data-a="claim" data-v="${f.id}">${full ? `Cobrar ${reward(f)} monedas` : 'Cerrar la feria'}</button>` : ''}
      ${!full && d >= 0 ? `<button class="btn" data-a="load" data-v="${f.id}" ${can ? '' : 'disabled'}>${can ? 'Cargar la cosecha en el carro' : 'No tienes nada de lo que piden'}</button><p class="soft">Premio con el carro lleno: ${reward(f)} monedas, un 50 % más que en el mercado${tot >= 300 ? ', y un objeto exclusivo' : ''}.</p>` : ''}
      <button class="link" data-a="delfair" data-v="${f.id}">Quitar esta feria</button></div>`; }).join('') + (S.fairs.length ? '' : '<p>Cada examen es una feria. Di qué día es y cuántas horas quieres estudiar, y te harán un pedido de cosecha que se cobra ese día.</p>') + (S.fairs.length < 5 ? '<button class="btn go" data-a="newfair">Añadir un examen</button>' : '')];
  }
};
// Progreso total. Ritmo: 60 monedas por hora de cosecha normal y unas 25 de propinas.
function goal() {
  const L = [...Object.entries(ITEMS).filter(([, i]) => i.p !== 0).map(([k, i]) => [S.owned.includes(k), Math.max(0, i.p)]), ...Object.entries(CROPS).filter(([, c]) => c.cost).map(([k, c]) => [S.crops.includes(k), c.cost]), ...PLOT.map((p, i) => [S.plots > i, p])];
  const has = L.filter(l => l[0]).length, left = L.reduce((a, l) => a + (l[0] ? 0 : l[1]), 0);
  return { has, all: L.length, pc: Math.round(has / L.length * 100), left, h: has === L.length ? 0 : Math.max(1, Math.round((left - S.coins) / 85)) };
}
/* ---------- progreso: semanas y meses ---------- */
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const short = m => m < 60 ? m + 'm' : (m / 60 | 0) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : '');
const cap = s => s[0].toUpperCase() + s.slice(1), mon = (d, o) => d.toLocaleDateString('es-ES', o);
function span(k, off) { // primer día y número de días de una semana (de lunes a domingo) o un mes
  const n = date(day()); if (k === 'week') return [plus(n, -(n.getDay() + 6) % 7 + off * 7), 7];
  const a = new Date(n.getFullYear(), n.getMonth() + off, 1); return [a, new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate()];
}
V.stats = () => {
  const D = {}; S.log.forEach(l => { const x = D[l.d] ||= { m: 0, l: [] }; x.m += l.m; x.l.push(l); });
  const M = d => D[day(d)]?.m || 0, sum = (a, n) => { let t = 0; for (let i = 0; i < n; i++) t += M(plus(a, i)); return t; };
  const { k, off } = per, wk = k === 'week', [a, n] = span(k, off), now = day(), list = Array.from({ length: n }, (_, i) => plus(a, i)), tot = sum(a, n), on = list.filter(M), first = S.log.length ? S.log.reduce((x, l) => l.d < x ? l.d : x, now) : now;
  const name = wk ? `${a.getDate()} ${a.getMonth() !== list[6].getMonth() ? mon(a, { month: 'short' }) + ' ' : ''}– ${mon(list[6], { day: 'numeric', month: 'short' })}` : cap(mon(a, { month: 'long', year: 'numeric' }));
  const [pa, pn] = span(k, off - 1), seen = off ? pn : Math.min(pn, list.filter(d => day(d) <= now).length), prev = sum(pa, seen), was = wk ? 'la semana anterior' : 'el mes anterior';
  const best = on.reduce((b, d) => !b || M(d) > M(b) ? d : b, null), max = Math.max(60, ...list.map(M)), sel = list.some(d => day(d) === per.sel) ? per.sel : list.some(d => day(d) === now) ? now : '';
  const say = d => `${nice(day(d))}: ${M(d) ? dur(M(d)) : 'sin estudio'}`, L = 'LMXJVSD', x = D[sel];
  const chart = wk ? `<div class="week">${list.map(d => `<button data-a="pday" data-v="${day(d)}" class="${day(d) === sel ? 'on' : ''}" aria-label="${say(d)}">${M(d) ? short(M(d)) : ''}<s style="height:${M(d) / max * 82}%"></s></button>`).join('')}</div><div class="days" aria-hidden="true">${list.map((d, i) => day(d) === now ? `<b>${L[i]} ${d.getDate()}</b>` : `<span>${L[i]} ${d.getDate()}</span>`).join('')}</div>`
    : `<div class="cal">${[...L].map(c => `<span aria-hidden="true">${c}</span>`).join('')}${list.map((d, i) => { const m = M(d); return `<button data-a="pday" data-v="${day(d)}" ${day(d) > now ? 'disabled' : ''} class="l${!m ? 0 : m < 60 ? 1 : m < 120 ? 2 : m < 240 ? 3 : 4} ${day(d) === sel ? 'on' : ''}" ${i ? '' : `style="grid-column:${(a.getDay() + 6) % 7 + 1}"`} aria-label="${say(d)}">${day(d) === now ? `<b>${d.getDate()}</b>` : d.getDate()}<small>${m ? short(m) : '&nbsp;'}</small></button>`; }).join('')}</div>`;
  const H = []; for (let i = 0; i < (wk ? 8 : 6); i++) { const [h, q] = span(k, -i); if (i && day(plus(h, q - 1)) < first) break; H.push([wk ? `${h.getDate()} ${mon(h, { month: 'short' })}` : cap(mon(h, { month: 'short' })), sum(h, q)]); }
  const hm = Math.max(1, ...H.map(h => h[1])), all = S.log.reduce((t, l) => t + l.m, 0);
  return ['Progreso', `<div class="tabs">${[['week', 'Semana'], ['month', 'Mes']].map(([v, t]) => `<button data-a="per" data-v="${v}" class="${k === v ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div class="per"><button class="btn" data-a="poff" data-v="-1" aria-label="Anterior" ${day(a) <= first ? 'disabled' : ''}>‹</button><span>${name}</span><button class="btn" data-a="poff" data-v="1" aria-label="Siguiente" ${off ? '' : 'disabled'}>›</button></div>
    <div><p class="big">${dur(tot)}</p><p class="soft">${prev ? (tot === prev ? `Lo mismo que ${was}` : `${dur(Math.abs(tot - prev))} ${tot > prev ? 'más' : 'menos'} que ${was}`) + (off ? '' : ' a estas alturas') : tot ? 'Aún no hay periodo anterior con el que comparar' : off ? 'No estudiaste en este periodo' : 'Termina una sesión y aparecerá aquí'}</p></div>
    ${chart}${sel ? `<p>${cap(nice(sel))}: ${x ? `<b>${dur(x.m)}</b> en ${x.l.length} ${x.l.length > 1 ? 'sesiones' : 'sesión'} (${[...new Set(x.l.map(l => CROPS[l.c].n.toLowerCase()))].join(', ')})` : 'sin estudio'}</p>` : '<p class="soft">Toca un día para ver sus sesiones.</p>'}
    <div class="facts"><div><small>Días estudiados</small>${on.length} de ${n}</div><div><small>Media esos días</small>${on.length ? dur(Math.round(tot / on.length)) : '–'}</div><div><small>Mejor día</small>${best ? `${cap(mon(best, { weekday: 'short' }))} ${best.getDate()}, ${short(M(best))}` : '–'}</div><div><small>Sesiones</small>${on.reduce((t, d) => t + D[day(d)].l.length, 0)}</div></div>
    <h3>${wk ? 'Últimas semanas' : 'Últimos meses'}</h3><div class="hist">${H.map(([t, m]) => `<span>${t}</span><s style="width:${m / hm * 100}%"></s><span>${dur(m)}</span>`).join('')}</div>
    <p class="give">En total: ${dur(all)} en ${S.log.length} ${S.log.length === 1 ? 'sesión' : 'sesiones'}</p>${S.log.length ? '<button class="link" data-a="wipe">Reiniciar estadísticas</button>' : ''}<button class="link" data-a="open" data-v="copy">Copia de seguridad</button>`];
};
/* ---------- copia de seguridad: un texto que se guarda y se vuelve a pegar ---------- */
const pack = () => 'GRANJA1.' + btoa(Array.from(new TextEncoder().encode(JSON.stringify({ ...S, session: null })), b => String.fromCharCode(b)).join(''));
function unpack(t) { const m = t.replace(/\s/g, '').match(/^GRANJA1\.(.+)$/), d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)))); if (!Number.isFinite(d.coins) || !d.inv || !Array.isArray(d.log) || !Array.isArray(d.owned) || !Array.isArray(d.crops) || !d.crops.every(k => CROPS[k])) throw 0; return load(d); }
V.copy = () => ['Copia de seguridad', `<p>Copia tu partida y guárdala en Notas o envíatela. Si cambias de móvil o borras la app, pégala aquí y la recuperas entera.</p><button class="btn go" data-a="copyout">Copiar mi partida</button><h3>Recuperar una partida</h3><label>Pega aquí la copia<textarea id="paste" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></label><button class="btn" data-a="copyin">Recuperar</button>`];
const mins = o => Object.entries(o).reduce((a, [k, n]) => a + n * CROPS[k].min, 0);
const reward = f => Math.round(Object.entries(f.order).reduce((a, [k, n]) => a + n * CROPS[k].val, 0) * 1.5);
const ordHTML = o => Object.entries(o).map(([k, n]) => `<div class="tile"><canvas data-i="crop:${k}"></canvas>${n} de ${CROPS[k].n.toLowerCase()}</div>`).join('');
function order(h) { // reparte las horas exactas; el trigo, a 1 minuto, cuadra lo que falta
  let left = h * 60; const n = h < 3 ? 1 : h < 12 ? 2 : 3, l = S.crops.filter(k => k !== 'trigo').sort(() => Math.random() - .5).slice(0, n), o = {};
  l.forEach(k => { const m = CROPS[k].min, q = h * 60 / (n + 1) * (.8 + Math.random() * .5) / m, r = q >= 10 ? 5 : 1, u = Math.max(1, Math.round(q / r) * r); o[k] = u; left -= u * m; });
  return { trigo: left, ...o };
}
function show(v, top) {
  view = v; const s = $('sheet'); if (!v) { s.hidden = true; pick = draft = null; return; }
  const y = !top && s.querySelector('.body')?.scrollTop, [h, b] = V[v](), was = s.hidden;
  s.innerHTML = `<div class="top"><h2>${h}</h2><button class="x" data-a="close" aria-label="Cerrar">×</button></div><div class="body">${b}</div>`;
  s.style.animation = was ? '' : 'none'; s.hidden = false; icons(s); const w = s.querySelector('.who .on'); if (w) w.parentNode.scrollLeft = w.offsetLeft - w.parentNode.clientWidth / 2 + 40; if (y) s.querySelector('.body').scrollTop = y;
}
let askYes; function ask(t, p, yes, go, no = 'Cancelar') { askYes = go; $('ask').innerHTML = `<div><h2>${t}</h2><p>${p}</p><button class="btn go" data-a="yes">${yes}</button><button class="btn" data-a="no">${no}</button></div>`; $('ask').hidden = false; }

/* ---------- sesión de estudio ---------- */
// "last" es la última vez que la app estuvo a la vista; todo hueco mayor de 4 s cuenta como tiempo fuera.
let lock = null, awakeOK = true, beatT = 0, audio, noteT = 0;
async function awake(on) {
  const v = $('awake');
  if (!on) { try { lock?.release(); } catch {} lock = null; v.pause(); return; }
  awakeOK = true; const film = v.play().catch(() => false);
  try { lock = await navigator.wakeLock.request('screen'); v.pause(); } catch { lock = null; awakeOK = (await film) !== false; }
}
$('awake').addEventListener('timeupdate', e => { if (e.target.currentTime > 1) e.target.currentTime = Math.random() * .5; });
function start(demo) {
  const now = Date.now(), m = demo ? 1 / 6 : pick.mins;
  if (!demo) S.last = { ...pick };
  S.session = { crop: pick.crop, mins: demo ? 0 : pick.mins, demo: !!demo, start: now, end: now + m * 6e4, last: now, out: 0 };
  if (pick.sound) try { audio = new (window.AudioContext || webkitAudioContext)(); audio.resume(); } catch {}
  awake(true); save(); show(''); resume();
}
function resume() { $('dock').hidden = true; document.querySelector('.hud').hidden = true; $('go').hidden = true; $('focus').hidden = false; show(''); $('fcrop').textContent = S.session.demo ? 'Demo' : `${gives(S.session.crop, S.session.mins)} de ${CROPS[S.session.crop].n.toLowerCase()} creciendo`; tick(); }
function tick() {
  const s = S.session; if (!s || document.hidden) return;
  const now = Date.now(), gap = (Math.min(now, s.end) - s.last) / 1000;
  if (gap > 4) { s.out += gap; noteT = now + 8000; if (!lock) awake(true); }
  s.last = now;
  if (s.out > GRACE) return lose();
  if (now >= s.end) return win();
  $('clock').textContent = ms(Math.ceil((s.end - now) / 1000));
  const left = Math.max(0, Math.floor(GRACE - s.out));
  $('fmsg').textContent = now < noteT ? `Has vuelto. Te quedan ${ms(left)} de margen fuera.` : !awakeOK ? 'Si la pantalla se apaga sola, pon el bloqueo automático del iPhone en «Nunca».' : s.out ? `Margen fuera: ${ms(left)}` : `Paciencia, ${S.farmer.name} vigila el huerto.`;
  if (now - beatT > 2000) { beatT = now; local(); }
}
setInterval(tick, 500);
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (S.session) { S.session.last = Date.now(); local(); } } else { S.session ? tick() : pull(); } });
const back = () => { film = null; $('film').hidden = $('focus').hidden = true; $('dock').hidden = false; document.querySelector('.hud').hidden = false; $('go').hidden = false; awake(false); hud(); };
function lose(quit) {
  const s = S.session; S.session = null; save(); awake(false); $('ask').hidden = $('focus').hidden = true; film = { end: 1, lost: 1 };
  $('film').hidden = false; $('film').innerHTML = `<div class="done"><h2>${s.demo ? 'Demo terminada' : 'Cosecha perdida'}</h2><p>${quit ? 'Has dejado la sesión a medias' : 'Has pasado más de 2 minutos fuera'}${s.demo ? '.' : ` y ${esc(gives(s.crop, s.mins))} de ${CROPS[s.crop].n.toLowerCase()} se han echado a perder. Tus monedas y tu almacén siguen igual.`}</p><button class="btn go" data-a="again">Volver a plantar</button><button class="btn" data-a="home">Ir a la granja</button></div>`;
}

/* ---------- resumen: lo que ha pasado mientras estudiabas ---------- */
const EV = [
  ['leche', () => `${S.farmer.name} ha ordeñado a ${S.cow.name}.`, 6], ['mercader', () => 'Ha pasado un mercader y ha dejado propina.', 8],
  ['lluvia', () => 'Ha llovido y el huerto lo ha agradecido.', 4], ['arcoiris', () => 'Ha salido un arcoíris justo encima del granero.', 3],
  ['siesta', () => `${S.farmer.name} se ha echado una siesta. No se lo digas a nadie.`, 0], ['tejado', () => `${S.cow.name} se ha subido al granero. Nadie sabe cómo.`, 5],
  ['ovni', () => `Un ovni se ha llevado a ${S.cow.name} y la ha devuelto. No le ha gustado.`, 12], ['mimo', () => `${S.cow.name} está muy contenta hoy.`, 3], ['tesoro', () => `${S.farmer.name} ha desenterrado un cofre.`, 15],
  ['carrera', () => `${S.horse.name} se ha pasado el rato galopando por el prado.`, 6, 'caballo'], ['cuadra', () => `${S.goat.name} se ha subido al tejado de la cuadra.`, 5, 'cabra']
];
let film = null;
function win() {
  const s = S.session, n = s.demo ? 0 : gives(s.crop, s.mins), k = s.demo || s.mins >= 50 ? 4 : s.mins >= 25 ? 3 : 1;
  const evs = EV.filter(e => !e[3] || S.owned.includes(e[3])).sort(() => Math.random() - .5).slice(0, k), tip = s.demo ? 0 : evs.reduce((a, e) => a + e[2], 0);
  if (!s.demo) { S.rest[s.crop] = spare(s.crop, s.mins); add(s.crop, n); S.coins += tip; S.log.push({ d: day(), m: s.mins, c: s.crop }); if (S.log.length > 3000) S.log.shift(); }
  S.session = null; save(); awake(false); $('ask').hidden = $('focus').hidden = true;
  if (audio) { try { [660, 880, 1100].forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.value = .05; o.connect(g).connect(audio.destination); o.start(audio.currentTime + i * .16); o.stop(audio.currentTime + i * .16 + .14); }); } catch {} audio = null; }
  film = { s, n, tip, evs, i: -1, next: 0 }; $('film').hidden = false; step();
}
function step() {
  const f = film; if (!f || f.end) return; f.i++; f.t0 = performance.now(); f.next = f.t0 + 4600;
  if (f.i > f.evs.length) return finish();
  const last = f.i === f.evs.length, m = (f.s.mins || 50) * (f.i + 1) / (f.evs.length + 1) | 0, e = f.evs[f.i];
  f.fx = last ? 'cosecha' : e[0];
  $('film').innerHTML = `<div class="say"><small>${last ? 'Fin de la sesión' : `Minuto ${m}`}${!last && e[2] && !f.s.demo ? ` · +${e[2]} monedas` : ''}</small>${esc(last ? `¡A cosechar, ${S.farmer.name}!` : e[1]())}</div><button class="btn" data-a="skip">Saltar</button>`;
}
function finish() {
  const f = film; f.end = 1; f.fx = '';
  $('film').innerHTML = `<div class="done"><h2>${f.s.demo ? 'Así termina una sesión' : `¡${dur(f.s.mins)} hechos!`}</h2><canvas data-i="crop:${f.s.crop}"></canvas><p>${f.s.demo ? 'En una de verdad te llevarías aquí la cosecha.' : `<b>${f.n} de ${CROPS[f.s.crop].n.toLowerCase()}</b> al almacén${f.tip ? ` y <b>${f.tip} monedas</b> de propina` : ''}.`}</p><button class="btn go" data-a="home">Ir a la granja</button>${f.s.demo ? '' : '<button class="btn" data-a="again">Plantar otra vez</button>'}</div>`; icons($('film'));
}

/* ---------- acciones ---------- */
const readDraft = () => { if (draft && $('fname')) { draft.name = $('fname').value; draft.date = $('fdate').value; draft.hours = Math.max(1, Math.min(200, Math.round(+$('fhours').value) || 1)); } };
const A = {
  open: v => { pick = draft = null; per.off = 0; per.sel = ''; show(v, 1); }, close: () => { if (view === 'fair' && draft) { draft = null; show('fair', 1); } else show(''); },
  tab: v => { const [a, b] = v.split(':'); tab[a] = b; show(a, 1); }, toshop: v => { tab.shop = v === 'farmer' ? v : 'pets'; show('shop', 1); },
  copyout: async () => { const t = pack(); try { await navigator.clipboard.writeText(t); toast('Copiada. Pégala en Notas'); } catch { $('paste').value = t; $('paste').select(); toast('Selecciona el texto y cópialo'); } },
  copyin: () => { let d; try { d = unpack($('paste').value); } catch { return toast('Esa copia no es válida'); } ask('¿Recuperar esta partida?', `Tiene ${d.coins} monedas y ${d.log.length} sesiones. Sustituye a la que tienes ahora.`, 'Recuperar', () => { S = d; bgKey = bg2Key = ''; save(); show(''); toast('Partida recuperada'); }); },
  wipe: () => ask('¿Reiniciar estadísticas?', `Se borran ${S.log.length === 1 ? 'la sesión guardada' : `las ${S.log.length} sesiones guardadas`} y no se pueden recuperar. Tus monedas, animales y cosecha no cambian.`, 'Sí, reiniciar', () => { S.log = []; per = { k: per.k, off: 0, sel: '' }; save(); show('stats', 1); toast('Estadísticas a cero'); }),
  per: v => { per = { k: v, off: 0, sel: '' }; show('stats', 1); }, poff: v => { per.off = Math.min(0, per.off + +v); per.sel = ''; show('stats'); }, pday: v => { per.sel = v; show('stats'); },
  crop: v => { pick.crop = v; show('plant'); }, mins: v => { pick.mins = +v; show('plant'); }, min: v => { pick.mins = Math.max(10, Math.min(240, pick.mins + +v)); show('plant'); },
  start: () => start(), demo: () => start(true), quit: () => ask('¿Abandonar?', S.session?.demo ? 'La demo se corta aquí.' : 'Perderás toda la cosecha de esta sesión.', 'Sí, abandonar', () => S.session && lose(1), 'Sigo estudiando'),
  yes: () => { $('ask').hidden = true; askYes?.(); }, no: () => $('ask').hidden = true,
  skip: step, home: back, again: () => { back(); show('plant', 1); },
  sell: v => { const [c, q] = v.split(':'), n = q === 'all' ? inv(c) : Math.min(+q, inv(c)), p = price(c, n), go = () => { S.inv[c] -= n; S.coins += p; save(); show('store'); toast(`+${p} monedas`); }, need = S.fairs.some(f => (f.order[c] || 0) > (f.got[c] || 0)); need ? ask('La feria lo necesita', `Allí te pagan un 50 % más. ¿Vendes ${n} de ${CROPS[c].n.toLowerCase()} ahora por ${p} monedas?`, 'Vender ahora', go, 'Guardarlo') : go(); },
  buy: v => {
    const seed = v.startsWith('seed-') && v.slice(5), p = seed ? CROPS[seed].cost : v === 'plot' ? PLOT[S.plots] : ITEMS[v].p;
    if (S.coins < p) return toast(`Te faltan ${p - S.coins} monedas`);
    S.coins -= p; if (seed) S.crops.push(seed); else if (v === 'plot') S.plots++; else { S.owned.push(v); const i = ITEMS[v]; if (i.s) S[i.w][i.s] = val(v); }
    save(); show('shop'); toast(seed ? 'Ya puedes plantarlo' : v === 'plot' ? 'Huerto ampliado' : ITEMS[v].s ? 'Comprado y puesto' : ['sheep', 'goat', 'goat2', 'horse', 'horse2'].includes(ITEMS[v].pet) || v === 'estanque' ? 'Ya está en el prado' : 'Ya está en tu granja');
  },
  set: v => { const [k, x] = v.split(':'), o = S[tab.dress]; o[k] = typeof o[k] === 'number' ? +x : x; save(); show('dress'); },
  newfair: () => { draft = { name: '', date: day(new Date(Date.now() + 14 * 864e5)), hours: 20, order: order(20) }; show('fair', 1); },
  roll: () => { readDraft(); draft.order = order(draft.hours); show('fair'); },
  mkfair: () => { readDraft(); if (!draft.date || until(draft.date) < 1) return toast('Elige un día a partir de mañana'); S.fairs.push({ id: Date.now().toString(36), name: draft.name.trim() || 'Examen', date: draft.date, order: draft.order, got: {} }); S.fairs.sort((a, b) => a.date < b.date ? -1 : 1); draft = null; save(); show('fair', 1); },
  load: v => { const f = S.fairs.find(f => f.id === v); for (const k in f.order) { const n = Math.min(inv(k), f.order[k] - (f.got[k] || 0)); f.got[k] = (f.got[k] || 0) + n; S.inv[k] = inv(k) - n; } save(); show('fair'); toast('Carro cargado'); },
  claim: v => {
    const f = S.fairs.find(f => f.id === v); if (!f || until(f.date) > 0) return; const full = mins(f.got) >= mins(f.order); let m;
    if (full) { const r = reward(f), p = mins(f.order) >= 300 && PRIZES.find(k => !S.owned.includes(k)); S.coins += r; if (p) S.owned.push(p); m = `+${r} monedas${p ? ` y ${ITEMS[p].s ? 'un objeto nuevo en el vestidor' : 'un trofeo en la granja'}` : ''}`; }
    else { const r = Object.entries(f.got).reduce((a, [k, n]) => a + n * CROPS[k].val, 0); S.coins += r; m = r ? `No llenaste el carro. Lo vendes a precio normal: +${r}` : 'Feria cerrada'; }
    S.fairs = S.fairs.filter(x => x !== f); save(); show('fair', 1); toast(m);
  },
  delfair: v => ask('¿Quitar la feria?', 'Lo que haya en el carro vuelve a tu almacén.', 'Quitar', () => { const f = S.fairs.find(f => f.id === v); if (!f) return; for (const k in f.got) add(k, f.got[k]); S.fairs = S.fairs.filter(x => x !== f); save(); show('fair', 1); })
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v); });
document.addEventListener('change', e => {
  if (e.target.id === 'name') { S[tab.dress].name = e.target.value.trim() || fresh()[tab.dress].name; save(); }
  if (e.target.id === 'sound') pick.sound = e.target.checked;
  if (e.target.id === 'fhours') { readDraft(); draft.order = order(draft.hours); e.target.value = draft.hours; $('ord').innerHTML = ordHTML(draft.order); icons($('ord')); }
});
let zone = 0, cam = 0, swiped = 0, sx = null;
function goZone(z) { zone = z; $('go').textContent = z ? '‹ Granja' : 'Prado ›'; $('go').classList.toggle('l', !!z); }
A.zone = () => { show(''); goZone(zone ? 0 : 1); };
$('farm').addEventListener('pointerdown', e => { sx = e.clientX; });
$('farm').addEventListener('pointerup', e => { const d = e.clientX - (sx ?? e.clientX); sx = null; if (Math.abs(d) > 45 && !view && !S.session && !film) { swiped = Date.now(); goZone(d < 0 ? 1 : 0); } });
$('farm').addEventListener('click', e => { // tocar al granjero o a un animal abre su vestidor
  if (Date.now() - swiped < 400) return; if (view) return show(''); if (S.session || film) return;
  const b = $('farm').getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, y = (e.clientY - b.top) / b.height * $('farm').height, hit = (o, w, h) => x > o.x - 4 && x < o.x + w + 4 && y > o.y - h - 4 && y < o.y + 5;
  if (zone) { const k = Object.keys(pets).reverse().find(k => hit(pets[k], ...(k.startsWith('horse') ? [40, 36] : k === 'sheep' ? [22, 20] : [27, 25]))); if (k) { tab.dress = k; show('dress', 1); } return; }
  if (hit(fm, 20, 30)) { tab.dress = 'farmer'; show('dress', 1); } else if (hit(cw, 36, 28)) { tab.dress = 'cow'; show('dress', 1); } else if (S.owned.includes('gallina') && x < 48 && y > layout(cv.height).base + 2 && y < layout(cv.height).base + 28) { tab.dress = 'hens'; show('dress', 1); }
});

/* ---------- bucle de dibujo ---------- */
const cv = $('farm'), g = cv.getContext('2d'), fm = { x: 24, y: 200, tx: 24, ty: 200, w: 0 }, cw = { x: 90, y: 180, tx: 90, ty: 180, w: 0 };
const pets = {}, offA = document.createElement('canvas'), offB = document.createElement('canvas');
function herd(L, f, dt, q) { // los animales del prado pasean por sitios que no se pisan
  const bot = L.ft + L.rows * L.th, h = bot - L.base - 44, spot = { horse: [16, .32], horse2: [98, .2], goat: [70, .55], goat2: [22, .8], sheep: [80, .92] };
  for (const [k, [x, y]] of Object.entries(spot)) {
    if (!S.owned.includes(PETS[k])) { delete pets[k]; continue; }
    const Y = L.base + 44 + h * y; let p = pets[k] ||= { x, y: Y, tx: x, ty: Y, w: Math.random() * 5 }; p.air = 0; p.run = 0;
    if ((p.w -= dt) < 0) { p.w = 4 + Math.random() * 8; p.tx = x + Math.random() * 32 - 12; p.ty = Math.min(bot - 3, Y + Math.random() * 14 - 7); }
    if (f?.fx === 'carrera' && k === 'horse') { p.run = 1; p.tx = q % 3 < 1.5 ? 136 : 4; p.ty = L.base + 60; p.w = 1; }
    if (f?.fx === 'cuadra' && k === 'goat') { p.x = p.tx = 76; p.y = p.ty = L.base - 40; p.air = 1; p.w = 0; go(p, 0, 0); continue; }
    if (p.y < L.base + 20) { p.y = p.ty = Y; p.x = p.tx = x; }
    go(p, p.run ? 95 : k.startsWith('horse') ? 13 : 9, dt);
  }
}
const size = () => { for (const k in pets) delete pets[k]; const b = $('app').getBoundingClientRect(); cv.height = Math.max(270, Math.round(W * b.height / b.width)); fm.y = fm.ty = layout(cv.height).pb + 8; cw.y = cw.ty = layout(cv.height).pb - 16; };
const ro = new ResizeObserver(size); ro.observe($('app')); size();
const go = (o, sp, dt) => { const dx = o.tx - o.x, dy = o.ty - o.y, d = Math.hypot(dx, dy); o.walk = d > 1 && !calm; if (d <= 1 || calm) { o.x = o.tx; o.y = o.ty; return; } o.x += dx / d * Math.min(d, sp * dt); o.y += dy / d * Math.min(d, sp * dt); if (Math.abs(dx) > 1) o.flip = dx > 0; };
let prev = 0; if (!S.session) goZone(0);
function frame(now) {
  requestAnimationFrame(frame); const every = S.session ? 250 : calm ? 900 : 66; if (now - prev < every) return;
  const dt = Math.min(.3, (now - prev) / 1000); prev = now;
  const L = layout(cv.height), hr = new Date().getHours(), s = S.session, f = film; let st = { t: now, S, stage: 3, dark: 0, night: hr >= 21 || hr < 7, fm, cw }; cw.air = 0;
  if (s) { st.crop = s.crop; st.stage = Math.min(3, (Date.now() - s.start) / (s.end - s.start) * 4 | 0); st.dark = .84; st.night = true; fm.tx = 28; fm.ty = L.pb + 8; cw.tx = 100; cw.ty = L.pb - 16; }
  else if (f && !f.lost) {
    st.night = false; st.crop = f.s.crop; st.fx = f.fx; st.dark = f.i === 0 ? Math.max(0, .55 - (now - f.t0) / 5000) : 0;
    const q = (now - f.t0) / 1000; cw.tx = 95; cw.ty = L.pb - 16; fm.tx = 60; fm.ty = L.pb + 8;
    if (f.fx === 'leche') { fm.tx = 116; fm.ty = L.pb - 20; } if (f.fx === 'mercader') fm.tx = 74;
    if (f.fx === 'mimo') { fm.tx = 72; fm.ty = L.pb - 14; }
    if (f.fx === 'tejado') { cw.x = cw.tx = W - 46; cw.y = cw.ty = L.base - 44; cw.air = 1; }
    if (f.fx === 'ovni') { cw.x = cw.tx = 95; cw.y = cw.ty = L.pb - 16 - Math.max(0, Math.sin(q / 4.6 * Math.PI)) * 32; cw.air = 1; }
    if (f.fx === 'cosecha' || f.end) { st.cut = f.end ? 2 : q / 4; fm.tx = 20 + (q * 40) % 130; fm.ty = L.ft + 14 + Math.min(2, q / 1.4 | 0) * L.th; if (f.end) { fm.tx = 60; fm.ty = L.pb + 8; } }
    if (!f.end && now > f.next) step();
  } else {
    if (f?.lost) st.stage = 0;
    if ((fm.w -= dt) < 0) { fm.w = 3 + Math.random() * 6; const p = [[24, L.base + 14], [24, L.pb + 8], [80, L.pb + 8], [140, L.pb + 8], [54, L.pb + 8]][Math.random() * 5 | 0]; if (fm.y < L.pb && p[1] > L.pb) fm.tx = 24; else fm.tx = p[0]; fm.ty = p[1]; if (fm.ty < L.pb && fm.x > 34) { fm.tx = 24; fm.ty = L.pb + 8; } }
    if ((cw.w -= dt) < 0) { cw.w = 5 + Math.random() * 7; cw.tx = 62 + Math.random() * 68; cw.ty = L.pt + 32 + Math.random() * Math.max(2, L.pb - L.pt - 46); }
  }
  go(fm, f ? 60 : 16, dt); go(cw, f ? 50 : 8, dt);
  const q = f ? (now - f.t0) / 1000 : 0; herd(L, f && !f.lost ? f : null, dt, q); st.pets = pets;
  const meadow = f && !f.lost && !f.end && (f.fx === 'carrera' || f.fx === 'cuadra'), to = s || f ? +!!meadow : zone; cam = s || f || calm ? to : Math.abs(to - cam) < .02 ? to : cam + (to - cam) * Math.min(1, dt * 9);
  if (cam === 0) paint(g, cv.height, st); else if (cam === 1) paintMeadow(g, cv.height, st);
  else { for (const [c, fn] of [[offA, paint], [offB, paintMeadow]]) { c.width = W; c.height = cv.height; fn(c.getContext('2d'), cv.height, st); } const o = Math.round(cam * W); g.drawImage(offA, -o, 0); g.drawImage(offB, W - o, 0); }
}
document.querySelectorAll('.nav').forEach(icons); hud(); if (S.session) resume();
const boot = d => { if (d?.view && !S.session) { draft = d.draft; pick = d.pick; tab = d.tab || tab; show(d.view); } };
window.claude?.hot?.snapshot?.(() => { readDraft(); return { view, draft, pick, tab }; });
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
requestAnimationFrame(frame);
// Solo en la web propia: funciona sin conexión y pide al navegador que no borre la partida.
if (document.querySelector('link[rel=manifest]')) { navigator.serviceWorker?.register('sw.js').catch(() => {}); navigator.storage?.persist?.().catch(() => {}); }
}
