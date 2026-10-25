import { GW, GH, DEFAULT_LOOK, buildDoll, shade } from './girl';

const ART = import.meta.glob('./assets/room/*.png', { eager: true, query: '?url', import: 'default' });
const PLACE = {
  'painting-frame': [77, 49], 'painting-heart': [86, 55], window: [148, 23], bed: [58, 110], rug: [144, 163], nightstand: [168, 130],
  'lamp-on': [178, 105], 'lamp-off': [178, 105], 'mirror-1': [231, 108], 'mirror-2': [233, 110], 'mirror-3': [235, 112], mirror: [228, 127], dresser: [286, 128]
};
const FURN = { '#2c262f': 'mid', '#221c25': 'dark', '#171219': 'darker', '#35303a': 'top', '#3a3340': 'edge', '#4a4350': 'hi', '#25202a': 'low', '#2a242d': 'soft' };
const BEDDING = { '#cf7a93': 'pink', '#e08fa5': 'pinkL', '#a85a78': 'pinkD' };
const ROLES = {
  'painting-frame': { '#a85a78': 'pinkD', '#cf7a93': 'pink' },
  'painting-heart': { '#ff8fb8': 'heart0', '#f27aa4': 'heart1', '#e0668f': 'heart2', '#ffd0e0': 'heartHi' },
  window: { '#a85a78': 'pinkD' },
  bed: { ...FURN, ...BEDDING },
  rug: { '#cf7a93': 'rug' },
  nightstand: FURN,
  'lamp-on': { ...FURN, '#ff9fd0': 'lamp' },
  'lamp-off': FURN,
  'mirror-1': FURN, 'mirror-2': FURN, 'mirror-3': { '#c98a9d': 'glass' },
  mirror: { ...FURN, '#e3aab9': 'glassHi' },
  dresser: FURN
};

export const DEFAULT_ROOM = { wall: '#9c5c7e', floor: '#1b131f', bed: '#cf7a93', rug: '#cf7a93', furniture: '#2c262f', mirror: '#c98a9d', lamp: '#ff9fd0', heart: '#f27aa4', computer: '#cf7a93', sign: '#ff4fae', signText: 'dollie.exe' };

export function startRoom(cv, grainCv) {
  const W = 407, H = 204, VX = 24;
  const x = cv.getContext('2d');

  const P = { floor: '#1b131f', trim: '#9b5a8c', pink: '#cf7a93', pinkL: '#e08fa5', pinkD: '#a85a78', win: '#e8a64a' };

  const R = (px, py, w, h, col) => { x.fillStyle = col; x.fillRect(px, py, w, h); };
  const dot = (px, py, col) => R(px, py, 1, 1, col);

  const winStars = [[158,38],[167,41],[176,37],[192,40],[200,37],[214,41],[162,44],[183,43]];
  const winDots = [[154,60,3.0783327785685346,1],[156,66,2.0123176667896647,1],[156,69,0.9154391525850814,0],[158,60,1.7692404099596852,1],[160,60,1.640945069324665,0],[160,66,1.157699400166841,1],[160,69,2.192780670799679,0],[162,69,2.4337300865136693,0],[168,65,5.438968704752144,0],[174,58,4.249390535172722,0],[174,64,1.9835990117786446,0],[176,58,4.915122650058532,0],[176,61,0.9214296009956997,0],[176,67,3.7941848942051566,0],[178,61,5.531225524624449,1],[180,61,0.06291960275867935,0],[180,64,0.00950205512787311,0],[180,67,4.446893328077576,0],[184,66,5.365663725587383,0],[188,66,5.400317058619259,0],[192,66,1.3366605347658789,0],[196,67,0.6618381732431418,1],[196,70,4.127170710883648,1],[198,61,5.298814077535092,1],[200,61,1.4892822036004076,1],[200,67,1.4084863035979152,0],[202,64,3.729065826967855,1],[202,67,4.351195127866788,0],[202,70,1.8702869573004017,1],[211,70,2.6800140778906707,0],[217,68,1.7930177989383314,0],[219,65,4.337582282879195,0],[219,68,3.9574329163680937,0]];
  const antennas = [[178,52],[159,54],[200,55],[189,60]];

  const pics = {};
  const art = {};
  Object.entries(ART).forEach(([file, url]) => {
    const img = new Image();
    img.onload = () => { pics[file.replace('./assets/room/', '').replace('.png', '')] = img; paint(); };
    img.src = url;
  });
  const hexRgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  function paint() {
    const now = palette();
    Object.entries(pics).forEach(([name, img]) => {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const cx = c.getContext('2d', { willReadFrequently: true });
      cx.drawImage(img, 0, 0);
      const data = cx.getImageData(0, 0, c.width, c.height), d = data.data, roles = ROLES[name] || {};
      for (let i = 0; i < d.length; i += 4) {
        if (!d[i + 3]) continue;
        const role = roles['#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join('')];
        if (role) [d[i], d[i + 1], d[i + 2]] = hexRgb(now[role]);
      }
      cx.putImageData(data, 0, 0);
      art[name] = c;
    });
  }
  const pic = (name) => { if (art[name]) x.drawImage(art[name], PLACE[name][0], PLACE[name][1]); };

  let lampOn = true, lampLevel = 1, t = 0;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let wallT = -1;

  const WALL_W = 375, WALL_H = 162;
  const wallImg = x.createImageData(WALL_W, WALL_H);
  const wallR = new Float32Array(WALL_W * WALL_H), wallA = new Float32Array(WALL_W * WALL_H);
  const HCX = 275 - 24, HCY = 40, HUNIT = 34;
  for (let j = 0; j < WALL_H; j++) for (let i = 0; i < WALL_W; i++) {
    const dx = i - HCX, dy = j - HCY;
    const th = Math.atan2(-dy, dx);
    const s = Math.sin(th);
    const rh = Math.max(0.35, 2 - 2 * s + s * Math.sqrt(Math.abs(Math.cos(th))) / (s + 1.4));
    wallR[j * WALL_W + i] = Math.sqrt(dx * dx + dy * dy) / (rh * HUNIT);
    wallA[j * WALL_W + i] = th;
  }
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  let SMOKE = [[26, 15, 32], [44, 25, 48], [74, 40, 66], [112, 62, 94], [156, 92, 126]];
  let RUG = P.pink;
  const F = { mid: '#2c262f', dark: '#221c25', darker: '#171219', top: '#35303a', edge: '#3a3340', hi: '#4a4350', low: '#25202a', soft: '#2a242d' };
  const HEART0 = ['#ff8fb8', '#f27aa4', '#e0668f'], HEART_HI0 = '#ffd0e0', HEART_GLOW0 = '255,110,160';
  const CP0 = { b: '#cf7a93', l: '#e08fa5', d: '#a85a78', p1: '#d99aae', p2: '#e6b0c0', p3: '#f0ccd7' };
  let HEART = HEART0, HEART_HI = HEART_HI0, HEART_GLOW = HEART_GLOW0, CP = CP0;
  let GLASS = '#c98a9d', GLASS_HI = '#e3aab9', LAMP = '#ff9fd0', LAMP_RGB = '255,113,206', GLOW_RGB = '255,110,140', SHELF_RGB = '207,122,147';
  const PURPLE = [[24, 15, 36], [40, 26, 62], [66, 42, 104], [102, 70, 152], [140, 104, 190]];
  function drawSmokeWall() {
    const tt = still ? 0 : t;
    if (wallT >= 0 && (still || tt - wallT < 0.12)) {
      x.putImageData(wallImg, 0, 0);
      return;
    }
    wallT = tt;
    const d = wallImg.data, LV = 10;
    for (let j = 0; j < WALL_H; j++) {
      const fade = 1 - 0.18 * (j / WALL_H), vy = j * 0.03;
      const wv = Math.sin(vy * 1.4 + tt * 0.3) * 0.9;
      for (let i = 0; i < WALL_W; i++) {
        const idx = j * WALL_W + i, rho = wallR[idx], th = wallA[idx], ux = i * 0.03;
        const warp = wv + Math.sin(ux * 1.7 - tt * 0.22) * 0.8;
        const ph = rho * 4.6 - tt * 0.45 + th + warp * 0.7;
        const ph2 = rho * 7.4 - tt * 0.3 + 2 * th + 1.3 + warp * 0.9;
        const f = Math.sin(ph) + 0.45 * Math.sin(ph2);
        let n = Math.pow(Math.min(1, Math.max(0, f / 2.9 + 0.5)), 1.5) * fade;
        n += 0.2 * Math.max(0, 1 - rho) * fade;
        const hd = (rho - (1 + 0.015 * Math.sin(tt * 1.2))) / 0.05;
        n += 0.45 * Math.exp(-hd * hd) * fade;
        n = Math.min(1, Math.floor(Math.min(1, n) * 0.68 * LV + BAYER[(j & 3) * 4 + (i & 3)] / 16) / LV);
        const pos = n * (SMOKE.length - 1), k = Math.min(SMOKE.length - 2, Math.floor(pos)), m = pos - k;
        const c0 = SMOKE[k], c1 = SMOKE[k + 1], p0 = PURPLE[k], p1 = PURPLE[k + 1], o = idx * 4;
        const pm = Math.pow(Math.max(0, Math.sin(rho * 3.3 + tt * 0.25 - th + ux * 0.6)), 3) * 0.26;
        d[o] = (c0[0] + (c1[0] - c0[0]) * m) * (1 - pm) + (p0[0] + (p1[0] - p0[0]) * m) * pm;
        d[o + 1] = (c0[1] + (c1[1] - c0[1]) * m) * (1 - pm) + (p0[1] + (p1[1] - p0[1]) * m) * pm;
        d[o + 2] = (c0[2] + (c1[2] - c0[2]) * m) * (1 - pm) + (p0[2] + (p1[2] - p0[2]) * m) * pm;
        d[o + 3] = 255;
      }
    }
    x.putImageData(wallImg, 0, 0);
  }

  function wall() {
    drawSmokeWall();
    R(0, 0, 24, H, '#0b080d');
    R(24, 162, 375, 34, P.floor);
    R(24, 162, 375, 1, P.trim);
    R(25, 196, 375, 1, P.trim);
    R(399, 0, 1, 197, P.trim);
  }

  function palette() {
    return { ...F, pink: P.pink, pinkL: P.pinkL, pinkD: P.pinkD, rug: RUG, heart0: HEART[0], heart1: HEART[1], heart2: HEART[2], heartHi: HEART_HI, lamp: LAMP, glass: GLASS, glassHi: GLASS_HI };
  }

  function painting() {
    pic('painting-frame');
    x.save(); x.translate(18, 0);
    x.globalCompositeOperation = 'lighter';
    const hg = x.createRadialGradient(77, 62, 2, 77, 62, 16);
    hg.addColorStop(0, `rgba(${HEART_GLOW},.22)`); hg.addColorStop(1, `rgba(${HEART_GLOW},0)`);
    x.fillStyle = hg; x.fillRect(61, 51, 32, 23);
    x.restore();
    pic('painting-heart');
    R(79, 51, 32, 1, 'rgba(0,0,0,.25)');
  }

  function windowScene() {
    pic('window');
    if (!art.window) return;
    winStars.forEach(([sx, sy], i) => { x.globalAlpha = .4 + .6 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.7)); dot(sx, sy, '#e3d6f7'); });
    antennas.forEach(([ax, ay]) => { x.globalAlpha = .45 + .55 * (0.5 + 0.5 * Math.sin(t * 1.4 + ax)); dot(ax, ay, '#ff71ce'); });
    x.globalAlpha = 1;
    winDots.forEach(([wx, wy, ph, kind]) => { if (Math.sin(t * .6 + ph * 3) > -0.85) dot(wx, wy, kind ? P.win : '#ff9fc5'); });
  }

  function lamp() {
    if (lampOn) {
      x.save(); x.translate(8, 0);
      x.globalCompositeOperation = 'lighter';
      const g = x.createRadialGradient(180, 115, 2, 180, 115, 18);
      g.addColorStop(0, `rgba(${LAMP_RGB},.35)`); g.addColorStop(1, `rgba(${LAMP_RGB},0)`);
      x.fillStyle = g; x.fillRect(160, 95, 40, 40);
      x.restore();
    }
    pic(lampOn ? 'lamp-on' : 'lamp-off');
  }

  function mirror() {
    pic('mirror-1'); pic('mirror-2'); pic('mirror-3'); pic('mirror');
  }

  function dresser() {
    x.globalAlpha = .75; R(289, 132, 81, 1, `rgb(${SHELF_RGB})`); x.globalAlpha = 1;
    x.globalCompositeOperation = 'lighter';
    const dg = x.createLinearGradient(0, 133, 0, 142);
    dg.addColorStop(0, `rgba(${SHELF_RGB},.14)`); dg.addColorStop(1, `rgba(${SHELF_RGB},0)`);
    x.fillStyle = dg; x.fillRect(289, 133, 81, 9);
    x.globalCompositeOperation = 'source-over';
    pic('dresser');
    const OX = 309, OY = 103;
    const L = (lx, ly, w, h, col) => R(OX + lx, OY + ly, w, h, col);
    const LD = (lx, ly, col) => dot(OX + lx, OY + ly, col);
    R(307, 101, 45, 26, '#0a070c');
    R(307, 101, 45, 1, F.edge);

    for (let ly = 3; ly < 21; ly++) {
      const k = (ly - 3) / 17;
      L(0, ly, 41, 1, `rgb(${Math.round(16 + 34 * k)},${Math.round(9 + 8 * k)},${Math.round(22 + 16 * k)})`);
    }
    const bloom = (bx, by, br, al, col) => {
      x.globalAlpha = al;
      for (let ly = Math.max(3, by - br); ly <= Math.min(20, by + br); ly++)
        for (let lx = Math.max(0, bx - br); lx <= Math.min(40, bx + br); lx++)
          if ((lx - bx) ** 2 + (ly - by) ** 2 <= br * br) LD(lx, ly, col);
      x.globalAlpha = 1;
    };
    bloom(20, 24, 14, .22, CP.b); bloom(20, 24, 9, .22, CP.b); bloom(38, 4, 6, .12, CP.b);
    LD(5, 17, CP.p1);

    L(0, 0, 41, 2, '#08060a'); L(0, 2, 41, 1, CP.b);
    LD(1, 0, CP.b); LD(3, 0, CP.b); L(1, 1, 3, 1, CP.b);
    L(6, 1, 3, 1, CP.p1); L(10, 1, 4, 1, CP.p1); L(15, 1, 3, 1, CP.p1); L(19, 1, 3, 1, CP.p1);
    L(33, 0, 4, 2, CP.b); LD(37, 0, CP.b); L(38, 1, 2, 1, CP.p3);

    L(2, 4, 5, 4, CP.b); L(2, 4, 2, 1, CP.l); L(2, 5, 5, 1, CP.p2); L(2, 8, 5, 1, CP.p1);
    L(2, 10, 4, 5, CP.b); L(3, 11, 2, 3, '#140e18'); LD(3, 12, CP.l); L(2, 15, 5, 1, CP.p1);
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++)
      if (dx * dx + dy * dy <= 9.5 && (dx - 2) ** 2 + (dy + 1) ** 2 > 6) LD(37 + dx, 9 + dy, '#efe2fa');

    x.globalAlpha = .55; L(13, 5, 21, 11, '#000000'); x.globalAlpha = 1;
    L(12, 4, 21, 2, CP.b); L(12, 5, 21, 1, CP.d);
    LD(13, 4, '#08060a'); LD(15, 4, CP.p3); LD(17, 4, CP.p1); L(22, 4, 8, 1, CP.p3);
    L(12, 6, 21, 9, '#140e18');
    L(14, 13, 9, 1, '#3a2536');
    for (let i = 0; i < 5; i++) {
      const h = 2 + Math.round(2 + 2 * Math.sin(t * 0.5 + i * 1.3));
      L(14 + i * 2, 13 - h, 1, h, i % 2 ? CP.p1 : CP.b);
    }
    L(14, 14, 9, 1, '#47303f');
    L(25, 7, 5, 5, '#2a1a2c');
    LD(26, 8, CP.b); LD(28, 8, CP.b); L(26, 9, 3, 1, CP.b); LD(27, 10, CP.b);
    for (let i = 0; i < 2; i++) { const h = 1 + Math.floor(1.5 + 1.5 * Math.sin(t * 1.3 + i * 1.7)); L(31 + i, 11 - h, 1, h, CP.l); }
    L(24, 13, 8, 1, '#3a2536');
    L(24, 13, 1 + Math.floor(((t * 0.4) % 1) * 7), 1, CP.b);
    L(24, 14, 5, 1, '#5a3a50');

    x.globalAlpha = .55; L(9, 14, 15, 7, '#000000'); x.globalAlpha = 1;
    L(8, 13, 16, 2, CP.l); L(8, 14, 16, 1, CP.d);
    LD(9, 13, '#08060a'); L(11, 13, 5, 1, CP.p3); LD(22, 13, '#08060a');
    L(8, 15, 16, 6, '#140e18');
    L(10, 16, 10, 1, '#5a3a50'); L(10, 18, 6, 1, '#3a2536');
    if (Math.floor(t * 2) % 2) LD(17, 18, CP.l);

    R(303, 127, 53, 1, F.hi);
    R(325, 127, 9, 1, F.mid);
    x.globalCompositeOperation = 'lighter';
    const lg = x.createRadialGradient(329, 114, 2, 329, 114, 34);
    lg.addColorStop(0, `rgba(${SHELF_RGB},.10)`); lg.addColorStop(1, `rgba(${SHELF_RGB},0)`);
    x.fillStyle = lg; x.fillRect(290, 80, 80, 60);
    x.globalCompositeOperation = 'source-over';
  }

  let look = DEFAULT_LOOK, girlGrids = {};
  const girlGrid = (blink) => {
    const k = blink ? 1 : 0;
    if (!girlGrids[k]) girlGrids[k] = buildDoll(look, blink);
    return girlGrids[k];
  };

  let girlHopT = -10;
  const GIRL_X = 78, GIRL_Y = 126;
  function girl() {
    const hopAge = t - girlHopT;
    const hop = hopAge >= 0 && hopAge < 0.5 ? Math.round(5 * Math.sin(hopAge / 0.5 * Math.PI)) : 0;
    const gx = GIRL_X, gy = GIRL_Y - hop;

    x.fillStyle = 'rgba(8,3,12,.35)';
    x.fillRect(gx + 9, GIRL_Y + 63, 18, 1); x.fillRect(gx + 11, GIRL_Y + 64, 14, 1);
    const g = girlGrid((t % 4.6) < 0.15);
    for (let yy = 0; yy < GH; yy++) for (let xx = 0; xx < GW; xx++) {
      if (g[yy][xx]) { x.fillStyle = g[yy][xx]; x.fillRect(gx + xx, gy + yy, 1, 1); }
    }
    if (hopAge >= 0 && hopAge < 1.4) {
      x.globalAlpha = 1 - hopAge / 1.4;
      const hy = Math.round(gy - 8 - hopAge * 8);
      [[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([hx, hyy]) => dot(gx + 15 + hx, hy + hyy, '#e08fa5'));
      x.globalAlpha = 1;
    }
  }

  function lighting() {
    let g;

    if (lampLevel > 0.02) {
      x.globalCompositeOperation = 'lighter';
      g = x.createRadialGradient(186, 124, 2, 186, 124, 62);
      g.addColorStop(0, `rgba(${GLOW_RGB},${.30 * lampLevel})`);
      g.addColorStop(1, `rgba(${GLOW_RGB},0)`);
      x.fillStyle = g; x.fillRect(118, 70, 140, 120);
      x.globalCompositeOperation = 'source-over';
    }
    x.fillStyle = `rgba(8,3,12,${.38 * (1 - lampLevel)})`;
    x.fillRect(0, 0, W, H);
  }

  let last = 0, raf = 0;
  function frame(ms) {
    raf = requestAnimationFrame(frame);
    if (ms - last < 66) return;
    last = ms; t = ms / 1000;
    lampLevel += ((lampOn ? 1 : 0) - lampLevel) * 0.25;

    x.setTransform(1, 0, 0, 1, -VX, 0);
    x.clearRect(0, 0, W, H);
    wall();
    painting();
    windowScene();
    pic('bed');
    pic('rug');
    pic('nightstand');
    lamp();
    mirror();
    dresser();
    lighting();
    girl();
  }
  raf = requestAnimationFrame(frame);

  const onClick = (e) => {
    const r = cv.getBoundingClientRect();
    const px = VX + (e.clientX - r.left) / r.width * cv.width;
    const py = (e.clientY - r.top) / r.height * cv.height;
    if (px >= GIRL_X + 4 && px <= GIRL_X + 33 && py >= GIRL_Y && py <= GIRL_Y + 64) {
      girlHopT = t;
    } else if (px >= 175 && px <= 197 && py >= 104 && py <= 132) {
      lampOn = !lampOn;
    }
  };
  cv.addEventListener('click', onClick);

  const gc = grainCv.getContext('2d');
  const img = gc.createImageData(grainCv.width, grainCv.height);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i+1] = img.data[i+2] = v;
    img.data[i+3] = Math.random() < .5 ? 255 : 0;
  }
  gc.putImageData(img, 0, 0);

  return {
    setColors(room) {
      const n = parseInt(room.wall.slice(1), 16), rgb = [n >> 16, (n >> 8) & 255, n & 255];
      SMOKE = [0.17, 0.29, 0.47, 0.72, 1].map(k => rgb.map(v => v * k));
      P.trim = room.wall;
      P.floor = room.floor;
      P.pink = room.bed; P.pinkL = shade(room.bed, 0.15); P.pinkD = shade(room.bed, -0.2);
      RUG = room.rug;
      const fb = room.furniture;
      Object.assign(F, { mid: fb, dark: shade(fb, -0.22), darker: shade(fb, -0.47), top: shade(fb, 0.04), edge: shade(fb, 0.07), hi: shade(fb, 0.13), low: shade(fb, -0.15), soft: shade(fb, -0.05) });
      GLASS = room.mirror; GLASS_HI = shade(room.mirror, 0.3);
      LAMP = room.lamp;
      const hc = room.heart || '#f27aa4';
      if (hc.toLowerCase() === '#f27aa4') { HEART = HEART0; HEART_HI = HEART_HI0; HEART_GLOW = HEART_GLOW0; }
      else {
        const hn = parseInt(hc.slice(1), 16);
        HEART = [shade(hc, 0.13), hc, shade(hc, -0.1)]; HEART_HI = shade(hc, 0.55);
        HEART_GLOW = [hn >> 16, (hn >> 8) & 255, hn & 255].join(',');
      }
      const cc = room.computer || '#cf7a93';
      CP = cc.toLowerCase() === '#cf7a93' ? CP0 : { b: cc, l: shade(cc, 0.15), d: shade(cc, -0.2), p1: shade(cc, 0.12), p2: shade(cc, 0.25), p3: shade(cc, 0.42) };
      const ln = parseInt(room.lamp.slice(1), 16);
      const lc = [ln >> 16, (ln >> 8) & 255, ln & 255], top = Math.max(1, ...lc);
      LAMP_RGB = lc.map(v => Math.round(v * 255 / top)).join(',');
      GLOW_RGB = room.lamp === '#ff9fd0' ? '255,110,140' : LAMP_RGB;
      SHELF_RGB = room.lamp === '#ff9fd0' ? '207,122,147' : LAMP_RGB;
      wallT = -1;
      paint();
    },
    setLook(next) {
      look = next;
      girlGrids = {};
    },
    stop() {
      cancelAnimationFrame(raf);
      cv.removeEventListener('click', onClick);
    }
  };
}
