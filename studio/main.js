import * as THREE from 'three';

/* ============================================================
   Studio Pompa Gigi — satu kanvas, overlay ikut terekam.
   Angka semua di sini; lihat README.md untuk arti tiap konstanta.
   ============================================================ */

const W = 720;
const H = 1280;

const canvas = document.getElementById('view');
canvas.width = W;
canvas.height = H;
const ctx = canvas.getContext('2d', { alpha: false });

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe9e5dc);
scene.fog = new THREE.Fog(0xe9e5dc, 18, 34);

const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 90);
camera.position.set(6.2, 4.7, 10.0);
camera.lookAt(0, 1.45, 0);

/* ---------- cahaya ---------- */

const hemi = new THREE.HemisphereLight(0xffffff, 0xd9cfbf, 1.0);
scene.add(hemi);

const key = new THREE.DirectionalLight(0xfff4e6, 1.45);
key.position.set(5, 9.5, 6.5);
key.castShadow = true;
key.shadow.mapSize.width = 1024;
key.shadow.mapSize.height = 1024;
key.shadow.camera.left = -6;
key.shadow.camera.right = 6;
key.shadow.camera.top = 8;
key.shadow.camera.bottom = -4;
key.shadow.camera.near = 1;
key.shadow.camera.far = 30;
key.shadow.bias = -0.0009;
scene.add(key);

const rim = new THREE.DirectionalLight(0xbfe6ea, 0.55);
rim.position.set(-6, 5.5, -6);
scene.add(rim);

const fill = new THREE.DirectionalLight(0xffe3c4, 0.35);
fill.position.set(2, 3, 9);
scene.add(fill);

/* ---------- material toon ---------- */

function gradientMap(steps) {
  const data = new Uint8Array(steps);
  for (let i = 0; i < steps; i++) data[i] = Math.round(255 * (i / (steps - 1)));
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

const GRAD = gradientMap(4);
const LINE = new THREE.LineBasicMaterial({ color: 0x1c2326 });
const LINE_SOFT = new THREE.LineBasicMaterial({ color: 0x1c2326, transparent: true, opacity: 0.45 });

function toon(color, opts) {
  const params = Object.assign({ color: color, gradientMap: GRAD }, opts || {});
  return new THREE.MeshToonMaterial(params);
}

function mesh(geo, mat, cast, receive) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast !== false;
  m.receiveShadow = receive !== false;
  return m;
}

function outline(obj, mat, thresh) {
  const lines = new THREE.LineSegments(
    new THREE.EdgesGeometry(obj.geometry, thresh === undefined ? 32 : thresh),
    mat || LINE
  );
  obj.add(lines);
  return obj;
}

/* ---------- angka mekanisme ---------- */

const R_GEAR = 0.55;
const TEETH = 12;
const GEAR_X = 0.55;
const GEAR_Y = 1.65;
const GEAR_H = 0.26;
const CASING_W = 2.75;
const CASING_H = 2.2;
const PLATE_Z = 0.38;

/* ---------- waktu: lima babak ---------- */

const HOOK_END_T = 4.0;
const REVEAL_T = 17.0;
const WRONG_T = 19.5;
const WRONG_END_T = 27.5;
const FIX_T = 28.5;
const RUN_T = 29.0;
const FLOW_T = 30.5;
const FAST_T = 37.0;
const CATCH_T = 40.5;
const END_T = 48;

function clamp(x, a, b) {
  return x < a ? a : x > b ? b : x;
}

function lerp(a, b, k) {
  return a + (b - a) * k;
}

function easeOutBack(p) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
}

/* Gigi A dan B punya arah sendiri, karena babak masalah membalik salah satunya. */
function speedA(time) {
  if (time < HOOK_END_T) return 2.2;
  if (time < WRONG_T) return 0;
  if (time < WRONG_END_T) return 1.6;
  if (time < FIX_T) return 0;
  if (time < FAST_T) return 1.6;
  return lerp(1.6, 3.6, clamp((time - FAST_T) / 4, 0, 1));
}

function speedB(time) {
  if (time < HOOK_END_T) return -2.2;
  if (time < WRONG_T) return 0;
  if (time < WRONG_END_T) return 1.6;
  if (time < FIX_T) return 0;
  if (time < FAST_T) return -1.6;
  return lerp(-1.6, -3.6, clamp((time - FAST_T) / 4, 0, 1));
}

/* ---------- set: meja, mat, pegboard ---------- */

function pegboardTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#e2eff1';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#c9e0e3';
  for (let y = 16; y < 128; y += 32) {
    for (let x = 16; x < 128; x += 32) {
      g.beginPath();
      g.arc(x, y, 4, 0, Math.PI * 2);
      g.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 4.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const bench = mesh(new THREE.BoxGeometry(7.2, 0.36, 4.8), toon(0xc98b52), false, true);
bench.position.y = -0.18;
scene.add(bench);

const benchLip = mesh(new THREE.BoxGeometry(7.34, 0.08, 4.94), toon(0xa86f3f), false, true);
benchLip.position.y = -0.34;
scene.add(benchLip);

const matBorder = mesh(new THREE.BoxGeometry(4.1, 0.02, 2.98), toon(0x1e8794), false, true);
matBorder.position.set(0, 0.008, 0);
scene.add(matBorder);

const matSurface = new THREE.Mesh(
  new THREE.BoxGeometry(3.9, 0.03, 2.8),
  toon(0x2bb8c8)
);
matSurface.position.set(0, 0.018, 0);
matSurface.receiveShadow = true;
scene.add(matSurface);

const board = new THREE.Mesh(
  new THREE.BoxGeometry(7.2, 4.8, 0.14),
  new THREE.MeshBasicMaterial({ map: pegboardTexture() })
);
board.position.set(0, 2.4, -2.4);
scene.add(board);

/* ---------- bagian pompa ---------- */

const basePlate = mesh(new THREE.BoxGeometry(2.5, 0.14, 1.5), toon(0x8a949a));
basePlate.position.set(0, 0.07, 0);
outline(basePlate);
scene.add(basePlate);

const stand = new THREE.Group();
[-1.05, 1.05].forEach(function (x) {
  const post = mesh(new THREE.BoxGeometry(0.3, 0.41, 0.56), toon(0x9aa4aa));
  post.position.set(x, 0.345, 0);
  stand.add(outline(post));
});
scene.add(stand);

const backPlate = mesh(new THREE.BoxGeometry(CASING_W, CASING_H, 0.16), toon(0xc4ccd2));
backPlate.position.set(0, GEAR_Y, -PLATE_Z);
outline(backPlate, LINE, 25);
scene.add(backPlate);

const frontMat = toon(0xc4ccd2, { transparent: true, opacity: 1 });
const frontPlate = mesh(new THREE.BoxGeometry(CASING_W, CASING_H, 0.16), frontMat);
frontPlate.position.set(0, GEAR_Y, PLATE_Z);
outline(frontPlate, LINE, 25);
scene.add(frontPlate);

const screwMat = toon(0x6f7982);
const screwGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.1, 10);
const screwPositions = [
  [-1.2, GEAR_Y - 0.9],
  [1.2, GEAR_Y - 0.9],
  [-1.2, GEAR_Y + 0.9],
  [1.2, GEAR_Y + 0.9]
];
const screws = new THREE.Group();
screwPositions.forEach(function (p) {
  const s = mesh(screwGeo, screwMat);
  s.rotation.x = Math.PI / 2;
  s.position.set(p[0], p[1], PLATE_Z + 0.12);
  screws.add(s);
});
scene.add(screws);

function makeGear(radius, teeth, bodyColor, toothColor) {
  const g = new THREE.Group();
  const rootRadius = radius * 0.82;
  const bodyMat = toon(bodyColor);
  const body = mesh(new THREE.CylinderGeometry(rootRadius, rootRadius, GEAR_H, 28), bodyMat);
  body.rotation.x = Math.PI / 2;
  g.add(outline(body, LINE, 28));

  const hubMat = toon(0x7c8791);
  const hub = mesh(new THREE.CylinderGeometry(radius * 0.3, radius * 0.3, GEAR_H + 0.05, 20), hubMat);
  hub.rotation.x = Math.PI / 2;
  g.add(hub);

  const toothMat = toon(toothColor);
  const toothGeo = new THREE.BoxGeometry(0.29, 0.1, GEAR_H);
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const t = mesh(toothGeo, toothMat);
    t.position.set(Math.cos(a) * radius * 0.89, Math.sin(a) * radius * 0.89, 0);
    t.rotation.z = a;
    t.castShadow = false;
    g.add(outline(t, LINE_SOFT, 40));
  }
  g.traverse(function (o) {
    o.castShadow = false;
  });
  return g;
}

const gearA = makeGear(R_GEAR, TEETH, 0x4fb3c0, 0x3f9aa6);
gearA.position.set(GEAR_X, GEAR_Y, 0);
scene.add(gearA);

const gearB = makeGear(R_GEAR, TEETH, 0xc9d2db, 0xaeb9c3);
gearB.position.set(-GEAR_X, GEAR_Y, 0);
scene.add(gearB);

const shaftMat = toon(0x5c666e);
const shaftGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.92, 14);
const shaftA = mesh(shaftGeo, shaftMat);
shaftA.rotation.x = Math.PI / 2;
shaftA.position.set(GEAR_X, GEAR_Y, 0);
outline(shaftA, LINE, 40);
scene.add(shaftA);

const shaftB = mesh(shaftGeo, shaftMat);
shaftB.rotation.x = Math.PI / 2;
shaftB.position.set(-GEAR_X, GEAR_Y, 0);
outline(shaftB, LINE, 40);
scene.add(shaftB);

function port(y, color, rimColor) {
  const g = new THREE.Group();
  const tube = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 20), toon(color), false, true);
  tube.rotation.x = Math.PI / 2;
  tube.position.set(0, y, 0.62);
  g.add(outline(tube, LINE_SOFT, 46));
  const rim = mesh(new THREE.TorusGeometry(0.17, 0.045, 10, 26), toon(rimColor), false, true);
  rim.position.set(0, y, 0.87);
  g.add(rim);
  return g;
}

const inletPipe = port(0.78, 0x3f9aa6, 0x2f7c86);
scene.add(inletPipe);

const outletPipe = port(2.52, 0xb9c2cc, 0x8a949a);
scene.add(outletPipe);

/* ---------- partikel aliran ---------- */

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.45, 'rgba(122,226,240,0.85)');
  grad.addColorStop(1, 'rgba(43,184,200,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const FLOW_N = 150;
const flowGeo = new THREE.BufferGeometry();
flowGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(FLOW_N * 3), 3));
const flowMat = new THREE.PointsMaterial({
  color: 0x1f8f9d,
  size: 0.12,
  map: glowTexture(),
  transparent: true,
  opacity: 0,
  depthWrite: false,
  sizeAttenuation: true
});
const flowPoints = new THREE.Points(flowGeo, flowMat);
flowPoints.visible = false;
scene.add(flowPoints);

/* ---------- sistem masuknya part ---------- */

const entrances = [];

function enter(obj, start, from) {
  obj.userData.base = obj.position.clone();
  obj.userData.start = start;
  obj.userData.from = new THREE.Vector3(from[0], from[1], from[2]);
  obj.userData.off = new THREE.Vector3();
  obj.position.add(obj.userData.from);
  obj.scale.setScalar(0.92);
  obj.visible = false;
  entrances.push(obj);
  return obj;
}

enter(basePlate, 0.8, [0, 1.2, 0]);
enter(stand, 1.15, [0, 0.9, 0]);
enter(backPlate, 2.2, [0, 1.0, -0.4]);
enter(gearA, 4.0, [0, 1.1, 0.2]);
enter(gearB, 5.4, [0, 1.1, 0.2]);
enter(shaftA, 6.8, [0.6, 0, 0]);
enter(shaftB, 6.95, [-0.6, 0, 0]);
enter(frontPlate, 8.4, [0, 0.9, 0.5]);
enter(screws, 9.2, [0, 0.6, 0.4]);
enter(inletPipe, 12.0, [0, -0.7, 0.3]);
enter(outletPipe, 13.4, [0, 0.7, 0.3]);

/* Babak 1 memperlihatkan pompa yang sudah jadi dan bekerja. Sesudah detik ke-4
   semuanya hilang, lalu dirakit ulang di babak 2. */
function updateEntrances(time) {
  const hook = time < HOOK_END_T;
  for (let i = 0; i < entrances.length; i++) {
    const o = entrances[i];
    if (hook) {
      o.visible = true;
      o.userData.off.set(0, 0, 0);
      o.scale.setScalar(1);
      o.position.copy(o.userData.base);
      continue;
    }
    const p = clamp((time - o.userData.start) / 0.75, 0, 1);
    if (p <= 0) {
      o.visible = false;
      o.userData.off.set(0, 0, 0);
      continue;
    }
    o.visible = true;
    const e = easeOutBack(p);
    o.userData.off.copy(o.userData.from).multiplyScalar(1 - e);
    o.scale.setScalar(0.92 + 0.08 * Math.min(1, p * 2));
    o.position.copy(o.userData.base).add(o.userData.off);
  }
}

/* ---------- status animasi ---------- */

const state = {
  t: 0,
  thetaA: 0,
  thetaB: 0,
  paused: false,
  recording: false
};

function advance(dt) {
  const sub = 4;
  const h = dt / sub;
  for (let i = 0; i < sub; i++) {
    const at = state.t + h * i;
    state.thetaA += speedA(at) * h;
    state.thetaB += speedB(at) * h;
  }
  state.t += dt;
}

function updateGears() {
  gearA.rotation.z = state.thetaA;
  gearB.rotation.z = state.thetaB + Math.PI / TEETH;
  shaftA.rotation.z = state.thetaA;
  shaftB.rotation.z = state.thetaB + Math.PI / TEETH;
}

function updateCasing(time) {
  const open = clamp((time - REVEAL_T) / 0.9, 0, 1);
  frontMat.opacity = 1 - 0.84 * open;
  frontMat.depthWrite = open < 0.5;
  frontPlate.castShadow = open < 0.5;
}

/* Aliran punya tiga keadaan: berputar di tempat (salah), naik (benar), dan berhenti. */
function flowMode(time) {
  if (time >= FLOW_T) return 'right';
  if (time >= WRONG_T + 0.6 && time < WRONG_END_T) return 'wrong';
  return 'off';
}

function updateFlow(time) {
  const mode = flowMode(time);
  flowPoints.visible = mode !== 'off';
  if (mode === 'off') return;

  if (mode === 'wrong') {
    flowMat.color.setHex(0xd98324);
    flowMat.opacity = 0.85 * clamp((time - WRONG_T - 0.6) / 0.6, 0, 1);
  } else {
    flowMat.color.setHex(0x1f8f9d);
    flowMat.opacity = clamp((time - FLOW_T) / 0.9, 0, 1);
  }

  const rGap = R_GEAR + 0.2;
  const arr = flowGeo.attributes.position.array;
  const drift = mode === 'wrong' ? -(time - WRONG_T) * 0.32 : state.thetaA * 0.14;

  for (let i = 0; i < FLOW_N; i++) {
    const right = i % 2 === 0;
    const k = Math.floor(i / 2) / (FLOW_N / 2);
    let u = (k + drift) % 1;
    if (u < 0) u += 1;
    const a = right ? -Math.PI / 2 + u * Math.PI : -Math.PI / 2 - u * Math.PI;
    const cx = right ? GEAR_X : -GEAR_X;
    arr[i * 3] = cx + Math.cos(a) * rGap;
    arr[i * 3 + 1] = GEAR_Y + Math.sin(a) * rGap;
    arr[i * 3 + 2] = i % 4 < 2 ? 0.21 : -0.21;
  }
  flowGeo.attributes.position.needsUpdate = true;
}

/* ---------- overlay ---------- */

const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

const STEPS = [
  { t: 0.8, label: 'DUDUKAN', anchor: [0, 0.1, 0.68], sub: 'Pompa berdiri di atas dudukan logam.' },
  { t: 2.2, label: 'CASING BELAKANG', anchor: [0, GEAR_Y, -0.46], sub: 'Cairan harus masuk, lalu tidak boleh berbalik.' },
  { t: 4.0, label: 'RODA GIGI A', anchor: [GEAR_X, GEAR_Y, 0.2], sub: 'Dua gigi yang mengunci di tengah jadi sekat, bukan katup.' },
  { t: 5.4, label: 'RODA GIGI B', anchor: [-GEAR_X, GEAR_Y, 0.2], sub: 'Gigi B mengambil cairan dari sisi seberang.' },
  { t: 6.8, label: 'POROS', anchor: [GEAR_X, GEAR_Y, 0.3], sub: 'Poros menahan kedua gigi pada jarak tetap.' },
  { t: 8.4, label: 'CASING DEPAN', anchor: [0, GEAR_Y + 0.75, 0.46], sub: 'Casing menutup rapat supaya cairan tidak bocor ke samping.' },
  { t: 12.0, label: 'PORT MASUK', anchor: [0, 0.78, 0.9], sub: 'Cairan masuk dari sisi tekanan rendah.' },
  { t: 13.4, label: 'PORT KELUAR', anchor: [0, 2.52, 0.9], sub: 'Cairan keluar dari sisi tekanan tinggi.' }
];

const STAGES = [
  { t: REVEAL_T, label: 'BUKA', sub: 'Casing depan dibuat transparan agar isinya terlihat.' },
  { t: WRONG_T, label: 'SALAH', sub: 'Biar salah dulu: kedua gigi diputar searah.' },
  { t: FIX_T, label: 'BENAR', sub: 'Arah gigi B dibalik. Ruang di antara gigi mengecil.' },
  { t: FAST_T, label: 'KELUAR', sub: 'Putaran naik, cairan keluar terus-menerus.' }
];

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

const vignette = (function () {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(W / 2, H * 0.44, H * 0.2, W / 2, H * 0.44, H * 0.8);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(20,14,8,0.42)');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  return c;
})();

const projected = new THREE.Vector3();

function project(point) {
  projected.set(point[0], point[1], point[2]).project(camera);
  return {
    x: (projected.x * 0.5 + 0.5) * W,
    y: (-projected.y * 0.5 + 0.5) * H
  };
}

function drawTitle(time) {
  const collapse = clamp((time - 3.1) / 0.8, 0, 1);
  const alpha = 1 - collapse;
  if (alpha <= 0.01 || time > HOOK_END_T + 0.2) return;

  const x = 58;
  const y = 92 + -44 * collapse;
  const s = 1 - 0.42 * collapse;
  const w = 604;
  const h = 236;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.globalAlpha = alpha;

  roundRect(0, 0, w, h, 14);
  ctx.fillStyle = '#101a1b';
  ctx.fill();
  ctx.strokeStyle = '#2bb8c8';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(43,184,200,0.28)';
  ctx.lineWidth = 1.5;
  roundRect(12, 12, w - 24, h - 24, 9);
  ctx.stroke();

  const title = 'TANPA KATUP';
  const shown = Math.max(0, Math.min(title.length, Math.floor((time - 0.1) * 11)));
  ctx.fillStyle = '#f5f2ea';
  ctx.font = '800 50px ' + SANS;
  ctx.textBaseline = 'alphabetic';
  const ty = 92;
  ctx.fillText(title.slice(0, shown), 34, ty);
  if (shown < title.length) {
    const tw = ctx.measureText(title.slice(0, shown)).width;
    ctx.fillRect(37 + tw, ty - 38, 22, 44);
  }

  ctx.fillStyle = '#8fd6de';
  ctx.font = '600 25px ' + SANS;
  ctx.fillText('pompa ini hanya punya', 34, 148);
  ctx.fillStyle = '#c9c6bd';
  ctx.font = '500 24px ' + SANS;
  ctx.fillText('dua roda gigi', 34, 184);

  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawLabel(text, ax, ay) {
  ctx.font = '600 21px ' + SANS;
  const padX = 16;
  const h = 46;
  const w = ctx.measureText(text).width + padX * 2;

  let bx = ax + 62;
  let by = ay - h - 30;
  if (bx + w > W - 22) bx = ax - 62 - w;
  bx = clamp(bx, 20, W - 20 - w);
  by = clamp(by, 118, H - 400);

  ctx.strokeStyle = 'rgba(20,60,66,0.75)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx + w / 2, by + h / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(ax, ay, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = '#1f8f9d';
  ctx.fill();
  ctx.strokeStyle = '#f5f2ea';
  ctx.lineWidth = 2;
  ctx.stroke();

  roundRect(bx, by, w, h, 10);
  ctx.fillStyle = '#101a1b';
  ctx.fill();
  ctx.strokeStyle = '#2bb8c8';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#f5f2ea';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, by + h / 2 + 1);
}

function drawSubtitle(text, alpha) {
  if (alpha <= 0.01) return;
  ctx.font = '600 29px ' + SANS;
  const maxW = W - 120;
  const words = text.split(' ');
  const lines = [];
  let line = '';
  words.forEach(function (word) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);

  const lineH = 40;
  const boxH = lines.length * lineH + 34;
  const boxW = W - 84;
  const bx = 42;
  const by = H - 200 - boxH;

  ctx.globalAlpha = alpha;
  roundRect(bx, by, boxW, boxH, 12);
  ctx.fillStyle = 'rgba(12,18,19,0.82)';
  ctx.fill();

  ctx.fillStyle = '#f5f2ea';
  ctx.textBaseline = 'middle';
  lines.forEach(function (l, i) {
    ctx.fillText(l, bx + 22, by + 27 + i * lineH);
  });
  ctx.globalAlpha = 1;
}

function drawChips(time) {
  if (time < REVEAL_T - 0.2 || time > CATCH_T) return;
  let active = -1;
  for (let i = 0; i < STAGES.length; i++) {
    if (time >= STAGES[i].t - 0.1) active = i;
  }
  if (active < 0) return;

  ctx.font = '700 12px ' + MONO;
  const gap = 10;
  const pad = 12;
  const h = 34;
  const widths = STAGES.map(function (s) {
    return ctx.measureText(s.label).width + pad * 2;
  });
  const total = widths.reduce(function (a, b) {
    return a + b;
  }, 0) + gap * (STAGES.length - 1);
  let x = (W - total) / 2;
  const y = 96;
  const fade = Math.min(1, (time - REVEAL_T + 0.2) / 0.4) * (1 - clamp((time - CATCH_T + 0.4) / 0.4, 0, 1));

  ctx.globalAlpha = fade;
  STAGES.forEach(function (s, i) {
    const w = widths[i];
    const isWrong = s.label === 'SALAH';
    roundRect(x, y, w, h, 9);
    if (i === active) {
      ctx.fillStyle = isWrong ? '#d98324' : '#2bb8c8';
      ctx.fill();
      ctx.fillStyle = isWrong ? '#2a1602' : '#06232a';
    } else {
      ctx.fillStyle = 'rgba(16,26,27,0.82)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(43,184,200,0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = 'rgba(240,244,242,0.72)';
    }
    ctx.textBaseline = 'middle';
    ctx.fillText(s.label, x + pad, y + h / 2 + 1);
    x += w + gap;
  });
  ctx.globalAlpha = 1;
}

function drawProgress(time) {
  const y = H - 6;
  ctx.fillStyle = 'rgba(12,18,19,0.25)';
  ctx.fillRect(0, y, W, 6);
  ctx.fillStyle = '#2bb8c8';
  ctx.fillRect(0, y, W * clamp(time / END_T, 0, 1), 6);
}

function drawEndCard(time) {
  const a = clamp((time - CATCH_T) / 0.8, 0, 1) * (1 - clamp((time - (END_T - 1.4)) / 0.6, 0, 1));
  if (a <= 0.01) return;

  ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(9,13,14,0.78)';
  ctx.fillRect(0, 0, W, H);

  const w = 596;
  const h = 268;
  const x = (W - w) / 2;
  const y = H * 0.38;

  roundRect(x, y, w, h, 16);
  ctx.fillStyle = '#101a1b';
  ctx.fill();
  ctx.strokeStyle = '#2bb8c8';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  ctx.fillStyle = '#d98324';
  ctx.font = '700 15px ' + MONO;
  ctx.fillText('TAPI', x + 32, y + 44);

  ctx.fillStyle = '#f5f2ea';
  ctx.font = '600 25px ' + SANS;
  ctx.fillText('cairan berserat atau berlumpur', x + 32, y + 88);
  ctx.fillText('bisa membuat gigi macet', x + 32, y + 126);

  ctx.strokeStyle = 'rgba(43,184,200,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 32, y + 158);
  ctx.lineTo(x + w - 32, y + 158);
  ctx.stroke();

  ctx.fillStyle = '#8fd6de';
  ctx.font = '500 21px ' + SANS;
  ctx.fillText('episode berikutnya: pompa sentrifugal', x + 32, y + 194);

  ctx.fillStyle = 'rgba(240,244,242,0.55)';
  ctx.font = '700 11px ' + MONO;
  ctx.fillText('DUA RODA GIGI · SATU ALIRAN', x + 32, y + 232);

  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;
}

function drawFade(time) {
  const a = clamp((time - (END_T - 1.8)) / 1.6, 0, 1);
  if (a <= 0) return;
  ctx.fillStyle = 'rgba(6,9,10,' + a.toFixed(3) + ')';
  ctx.fillRect(0, 0, W, H);
}

function activeStep(time) {
  let index = -1;
  for (let i = 0; i < STEPS.length; i++) {
    if (time >= STEPS[i].t - 0.15) index = i;
  }
  if (index < 0) return null;
  const step = STEPS[index];
  const next = index + 1 < STEPS.length ? STEPS[index + 1].t : REVEAL_T;
  const alpha = Math.min(1, (time - step.t) / 0.35) * Math.min(1, Math.max(0, (next - time) / 0.3));
  return { step: step, alpha: alpha };
}

function activeStage(time) {
  let index = -1;
  for (let i = 0; i < STAGES.length; i++) {
    if (time >= STAGES[i].t - 0.15) index = i;
  }
  if (index < 0) return null;
  const stage = STAGES[index];
  const next = index + 1 < STAGES.length ? STAGES[index + 1].t : CATCH_T - 0.2;
  const alpha = Math.min(1, (time - stage.t) / 0.35) * Math.min(1, Math.max(0, (next - time) / 0.3));
  return { stage: stage, alpha: alpha };
}

function drawOverlay(time) {
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  ctx.drawImage(vignette, 0, 0);

  drawTitle(time);

  const step = activeStep(time);
  if (step && step.alpha > 0.01) {
    const p = project(step.step.anchor);
    ctx.globalAlpha = step.alpha;
    drawLabel(step.step.label, clamp(p.x, 30, W - 30), clamp(p.y, 90, H - 90));
    ctx.globalAlpha = 1;
    drawSubtitle(step.step.sub, step.alpha);
  }

  const stage = activeStage(time);
  if (stage && stage.alpha > 0.01) {
    drawSubtitle(stage.stage.sub, stage.alpha);
  }

  drawChips(time);
  drawEndCard(time);
  drawProgress(time);
  drawFade(time);
}

/* ---------- render ---------- */

function renderOnce() {
  updateGears();
  updateCasing(state.t);
  updateFlow(state.t);
  renderer.render(scene, camera);
  drawOverlay(state.t);
}

let last = 0;

function loop(now) {
  requestAnimationFrame(loop);
  if (!last) last = now;
  let dt = (now - last) / 1000;
  last = now;
  dt = Math.min(0.05, Math.max(0, dt));

  if (!state.paused) {
    advance(dt);
    if (state.t >= END_T) {
      state.t = END_T;
      state.paused = true;
      if (state.recording) stopRecording();
    }
    updateEntrances(state.t);
    document.getElementById('clock').textContent = state.t.toFixed(1) + ' s';
  }

  renderOnce();
}

/* ---------- kontrol ---------- */

function restart() {
  state.t = 0;
  state.thetaA = 0;
  state.thetaB = 0;
  state.paused = false;
  entrances.forEach(function (o) {
    o.visible = false;
    o.userData.off.set(0, 0, 0);
    o.position.copy(o.userData.base).add(o.userData.from);
    o.scale.setScalar(0.92);
  });
  flowPoints.visible = false;
  flowMat.opacity = 0;
  document.getElementById('btnPause').textContent = 'Jeda';
  document.getElementById('clock').textContent = '0.0 s';
}

document.getElementById('btnRestart').addEventListener('click', function () {
  if (state.recording) return;
  restart();
});

document.getElementById('btnPause').addEventListener('click', function () {
  state.paused = !state.paused;
  this.textContent = state.paused ? 'Lanjut' : 'Jeda';
});

/* ---------- rekam ---------- */

const result = document.getElementById('result');
const resultVideo = document.getElementById('resultVideo');
const shareBtn = document.getElementById('shareBtn');
const dlBtn = document.getElementById('dl');
let mediaRecorder = null;
let chunks = [];
let lastBlob = null;
let lastUrl = null;

function pickMime() {
  const options = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm'
  ];
  for (let i = 0; i < options.length; i++) {
    if (window.MediaRecorder && MediaRecorder.isTypeSupported(options[i])) return options[i];
  }
  return '';
}

function startRecording() {
  if (!canvas.captureStream || !window.MediaRecorder) {
    document.getElementById('status').textContent = 'Perekaman tidak didukung browser ini.';
    return;
  }
  const mime = pickMime();
  const stream = canvas.captureStream(30);
  try {
    mediaRecorder = mime
      ? new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6000000 })
      : new MediaRecorder(stream, { videoBitsPerSecond: 6000000 });
  } catch (err) {
    document.getElementById('status').textContent = 'Gagal memulai perekaman: ' + err.message;
    return;
  }

  chunks = [];
  state.recording = true;
  document.getElementById('btnRec').disabled = true;
  document.getElementById('btnRestart').disabled = true;
  document.getElementById('status').textContent = 'Merekam…';

  mediaRecorder.ondataavailable = function (e) {
    if (e.data && e.data.size) chunks.push(e.data);
  };
  mediaRecorder.onstop = function () {
    const type = (mediaRecorder.mimeType || 'video/webm').split(';')[0];
    lastBlob = new Blob(chunks, { type: type });
    if (lastUrl) URL.revokeObjectURL(lastUrl);
    lastUrl = URL.createObjectURL(lastBlob);
    resultVideo.src = lastUrl;
    dlBtn.disabled = false;
    result.hidden = false;
    state.recording = false;
    document.getElementById('btnRec').disabled = false;
    document.getElementById('btnRestart').disabled = false;
    document.getElementById('status').textContent = 'Rekaman selesai.';
  };

  restart();
  mediaRecorder.start();
}

function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    try {
      mediaRecorder.stop();
    } catch (err) {
      document.getElementById('status').textContent = 'Gagal menghentikan rekaman: ' + err.message;
    }
  }
}

document.getElementById('btnRec').addEventListener('click', startRecording);

shareBtn.addEventListener('click', async function () {
  if (!lastBlob) return;
  const ext = lastBlob.type.indexOf('mp4') >= 0 ? 'mp4' : 'webm';
  const file = new File([lastBlob], 'pompa-gigi.' + ext, { type: lastBlob.type });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Pompa Gigi' });
    } else {
      window.open(lastUrl, '_blank');
    }
  } catch (err) {
    document.getElementById('status').textContent = 'Bagikan dibatalkan.';
  }
});

dlBtn.addEventListener('click', function () {
  if (!lastUrl) return;
  const a = document.createElement('a');
  a.href = lastUrl;
  a.download = lastBlob && lastBlob.type.indexOf('mp4') >= 0 ? 'pompa-gigi.mp4' : 'pompa-gigi.webm';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
});

document.getElementById('closeResult').addEventListener('click', function () {
  result.hidden = true;
});

/* ---------- hook pemeriksaan ---------- */

window.__engine = function (time) {
  const target = clamp(typeof time === 'number' ? time : state.t, 0, END_T - 0.2);
  state.t = 0;
  state.thetaA = 0;
  state.thetaB = 0;
  const step = 1 / 60;
  while (state.t < target) {
    const dt = Math.min(step, target - state.t);
    advance(dt);
    updateEntrances(state.t);
  }
  renderOnce();
  const p = function (o) {
    const v = new THREE.Vector3();
    o.getWorldPosition(v);
    return [Math.round(v.x * 100) / 100, Math.round(v.y * 100) / 100, Math.round(v.z * 100) / 100];
  };
  const centerOf = function (o) {
    const box = new THREE.Box3().setFromObject(o);
    const c = new THREE.Vector3();
    box.getCenter(c);
    return [Math.round(c.x * 100) / 100, Math.round(c.y * 100) / 100, Math.round(c.z * 100) / 100];
  };
  return {
    t: Math.round(state.t * 100) / 100,
    thetaA: Math.round(state.thetaA * 100) / 100,
    thetaB: Math.round(state.thetaB * 100) / 100,
    base: p(basePlate),
    stand: p(stand),
    back: p(backPlate),
    gearA: p(gearA),
    gearB: p(gearB),
    front: p(frontPlate),
    inlet: centerOf(inletPipe),
    outlet: centerOf(outletPipe),
    frontOpacity: Math.round(frontMat.opacity * 100) / 100,
    flowMode: flowMode(state.t)
  };
};

/* ---------- mulai ---------- */

restart();
requestAnimationFrame(loop);
