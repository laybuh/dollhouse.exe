export const GW = 36, GH = 68;

const OY = 6, BH = GH - OY;
const INK = '#0b0809';

const H = (hairStyle, hairLength = 'medium', bangs = false) => ({ hairStyle, hairLength, bangs });
export const HAIRS = [
  H('wavy'),
  H('curly', 'short'), H('curly'), H('curly', 'long'), H('curly', 'medium', true), H('curly', 'medium', 'light'), H('curly', 'short', 'light'), H('curlyhalfup'), H('curlylob'), H('bald', 'short'), H('curlybun'),
  H('coily', 'short'), H('coily'), H('coily', 'long'), H('coily', 'medium', 'side'), H('coily', 'short', 'light'), H('coily', 'medium', 'light'), H('coilyhalfup'), H('coily', 'short', 'side'), H('coilylob'), H('highpuff'),
  H('wavy', 'short'), H('wavy', 'short', true), H('wavy', 'long'), H('wavy', 'medium', true), H('wavy', 'medium', 'light'), H('wavy', 'long', true), H('wavy', 'long', 'light'), H('wavy', 'short', 'light'), H('wavy', 'long', 'side'), H('wavycurtain'), H('wavybun'), H('wavypony'),
  H('straight', 'short'), H('straight', 'short', true), H('straight'), H('straight', 'medium', true), H('straight', 'long'), H('straight', 'long', true), H('sleekbun'), H('ponytail'), H('pigtails'),
  H('pixie', 'short'), H('crop', 'short'), H('wavycrop', 'short'), H('wavyswept', 'short'), H('curlytop', 'short'), H('curlycrop', 'short'), H('coilyfade', 'short'), H('mullet', 'short'),
  H('puffs', 'short'), H('puffs'), H('puffs', 'long'),
  H('twists', 'short'), H('twists'), H('twists', 'long'), H('twists', 'long', true), H('twistbun'),
  H('braids', 'short'), H('braids'), H('braids', 'long'), H('braids', 'long', true), H('braidbun'),
  H('locs', 'short'), H('locs'), H('locs', 'long'), H('locs', 'long', true), H('locbun'),
  H('curly', 'short', 'side'), H('curlypony'), H('curlypigtails'), H('coily', 'long', 'side'), H('coilypuff'), H('curly', 'long', 'side'), H('curly', 'long', 'light'),
  H('halfup'), H('sidepart'), H('curtainbangs'), H('wavyhalfup'), H('wavylob')
];

const HIJAB_KINDS = ['wrap', 'amira', 'long'];
const HATS = ['beanie', 'beret', 'bucket', 'cap', 'sunhat', 'bandana'];
export const HIJABS = ['none', ...HIJAB_KINDS, ...HATS];
export const isHijab = (key) => HIJAB_KINDS.includes(key);

const TOP_SLEEVE = { tee: 'short', crop: 'short', tank: 'none', longsleeve: 'long', button: 'long', turtleneck: 'long', hoodie: 'long', tunic: 'long' };
const DRESS_SLEEVE = { sundress: 'none', babydoll: 'puff', slip: 'none', bodycon: 'none', long: 'long', abaya: 'bell' };
export const TOPS = Object.keys(TOP_SLEEVE);
export const BOTTOMS = ['pleated', 'mini', 'midi', 'maxi', 'pants', 'wideleg', 'shorts'];
export const DRESSES = ['none', ...Object.keys(DRESS_SLEEVE)];

export const BODIES = ['petite', 'slim', 'curvy', 'midsize', 'plus', 'plus2', 'plus3', 'plus4'];
export const FULLNESS = ['thin', 'medium', 'full', 'fuller', 'fullest'];
export const NECKS = ['slim', 'medium', 'thick', 'thicker'];
export const SHOES = ['boots', 'sneakers', 'maryjanes', 'kneeboots', 'sandals'];

export const DEFAULT_LOOK = {
  body: 'curvy', shoe: 'boots', socksOn: true, fullness: 'medium', neck: 'slim', blushOn: false, linerOn: false, liner: '#5a2a1e',
  hairStyle: 'wavy', hairLength: 'medium', bangs: false, hijab: 'none',
  top: 'tee', bottom: 'pleated', dress: 'none',
  skin: '#c19f77', hair: '#2a1f21', hijabColor: '#141114', lips: '#8b4a2f', blush: '#c09370',
  brows: '#3a2420', eyes: '#4a2f2c',
  topColor: '#2a232f', bottomColor: '#1f1a24', dressColor: '#2a232f', socks: '#1f1a24', shoes: '#15111a'
};

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const target = amt < 0 ? 0 : 255, k = Math.abs(amt);
  return '#' + [n >> 16, (n >> 8) & 255, n & 255]
    .map(v => Math.round(v + (target - v) * k).toString(16).padStart(2, '0')).join('');
}

function tint(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  return '#' + [n >> 16, (n >> 8) & 255, n & 255]
    .map(v => Math.min(255, Math.round(v * f + 8)).toString(16).padStart(2, '0')).join('');
}

function mix(a, b, t) {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

const tone = (hex) => ({ c: hex, sh: shade(hex, -0.4), hi: shade(hex, 0.15) });

export const ART_COLORS = {
  '#c19f77': 'skin', '#aa8c69': 'skinSh', '#e0ba8d': 'skinHi', '#836c51': 'nose', '#c8907a': 'blush',
  '#8b4a2f': 'lip', '#5a2a1e': 'liner', '#773d28': 'lipEdge',
  '#2a1f21': 'hair', '#1b1415': 'hairSh', '#453538': 'hairHi', '#3b2e30': 'hairMid', '#3a2420': 'brow',
  '#4a2f2c': 'iris', '#e5e5f2': 'white', '#ffffff': 'shine', '#0b0809': 'ink', '#15111a': 'shoe',
  '#2a232f': 'Tc', '#19151c': 'Tsh', '#4a444e': 'Thi', '#1f1a24': 'Bc', '#131016': 'Bsh', '#413c45': 'Bhi', '#1a161e': 'Bmix',
  '#3a2a3c': 'Dc', '#231924': 'Dsh', '#584a59': 'Dhi', '#2b2232': 'Kc', '#1c171d': 'Wc', '#110e11': 'Wsh', '#3e3a3f': 'Whi'
};

let ART = {};
export function setDollArt(layers) {
  ART = {};
  for (const [name, roles] of Object.entries(layers)) {
    const list = [];
    roles.forEach((r, i) => { if (r) list.push([Math.floor(i / GW), i % GW, r]); });
    ART[name] = { roles, list };
  }
}

const UPDOS = ['curlybun', 'highpuff', 'sleekbun', 'ponytail', 'wavybun', 'wavypony', 'pigtails', 'curlypony', 'curlypigtails', 'coilypuff', 'braidbun', 'locbun', 'twistbun', 'puffs'];
const HAT_TUCK = { beanie: 7, beret: 5, bucket: 7, cap: 7, sunhat: 7, bandana: 8 };
const HAIRISH = ['hair', 'hairSh', 'hairHi', 'hairMid'];
const bangsName = (b) => b === true ? 'full' : b || 'none';

export function buildDoll(look, blink = false) {
  const g = Array.from({ length: GH }, () => Array(GW).fill(null));
  const at = (name, row, col) => ART[name]?.roles[row * GW + col] || null;
  const lay = (name, keep = () => true, remap = (r) => r) => {
    const l = ART[name];
    if (l) for (const [row, col, r] of l.list) if (keep(row, col)) g[row][col] = remap(r);
  };

  const kind = isHijab(look.hijab) ? look.hijab : null;
  const hat = HATS.includes(look.hijab) ? look.hijab : null;
  const fullness = FULLNESS.includes(look.fullness) ? look.fullness : 'medium';
  const style = HAIRS.some(h => h.hairStyle === look.hairStyle) ? look.hairStyle : 'wavy';
  const first = HAIRS.find(h => h.hairStyle === style);
  const hairKey = ART[`hair/${style}-${look.hairLength}`] ? `hair/${style}-${look.hairLength}` : `hair/${style}-${first.hairLength}`;
  const bangsKey = kind ? `hijab/${kind}-${fullness}-bangs`
    : ART[`bangs/${style}-${bangsName(look.bangs)}`] ? `bangs/${style}-${bangsName(look.bangs)}` : `bangs/${style}-${bangsName(first.bangs)}`;

  const dress = DRESS_SLEEVE[look.dress] ? look.dress : null;
  const top = dress ? null : (TOP_SLEEVE[look.top] ? look.top : 'tee');
  const bottom = dress ? null : (BOTTOMS.includes(look.bottom) ? look.bottom : 'pleated');
  const sleeve = dress ? DRESS_SLEEVE[dress] : TOP_SLEEVE[top];
  const legsCovered = dress ? dress === 'long' || dress === 'abaya' : ['pants', 'wideleg', 'maxi'].includes(bottom);
  const shoe = SHOES.includes(look.shoe) ? look.shoe : 'boots';
  const neck = NECKS.includes(look.neck) ? look.neck : 'slim';

  lay(kind ? `hijab/${kind}-${fullness}-back` : hairKey);
  lay('body/legs');
  if (look.socksOn !== false && shoe !== 'kneeboots') lay('body/socks');
  lay(`shoes/${shoe}`);
  if (!legsCovered) lay('body/thighs');
  if (top === 'hoodie') lay('tops/hoodie-hood');
  lay(`body/neck-${neck}`);
  lay('body/torso');
  if (bottom) lay(`bottoms/${bottom}`);
  lay(dress ? `dresses/${dress}` : `tops/${top}`);
  lay(`sleeves/${sleeve}`, undefined, dress ? (r) => r.replace(/^T/, 'D') : undefined);
  if (dress !== 'abaya' && dress !== 'babydoll') for (let row = 33 + OY; row <= 36 + OY; row++) { g[row][11] = null; g[row][24] = null; }
  if (kind) lay(`hijab/${kind}-${fullness}-front`);
  lay(sleeve === 'long' || sleeve === 'bell' ? 'body/hands' : 'body/arms');
  if (!kind) lay(hairKey.replace('hair/', 'strands/'));

  const face = `face/face-${fullness}`;
  const bang = (row, col) => !!at(bangsKey, row, col);
  lay(face);
  lay(bangsKey, (row, col) => !!at(face, row, col));
  if (!kind) lay('face/chin');
  lay('face/brow-left');
  if (!bang(10 + OY, 23)) lay('face/brow-right');
  lay(blink ? 'face/eyes-blink' : 'face/eyes-open', (row, col) => !bang(row, col));
  if (!blink) lay('face/lashes');
  if (look.blushOn) lay('face/blush');
  lay('face/nose');
  lay('face/lips');
  if (look.linerOn) lay('face/liner');

  if (hat) {
    const tuck = HAT_TUCK[hat] + OY;
    for (let row = 0; row <= tuck; row++) for (let col = 0; col < GW; col++) if (HAIRISH.includes(g[row][col])) g[row][col] = null;
    if (UPDOS.includes(style)) for (let row = tuck; row <= 14 + OY; row++) for (let col = 0; col < GW; col++)
      if ((col < 8 || col > 27) && HAIRISH.includes(g[row][col])) g[row][col] = null;
    lay(`hats/${hat}`);
  }

  const widen = (row, col, n, left) => row.map((v, x) => left
    ? (x <= col - n ? row[x + n] : x <= col ? row[col] : v)
    : (x >= col + n ? row[x - n] : x >= col ? row[col] : v));
  const narrow = (row, col, n, left) => row.map((v, x) => left
    ? (x > col ? v : x < n ? null : row[x - n])
    : (x < col ? v : x > GW - 1 - n ? null : row[x + n]));
  const spread = { petite: -2, slim: -1, curvy: 0, midsize: 1, plus: 2, plus2: 3, plus3: 4, plus4: 5 }[look.body] || 0;
  const arms = spread >= 4 ? 2 : spread >= 2 ? 1 : 0;
  const hips = spread >= 5 ? 3 : spread >= 4 ? 2 : spread >= 3 ? 1 : 0;
  for (let yy = 26; yy < BH; yy++) {
    let row = g[yy + OY];
    if (spread > 0) {
      row = widen(widen(row, 14, spread, true), 21, spread, false);
      if (arms && yy <= 40) row = widen(widen(row, 9 - spread, arms, true), 26 + spread, arms, false);
      const h = yy >= 41 && yy <= 52 ? (yy < 43 || yy > 50 ? Math.min(1, hips) : hips) : 0;
      if (h) row = widen(widen(row, 14, h, true), 21, h, false);
    } else if (spread < 0) {
      row = narrow(narrow(row, 14, -spread, true), 21, -spread, false);
    }
    g[yy + OY] = row;
  }

  const out = [];
  for (let yy = 0; yy < GH; yy++) for (let xx = 0; xx < GW; xx++) if (g[yy][xx]) {
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
      const nx = xx + dx, ny = yy + dy;
      if (nx >= 0 && nx < GW && ny >= 0 && ny < GH && !g[ny][nx]) out.push([nx, ny]);
    });
  }
  out.forEach(([xx, yy]) => { g[yy][xx] = 'ink'; });

  const base = kind ? look.hijabColor || DEFAULT_LOOK.hijabColor : look.hair;
  const T = tone(look.topColor), B = tone(look.bottomColor), D = tone(look.dressColor || look.topColor), K = tone(look.socks || look.bottomColor), W = tone(look.hijabColor || DEFAULT_LOOK.hijabColor);
  const colors = {
    skin: look.skin, skinSh: shade(look.skin, -0.12), skinHi: tint(look.skin, 1.12), nose: shade(look.skin, -0.32), blush: look.blush,
    lip: look.lips, liner: look.liner, lipEdge: look.linerOn ? mix(look.lips, look.liner, 0.4) : null,
    hair: base, hairSh: shade(base, -0.35), hairHi: tint(base, 1.45), hairMid: tint(base, 1.22), brow: look.brows || shade(look.hair, 0.1),
    iris: look.eyes || '#4a2f2c', white: '#e5e5f2', shine: '#ffffff', ink: INK, shoe: look.shoes,
    Tc: T.c, Tsh: T.sh, Thi: T.hi, Bc: B.c, Bsh: B.sh, Bhi: B.hi, Bmix: mix(B.c, B.sh, 0.45),
    Dc: D.c, Dsh: D.sh, Dhi: D.hi, Kc: K.c, Wc: W.c, Wsh: W.sh, Whi: W.hi
  };
  return g.map(row => row.map(r => (r ? colors[r] : null)));
}

export function drawDoll(ctx, grid, ox, oy, scale) {
  for (let yy = 0; yy < GH; yy++) for (let xx = 0; xx < GW; xx++) {
    if (grid[yy][xx]) { ctx.fillStyle = grid[yy][xx]; ctx.fillRect(ox + xx * scale, oy + yy * scale, scale, scale); }
  }
}
