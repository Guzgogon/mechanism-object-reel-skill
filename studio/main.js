import * as THREE from 'three';

/* ============================================================
   Studio Pompa Gigi — satu kanvas, overlay ikut terekam.
   Angka semua di sini; lihat README.md untuk arti tiap konstanta
   dan GAYA.md untuk daftar gaya visualnya.
   ============================================================ */

/* Ruang desain overlay tetap 720×1280; kanvas produksi 1080×1920. */
const W = 720;
const H = 1280;
let CW = 1080;
let CH = 1920;
let SCALE = CW / W;

const canvas = document.getElementById('view');
canvas.width = CW;
canvas.height = CH;
const ctx = canvas.getContext('2d', { alpha: false });

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(CW, CH, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe9e5dc);
scene.fog = new THREE.Fog(0xe9e5dc, 18, 34);

const camera = new THREE.PerspectiveCamera(30, CW / CH, 0.1, 90);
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

/* ---------- material toon + daftar material bernama ---------- */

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

const MATS = {};
const OUTLINES = [];

function mkMat(role, color, opts) {
  const m = toon(color, opts);
  MATS[role] = m;
  return m;
}

function mesh(geo, mat, cast, receive) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast !== false;
  m.receiveShadow = receive !== false;
  return m;
}

function outline(obj, lineMat, thresh) {
  const lines = new THREE.LineSegments(
    new THREE.EdgesGeometry(obj.geometry, thresh === undefined ? 32 : thresh),
    lineMat || LINE
  );
  obj.add(lines);
  OUTLINES.push(lines);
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

/* ---------- palet dan gaya visual ---------- */

const PALETTE_DEFAULT = {
  bench: 0xc98b52, benchLip: 0xa86f3f, matBorder: 0x1e8794, mat: 0x2bb8c8,
  base: 0x8a949a, stand: 0x9aa4aa, back: 0xc4ccd2, front: 0xc4ccd2, screw: 0x6f7982,
  gearABody: 0x4fb3c0, gearATooth: 0x3f9aa6, gearBBody: 0xc9d2db, gearBTooth: 0xaeb9c3,
  hub: 0x7c8791, shaft: 0x5c666e,
  portIn: 0x3f9aa6, portInRim: 0x2f7c86, portOut: 0xb9c2cc, portOutRim: 0x8a949a
};

const UI_DEFAULT = {
  panel: '#101a1b', border: '#2bb8c8', borderSoft: 'rgba(43,184,200,0.28)',
  text: '#f5f2ea', accent: '#8fd6de', sub: '#c9c6bd', warn: '#d98324',
  dot: '#1f8f9d', leader: 'rgba(20,60,66,0.75)',
  chipBg: 'rgba(16,26,27,0.82)', chipBorder: 'rgba(43,184,200,0.4)', chipText: 'rgba(240,244,242,0.72)',
  subBg: 'rgba(12,18,19,0.82)', scrim: 'rgba(9,13,14,0.78)',
  progressTrack: 'rgba(12,18,19,0.25)', progressFill: '#2bb8c8', dim: 'rgba(240,244,242,0.55)',
  rightInk: '#06232a', wrongInk: '#2a1602', fadeRgb: '6,9,10'
};

const STYLES = {
  cel: {
    name: 'Cel-shaded',
    bg: 0xe9e5dc, fogNear: 18, fogFar: 34,
    bench: true, boardTexture: true, boardColor: 0xffffff,
    outline: true, line: 0x1c2326, lineSoft: 0.45,
    shadows: true, open: 0, pixel: 1, scanlines: false,
    lights: { hemi: 1.0, key: 1.45, rim: 0.55, fill: 0.35 },
    flow: { right: 0x1f8f9d, wrong: 0xd98324 },
    roles: {},
    ui: {}
  },

  mini: {
    name: 'Miniatur halus',
    bg: 0xf1ede3, fogNear: 20, fogFar: 36,
    bench: true, boardTexture: true, boardColor: 0xffffff,
    outline: false, line: 0x6b7478, lineSoft: 0,
    shadows: true, open: 0, pixel: 1, scanlines: false,
    lights: { hemi: 1.25, key: 1.15, rim: 0.5, fill: 0.5 },
    flow: { right: 0x2aa7b8, wrong: 0xe0912f },
    roles: {
      bench: 0xd39a63, benchLip: 0xb38651, matBorder: 0x2f9aa8, mat: 0x58c4d0,
      base: 0x9aa3a9, stand: 0xa7b0b6, back: 0xd2d8dc, front: 0xd2d8dc, screw: 0x8a9298,
      gearABody: 0x63bcc7, gearATooth: 0x55a9b4, gearBBody: 0xdde3e8, gearBTooth: 0xc5ced6,
      hub: 0x8f98a1, shaft: 0x6d7780,
      portIn: 0x55a9b4, portInRim: 0x3f8f99, portOut: 0xc5ced6, portOutRim: 0x9aa3a9
    },
    ui: {
      panel: '#20272a', border: '#2f9aa8', borderSoft: 'rgba(47,154,168,0.3)',
      leader: 'rgba(32,39,42,0.55)', dot: '#2f9aa8',
      chipBorder: 'rgba(47,154,168,0.4)', progressFill: '#2f9aa8', fadeRgb: '18,20,20'
    }
  },

  xray: {
    name: 'X-Ray neon',
    bg: 0x060a14, fogNear: 16, fogFar: 30,
    bench: false, boardTexture: false, boardColor: 0x0a1322,
    outline: true, line: 0x35e0ff, lineSoft: 0.55,
    shadows: false, open: 0.62, pixel: 1, scanlines: false,
    lights: { hemi: 0.3, key: 0.35, rim: 1.1, fill: 0.15 },
    flow: { right: 0x39f0ff, wrong: 0xffb454 },
    roles: {
      base: 0x101f31, stand: 0x13263a, back: 0x152a40, front: 0x152a40, screw: 0x0e1c2c,
      gearABody: 0x1e88a8, gearATooth: 0x39d6ff, gearBBody: 0x4a2f6b, gearBTooth: 0xff6ad5,
      hub: 0x223a55, shaft: 0x1b3048,
      portIn: 0x1a6f8a, portInRim: 0x2bd7f0, portOut: 0x2a3b55, portOutRim: 0x7f9bd0
    },
    ui: {
      panel: '#061019', border: '#35e0ff', borderSoft: 'rgba(53,224,255,0.3)',
      text: '#e8fbff', accent: '#7ef1ff', sub: '#9bc3d6', warn: '#ffb454',
      dot: '#35e0ff', leader: 'rgba(53,224,255,0.6)',
      chipBg: 'rgba(6,16,25,0.85)', chipBorder: 'rgba(53,224,255,0.45)', chipText: 'rgba(200,240,255,0.7)',
      subBg: 'rgba(4,12,20,0.86)', scrim: 'rgba(2,6,12,0.82)',
      progressTrack: 'rgba(53,224,255,0.15)', progressFill: '#35e0ff', dim: 'rgba(200,240,255,0.5)',
      rightInk: '#031c24', fadeRgb: '1,4,8'
    }
  },

  blueprint: {
    name: 'Blueprint',
    bg: 0x123a6c, fogNear: 22, fogFar: 40,
    bench: false, boardTexture: false, boardColor: 0x0f2f5a,
    outline: true, line: 0xf2f7ff, lineSoft: 0.7,
    shadows: false, open: 0, pixel: 1, scanlines: false,
    lights: { hemi: 1.3, key: 0.5, rim: 0.25, fill: 0.2 },
    flow: { right: 0xeaf4ff, wrong: 0xffc36b },
    roles: {
      base: 0x8fb0dc, stand: 0x9dbbe2, back: 0xbcd2f0, front: 0xbcd2f0, screw: 0x6f97cc,
      gearABody: 0xd6e6ff, gearATooth: 0x9cc2f2, gearBBody: 0x9ab8e0, gearBTooth: 0x7ba3d6,
      hub: 0x86a9d6, shaft: 0x5d84b8,
      portIn: 0x8fc0ee, portInRim: 0xbcd8fa, portOut: 0x9ab8e0, portOutRim: 0x7fa6d8
    },
    ui: {
      panel: '#0b2549', border: '#dce9ff', borderSoft: 'rgba(220,233,255,0.25)',
      text: '#f2f7ff', accent: '#bcd8ff', sub: '#9dbbe2', warn: '#ffc36b',
      dot: '#dce9ff', leader: 'rgba(220,233,255,0.65)',
      chipBg: 'rgba(11,37,73,0.85)', chipBorder: 'rgba(220,233,255,0.45)', chipText: 'rgba(230,240,255,0.75)',
      subBg: 'rgba(9,30,60,0.88)', scrim: 'rgba(5,20,42,0.82)',
      progressTrack: 'rgba(220,233,255,0.15)', progressFill: '#dce9ff', dim: 'rgba(230,240,255,0.55)',
      rightInk: '#0b2549', fadeRgb: '4,14,30'
    }
  },

  retro: {
    name: 'Retro pixel',
    bg: 0x14121f, fogNear: 18, fogFar: 34,
    bench: true, boardTexture: false, boardColor: 0x232043,
    outline: true, line: 0x0b0a14, lineSoft: 0.6,
    shadows: true, open: 0, pixel: 2, scanlines: true,
    lights: { hemi: 0.9, key: 1.2, rim: 0.6, fill: 0.4 },
    flow: { right: 0x67e06f, wrong: 0xffb84d },
    roles: {
      bench: 0x8a5a3c, benchLip: 0x6f462c, matBorder: 0x1d5c55, mat: 0x2a7a6a,
      base: 0x6f7688, stand: 0x7d8698, back: 0x8d94a8, front: 0x8d94a8, screw: 0x4a5060,
      gearABody: 0x4fbf6a, gearATooth: 0x2f9a4a, gearBBody: 0xb9c0d6, gearBTooth: 0x8f97b0,
      hub: 0x59607a, shaft: 0x3f4660,
      portIn: 0x2f9a6a, portInRim: 0x1f6a4a, portOut: 0x8f97b0, portOutRim: 0x6a7290
    },
    ui: {
      panel: '#1b1730', border: '#67e06f', borderSoft: 'rgba(103,224,111,0.3)',
      text: '#e9ffe9', accent: '#9dff8f', sub: '#a9b9a9', warn: '#ffb84d',
      dot: '#67e06f', leader: 'rgba(103,224,111,0.6)',
      chipBg: 'rgba(27,23,48,0.88)', chipBorder: 'rgba(103,224,111,0.45)', chipText: 'rgba(220,255,220,0.7)',
      subBg: 'rgba(16,14,30,0.9)', scrim: 'rgba(8,7,16,0.84)',
      progressTrack: 'rgba(103,224,111,0.18)', progressFill: '#67e06f', dim: 'rgba(220,255,220,0.5)',
      rightInk: '#052c12', wrongInk: '#2a1602', fadeRgb: '5,4,10'
    }
  },

  industrial: {
    name: 'Industrial',
    bg: 0xd6d4ce, fogNear: 18, fogFar: 34,
    bench: true, boardTexture: false, boardColor: 0xb7bcc0,
    outline: true, line: 0x2a2f33, lineSoft: 0.4,
    shadows: true, open: 0, pixel: 1, scanlines: false,
    lights: { hemi: 0.65, key: 1.85, rim: 0.5, fill: 0.25 },
    flow: { right: 0x2f9bb0, wrong: 0xd98324 },
    roles: {
      bench: 0x9d7a57, benchLip: 0x7d5f42, matBorder: 0x39434a, mat: 0x4a555e,
      base: 0x7d858c, stand: 0x8a9299, back: 0xa8b0b6, front: 0xa8b0b6, screw: 0x5a6268,
      gearABody: 0xd9a441, gearATooth: 0xb8862d, gearBBody: 0xc2c8ce, gearBTooth: 0x9aa1a8,
      hub: 0x6f7880, shaft: 0x4f5860,
      portIn: 0xb8862d, portInRim: 0x8f6a22, portOut: 0x9aa1a8, portOutRim: 0x6f777e
    },
    ui: {
      panel: '#1a1d1f', border: '#c99a2e', borderSoft: 'rgba(201,154,46,0.28)',
      text: '#f2f0e8', accent: '#e7c477', sub: '#b7b3a6', warn: '#e08a2a',
      dot: '#c99a2e', leader: 'rgba(201,154,46,0.6)',
      chipBg: 'rgba(26,29,31,0.85)', chipBorder: 'rgba(201,154,46,0.45)', chipText: 'rgba(240,237,228,0.72)',
      subBg: 'rgba(20,22,24,0.85)', scrim: 'rgba(12,13,14,0.8)',
      progressTrack: 'rgba(201,154,46,0.18)', progressFill: '#c99a2e', dim: 'rgba(240,237,228,0.5)',
      rightInk: '#1a1206', fadeRgb: '10,11,12'
    }
  },

  pbr: {
    name: 'Studio PBR',
    kind: 'std', env: true, exposure: 1.05,
    bg: 0xc9d0d5, fogNear: 22, fogFar: 44,
    bench: true, boardTexture: true, boardColor: 0xffffff,
    outline: false, line: 0x2a2f33, lineSoft: 0,
    shadows: true, open: 0, pixel: 1, scanlines: false,
    lights: { hemi: 0.16, key: 2.4, rim: 1.0, fill: 0.12 },
    flow: { right: 0x1c8f9c, wrong: 0xd98324 },
    roles: {
      bench: 0xb07f52, benchLip: 0x86603d, matBorder: 0x146874, mat: 0x1f8e9c,
      base: 0x6f787f, stand: 0x7c858c, back: 0x9aa4ac, front: 0xa8b2ba, screw: 0x5b636a,
      gearABody: 0x2e8b97, gearATooth: 0x8d969d, gearBBody: 0x8a939a, gearBTooth: 0x778087,
      hub: 0x656e75, shaft: 0x5a636a,
      portIn: 0x2b818d, portInRim: 0x216a75, portOut: 0x8a939a, portOutRim: 0x6c757c
    },
    ui: {
      panel: '#15191b', border: '#5f7c84', borderSoft: 'rgba(95,124,132,0.3)',
      text: '#f4f6f6', accent: '#9dc6ce', sub: '#c3c9cb', warn: '#d98324',
      dot: '#3f8f9b', leader: 'rgba(30,40,44,0.55)',
      chipBg: 'rgba(21,25,27,0.86)', chipBorder: 'rgba(95,124,132,0.45)', chipText: 'rgba(240,244,244,0.74)',
      subBg: 'rgba(14,18,20,0.86)', scrim: 'rgba(8,10,11,0.78)',
      progressTrack: 'rgba(21,25,27,0.3)', progressFill: '#3f8f9b', dim: 'rgba(240,244,244,0.55)',
      rightInk: '#0b1c20', fadeRgb: '8,10,11'
    }
  },

  product: {
    name: 'Product commercial',
    kind: 'phys', env: true, exposure: 1.25,
    bg: 0x0f1114, fogNear: 24, fogFar: 46,
    bench: false, boardTexture: false, boardColor: 0x14171b,
    outline: false, line: 0x0c0e10, lineSoft: 0,
    shadows: true, open: 0, pixel: 1, scanlines: false,
    lights: { hemi: 0.1, key: 3.0, rim: 1.5, fill: 0.08 },
    flow: { right: 0x3fd3e2, wrong: 0xffb454 },
    roles: {
      base: 0x2a2e34, stand: 0x33383e, back: 0x3a4046, front: 0x4a5158, screw: 0x1f2327,
      gearABody: 0xd8a63f, gearATooth: 0xe7c477, gearBBody: 0xd9dee2, gearBTooth: 0xc3c9ce,
      hub: 0x8d949a, shaft: 0x767c82,
      portIn: 0xd8a63f, portInRim: 0xb3862d, portOut: 0xc3c9ce, portOutRim: 0x8d949a
    },
    ui: {
      panel: '#111316', border: '#d8a63f', borderSoft: 'rgba(216,166,63,0.28)',
      text: '#f6f2ea', accent: '#e7c477', sub: '#b9b3a6', warn: '#ffb454',
      dot: '#d8a63f', leader: 'rgba(216,166,63,0.6)',
      chipBg: 'rgba(17,19,22,0.88)', chipBorder: 'rgba(216,166,63,0.45)', chipText: 'rgba(246,242,234,0.72)',
      subBg: 'rgba(10,12,14,0.88)', scrim: 'rgba(6,7,9,0.82)',
      progressTrack: 'rgba(216,166,63,0.18)', progressFill: '#d8a63f', dim: 'rgba(246,242,234,0.5)',
      rightInk: '#1c1406', fadeRgb: '6,7,9'
    }
  },

  clay: {
    name: 'Soft clay 3D',
    kind: 'std', env: true, exposure: 1.0, flat: true,
    bg: 0xece5db, fogNear: 20, fogFar: 38,
    bench: true, boardTexture: false, boardColor: 0xe0d8cc,
    outline: false, line: 0x8a8078, lineSoft: 0,
    shadows: true, open: 0, pixel: 1, scanlines: false,
    lights: { hemi: 0.62, key: 1.15, rim: 0.35, fill: 0.28 },
    flow: { right: 0x2f98ad, wrong: 0xd9973f },
    roles: {
      bench: 0xd9a877, benchLip: 0xbd8b5c, matBorder: 0x4f9aa6, mat: 0x74bcc6,
      base: 0xa9a29a, stand: 0xb6afa6, back: 0xd3cbc0, front: 0xd9d2c7, screw: 0x86807a,
      gearABody: 0x5fb6c0, gearATooth: 0x7fc7cf, gearBBody: 0xc9c0b4, gearBTooth: 0xafa699,
      hub: 0x9a958d, shaft: 0x8a857d,
      portIn: 0x5fb6c0, portInRim: 0x4f9aa6, portOut: 0xafa699, portOutRim: 0x8f887f
    },
    ui: {
      panel: '#3a3631', border: '#74c3cd', borderSoft: 'rgba(116,195,205,0.3)',
      text: '#fffaf2', accent: '#a8dde3', sub: '#d8cfc3', warn: '#e0a44a',
      dot: '#3f8f9a', leader: 'rgba(58,54,49,0.5)',
      chipBg: 'rgba(58,54,49,0.86)', chipBorder: 'rgba(116,195,205,0.45)', chipText: 'rgba(255,250,242,0.75)',
      subBg: 'rgba(44,40,36,0.86)', scrim: 'rgba(30,27,24,0.72)',
      progressTrack: 'rgba(58,54,49,0.25)', progressFill: '#74c3cd', dim: 'rgba(255,250,242,0.55)',
      rightInk: '#2c2823', fadeRgb: '26,23,20'
    }
  }
};

/* ---------- jalur PBR: material standar/fisik + environment ---------- */

const PBR_PROPS = {
  bench: { metalness: 0, roughness: 0.55, envMapIntensity: 0.35 },
  benchLip: { metalness: 0, roughness: 0.6, envMapIntensity: 0.35 },
  mat: { metalness: 0, roughness: 0.7, envMapIntensity: 0.3 },
  matBorder: { metalness: 0, roughness: 0.75, envMapIntensity: 0.3 },
  base: { metalness: 0.95, roughness: 0.24, envMapIntensity: 2.1 },
  stand: { metalness: 0.95, roughness: 0.22, envMapIntensity: 2.1 },
  back: { metalness: 0.95, roughness: 0.2, envMapIntensity: 2.0 },
  front: { metalness: 0, roughness: 0.03, transparent: true, opacity: 1, envMapIntensity: 0.7 },
  screw: { metalness: 0.95, roughness: 0.2, envMapIntensity: 2.2 },
  gearABody: { metalness: 0.45, roughness: 0.26, envMapIntensity: 1.6 },
  gearATooth: { metalness: 0.95, roughness: 0.16, envMapIntensity: 2.3 },
  gearBBody: { metalness: 0.95, roughness: 0.18, envMapIntensity: 2.2 },
  gearBTooth: { metalness: 0.95, roughness: 0.15, envMapIntensity: 2.3 },
  hub: { metalness: 0.9, roughness: 0.25, envMapIntensity: 2.0 },
  shaft: { metalness: 0.95, roughness: 0.2, envMapIntensity: 2.2 },
  portIn: { metalness: 0.5, roughness: 0.3, envMapIntensity: 1.6 },
  portInRim: { metalness: 0.95, roughness: 0.18, envMapIntensity: 2.1 },
  portOut: { metalness: 0.95, roughness: 0.2, envMapIntensity: 2.2 },
  portOutRim: { metalness: 0.95, roughness: 0.18, envMapIntensity: 2.1 }
};

const PBR_CACHE = {};

function pbrMat(role, color, kind, flat) {
  const key = kind + ':' + role + ':' + color;
  if (PBR_CACHE[key]) return PBR_CACHE[key];
  const props = Object.assign({}, PBR_PROPS[role] || {});
  if (flat) {
    props.metalness = 0;
    props.roughness = Math.max(0.82, props.roughness || 0);
    props.envMapIntensity = 0.35;
  }
  const params = Object.assign({ color: color }, props);
  if (kind === 'phys') {
    params.clearcoat = 0.55;
    params.clearcoatRoughness = 0.22;
  }
  const m = kind === 'phys'
    ? new THREE.MeshPhysicalMaterial(params)
    : new THREE.MeshStandardMaterial(params);
  PBR_CACHE[key] = m;
  return m;
}

let envMap = null;

function ensureEnv() {
  if (envMap) return envMap;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const g = c.getContext('2d');

  /* Langit studio berkontras tinggi: panel terang di atas, lantai gelap di bawah.
     Tanpa bagian gelap, logam hanya memantulkan abu-abu rata dan terlihat matte. */
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#ffffff');
  sky.addColorStop(0.34, '#eef3f7');
  sky.addColorStop(0.5, '#8f9aa2');
  sky.addColorStop(0.62, '#3a4046');
  sky.addColorStop(1, '#101215');
  g.fillStyle = sky;
  g.fillRect(0, 0, 1024, 512);

  function softbox(x, y, w, h, alpha) {
    const grad = g.createRadialGradient(x + w / 2, y + h / 2, 1, x + w / 2, y + h / 2, Math.max(w, h) / 1.4);
    grad.addColorStop(0, 'rgba(255,255,255,' + alpha + ')');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(x - w, y - h, w * 3, h * 3);
  }

  softbox(110, 40, 250, 120, 1);
  softbox(700, 60, 200, 110, 0.85);
  softbox(460, 10, 140, 70, 0.7);
  softbox(880, 250, 120, 90, 0.35);

  /* Panel keras bertepi tegas: ini yang memberi pantulan tajam pada logam.
     Refleksi dari gradien lembut saja selalu berakhir terlihat seperti matte. */
  g.fillStyle = '#ffffff';
  g.fillRect(60, 96, 150, 34);
  g.fillRect(320, 120, 90, 26);
  g.fillRect(660, 100, 120, 30);
  g.fillRect(840, 150, 70, 22);
  g.fillStyle = 'rgba(255,255,255,0.85)';
  g.fillRect(200, 190, 60, 16);
  g.fillRect(520, 170, 80, 18);

  g.fillStyle = 'rgba(255,214,160,0.35)';
  g.fillRect(0, 290, 1024, 34);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;

  const pm = new THREE.PMREMGenerator(renderer);
  envMap = pm.fromEquirectangular(tex).texture;
  pm.dispose();
  tex.dispose();
  return envMap;
}

const ROLE_MESHES = {};
let frontActive = null;

const STYLE_ORDER = ['cel', 'mini', 'xray', 'blueprint', 'retro', 'industrial', 'pbr', 'product', 'clay'];

let THEME = Object.assign({}, UI_DEFAULT);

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

const pegTex = pegboardTexture();

const bench = mesh(new THREE.BoxGeometry(7.2, 0.36, 4.8), mkMat('bench', 0xc98b52), false, true);
bench.position.y = -0.18;
scene.add(bench);

const benchLip = mesh(new THREE.BoxGeometry(7.34, 0.08, 4.94), mkMat('benchLip', 0xa86f3f), false, true);
benchLip.position.y = -0.34;
scene.add(benchLip);

const matBorder = mesh(new THREE.BoxGeometry(4.1, 0.02, 2.98), mkMat('matBorder', 0x1e8794), false, true);
matBorder.position.set(0, 0.008, 0);
scene.add(matBorder);

const matSurface = new THREE.Mesh(
  new THREE.BoxGeometry(3.9, 0.03, 2.8),
  mkMat('mat', 0x2bb8c8)
);
matSurface.position.set(0, 0.018, 0);
matSurface.receiveShadow = true;
scene.add(matSurface);

const board = new THREE.Mesh(
  new THREE.BoxGeometry(7.2, 4.8, 0.14),
  new THREE.MeshBasicMaterial({ map: pegTex })
);
board.position.set(0, 2.4, -2.4);
scene.add(board);

/* ---------- bagian pompa ---------- */

const basePlate = mesh(new THREE.BoxGeometry(2.5, 0.14, 1.5), mkMat('base', 0x8a949a));
basePlate.position.set(0, 0.07, 0);
outline(basePlate);
scene.add(basePlate);

const stand = new THREE.Group();
const standMat = mkMat('stand', 0x9aa4aa);
[-1.05, 1.05].forEach(function (x) {
  const post = mesh(new THREE.BoxGeometry(0.3, 0.41, 0.56), standMat);
  post.position.set(x, 0.345, 0);
  stand.add(outline(post));
});
scene.add(stand);

const backPlate = mesh(new THREE.BoxGeometry(CASING_W, CASING_H, 0.16), mkMat('back', 0xc4ccd2));
backPlate.position.set(0, GEAR_Y, -PLATE_Z);
outline(backPlate, LINE, 25);
scene.add(backPlate);

const frontMat = mkMat('front', 0xc4ccd2, { transparent: true, opacity: 1 });
const frontPlate = mesh(new THREE.BoxGeometry(CASING_W, CASING_H, 0.16), frontMat);
frontPlate.position.set(0, GEAR_Y, PLATE_Z);
outline(frontPlate, LINE, 25);
scene.add(frontPlate);

const screwMat = mkMat('screw', 0x6f7982);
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

const hubMat = mkMat('hub', 0x7c8791);

function makeGear(radius, teeth, bodyMat, toothMat) {
  const g = new THREE.Group();
  const rootRadius = radius * 0.82;
  const body = mesh(new THREE.CylinderGeometry(rootRadius, rootRadius, GEAR_H, 28), bodyMat);
  body.rotation.x = Math.PI / 2;
  g.add(outline(body, LINE, 28));

  const hub = mesh(new THREE.CylinderGeometry(radius * 0.3, radius * 0.3, GEAR_H + 0.05, 20), hubMat);
  hub.rotation.x = Math.PI / 2;
  g.add(hub);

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

const gearA = makeGear(R_GEAR, TEETH, mkMat('gearABody', 0x4fb3c0), mkMat('gearATooth', 0x3f9aa6));
gearA.position.set(GEAR_X, GEAR_Y, 0);
scene.add(gearA);

const gearB = makeGear(R_GEAR, TEETH, mkMat('gearBBody', 0xc9d2db), mkMat('gearBTooth', 0xaeb9c3));
gearB.position.set(-GEAR_X, GEAR_Y, 0);
scene.add(gearB);

const shaftMat = mkMat('shaft', 0x5c666e);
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

function port(y, tubeMat, rimMat) {
  const g = new THREE.Group();
  const tube = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 20), tubeMat, false, true);
  tube.rotation.x = Math.PI / 2;
  tube.position.set(0, y, 0.62);
  g.add(outline(tube, LINE_SOFT, 46));
  const rim = mesh(new THREE.TorusGeometry(0.17, 0.045, 10, 26), rimMat, false, true);
  rim.position.set(0, y, 0.87);
  g.add(rim);
  return g;
}

const inletPipe = port(0.78, mkMat('portIn', 0x3f9aa6), mkMat('portInRim', 0x2f7c86));
scene.add(inletPipe);

const outletPipe = port(2.52, mkMat('portOut', 0xb9c2cc), mkMat('portOutRim', 0x8a949a));
scene.add(outletPipe);

/* Peta peran → mesh, dipakai ketika jenis material diganti (toon ↔ PBR). */
(function mapRoles() {
  const byUuid = {};
  Object.keys(MATS).forEach(function (role) {
    byUuid[MATS[role].uuid] = role;
  });
  scene.traverse(function (o) {
    if (!o.isMesh || !o.material || Array.isArray(o.material)) return;
    const role = byUuid[o.material.uuid];
    if (!role) return;
    if (!ROLE_MESHES[role]) ROLE_MESHES[role] = [];
    ROLE_MESHES[role].push(o);
  });
})();

/* ---------- partikel aliran ---------- */

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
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
  recording: false,
  style: 'cel',
  pixel: 1,
  scanlines: false,
  minOpen: 0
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
  const open = Math.max(clamp((time - REVEAL_T) / 0.9, 0, 1), state.minOpen);
  const m = frontActive || MATS.front;
  m.opacity = 1 - 0.84 * open;
  m.depthWrite = open < 0.5;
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

  const style = STYLES[state.style];
  if (mode === 'wrong') {
    flowMat.color.setHex(style.flow.wrong);
    flowMat.opacity = 0.85 * clamp((time - WRONG_T - 0.6) / 0.6, 0, 1);
  } else {
    flowMat.color.setHex(style.flow.right);
    flowMat.opacity = clamp((time - FLOW_T) / 0.9, 0, 1);
  }

  const rGap = R_GEAR + 0.2;
  const arr = flowGeo.attributes.position.array;
  const drift = state.thetaA * 0.14;

  for (let i = 0; i < FLOW_N; i++) {
    const right = i % 2 === 0;
    const k = Math.floor(i / 2) / (FLOW_N / 2);

    /* Saat salah, partikel bergetar di tempat: tidak ada aliran bersih. */
    let u = mode === 'wrong' ? k + 0.05 * Math.sin(time * 4 + i * 0.7) : k + drift;
    u = ((u % 1) + 1) % 1;

    const a = right ? -Math.PI / 2 + u * Math.PI : -Math.PI / 2 - u * Math.PI;
    const cx = right ? GEAR_X : -GEAR_X;
    let px = cx + Math.cos(a) * rGap;
    let py = GEAR_Y + Math.sin(a) * rGap;

    /* Ujung busur ditarik ke mulut port: masuk di bawah, keluar di atas. */
    const pinch = Math.pow(1 - Math.sin(Math.PI * u), 4);
    const mouthY = u < 0.5 ? 0.78 : 2.52;
    px = lerp(px, 0, pinch);
    py = lerp(py, mouthY, pinch);

    arr[i * 3] = px;
    arr[i * 3 + 1] = py;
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
  ctx.fillStyle = THEME.panel;
  ctx.fill();
  ctx.strokeStyle = THEME.border;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.strokeStyle = THEME.borderSoft;
  ctx.lineWidth = 1.5;
  roundRect(12, 12, w - 24, h - 24, 9);
  ctx.stroke();

  const title = 'TANPA KATUP';
  const shown = Math.max(0, Math.min(title.length, Math.floor((time - 0.1) * 11)));
  ctx.fillStyle = THEME.text;
  ctx.font = '800 50px ' + SANS;
  ctx.textBaseline = 'alphabetic';
  const ty = 92;
  ctx.fillText(title.slice(0, shown), 34, ty);
  if (shown < title.length) {
    const tw = ctx.measureText(title.slice(0, shown)).width;
    ctx.fillRect(37 + tw, ty - 38, 22, 44);
  }

  ctx.fillStyle = THEME.accent;
  ctx.font = '600 25px ' + SANS;
  ctx.fillText('pompa ini hanya punya', 34, 148);
  ctx.fillStyle = THEME.sub;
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

  ctx.strokeStyle = THEME.leader;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx + w / 2, by + h / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(ax, ay, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = THEME.dot;
  ctx.fill();
  ctx.strokeStyle = THEME.text;
  ctx.lineWidth = 2;
  ctx.stroke();

  roundRect(bx, by, w, h, 10);
  ctx.fillStyle = THEME.panel;
  ctx.fill();
  ctx.strokeStyle = THEME.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = THEME.text;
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
  ctx.fillStyle = THEME.subBg;
  ctx.fill();

  ctx.fillStyle = THEME.text;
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
      ctx.fillStyle = isWrong ? THEME.warn : THEME.border;
      ctx.fill();
      ctx.fillStyle = isWrong ? THEME.wrongInk : THEME.rightInk;
    } else {
      ctx.fillStyle = THEME.chipBg;
      ctx.fill();
      ctx.strokeStyle = THEME.chipBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = THEME.chipText;
    }
    ctx.textBaseline = 'middle';
    ctx.fillText(s.label, x + pad, y + h / 2 + 1);
    x += w + gap;
  });
  ctx.globalAlpha = 1;
}

function drawProgress(time) {
  const y = H - 6;
  ctx.fillStyle = THEME.progressTrack;
  ctx.fillRect(0, y, W, 6);
  ctx.fillStyle = THEME.progressFill;
  ctx.fillRect(0, y, W * clamp(time / END_T, 0, 1), 6);
}

function drawEndCard(time) {
  const a = clamp((time - CATCH_T) / 0.8, 0, 1) * (1 - clamp((time - (END_T - 1.4)) / 0.6, 0, 1));
  if (a <= 0.01) return;

  ctx.globalAlpha = a;
  ctx.fillStyle = THEME.scrim;
  ctx.fillRect(0, 0, W, H);

  const w = 596;
  const h = 268;
  const x = (W - w) / 2;
  const y = H * 0.38;

  roundRect(x, y, w, h, 16);
  ctx.fillStyle = THEME.panel;
  ctx.fill();
  ctx.strokeStyle = THEME.border;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  ctx.fillStyle = THEME.warn;
  ctx.font = '700 15px ' + MONO;
  ctx.fillText('TAPI', x + 32, y + 44);

  ctx.fillStyle = THEME.text;
  ctx.font = '600 25px ' + SANS;
  ctx.fillText('cairan berserat atau berlumpur', x + 32, y + 88);
  ctx.fillText('bisa membuat gigi macet', x + 32, y + 126);

  ctx.strokeStyle = THEME.borderSoft;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 32, y + 158);
  ctx.lineTo(x + w - 32, y + 158);
  ctx.stroke();

  ctx.fillStyle = THEME.accent;
  ctx.font = '500 21px ' + SANS;
  ctx.fillText('episode berikutnya: pompa sentrifugal', x + 32, y + 194);

  ctx.fillStyle = THEME.dim;
  ctx.font = '700 11px ' + MONO;
  ctx.fillText('DUA RODA GIGI · SATU ALIRAN', x + 32, y + 232);

  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;
}

function drawFade(time) {
  const a = clamp((time - (END_T - 1.8)) / 1.6, 0, 1);
  if (a <= 0) return;
  ctx.fillStyle = 'rgba(' + THEME.fadeRgb + ',' + a.toFixed(3) + ')';
  ctx.fillRect(0, 0, W, H);
}

function drawScanlines() {
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  for (let y = 0; y < H; y += 4) {
    ctx.fillRect(0, y, W, 1);
  }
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

function drawShotBadge(cur, time) {
  const start = cur.shot.t;
  const end = cur.index + 1 < SHOTS.length ? SHOTS[cur.index + 1].t : CATCH_T;
  const alpha = Math.min(1, (time - start) / 0.12) * Math.min(1, Math.max(0, (end - time) / 0.12));
  if (alpha <= 0.01) return;

  const total = String(SHOTS.length).padStart(2, '0');
  const label = String(cur.index + 1).padStart(2, '0') + '/' + total + '  ' + cur.shot.name;
  ctx.font = '700 11px ' + MONO;
  const h = 30;
  const w = ctx.measureText(label).width + 24;
  const x = 28;
  const y = 152;

  ctx.globalAlpha = alpha;
  roundRect(x, y, w, h, 8);
  ctx.fillStyle = THEME.panel;
  ctx.fill();
  ctx.strokeStyle = THEME.chipBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = THEME.accent;
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 12, y + h / 2 + 1);
  ctx.globalAlpha = 1;
}

const lowCanvas = document.createElement('canvas');
lowCanvas.width = W / 2;
lowCanvas.height = H / 2;
const lowCtx = lowCanvas.getContext('2d');

function drawOverlay(time) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (state.pixel > 1) {
    lowCtx.imageSmoothingEnabled = false;
    lowCtx.drawImage(renderer.domElement, 0, 0, lowCanvas.width, lowCanvas.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(lowCanvas, 0, 0, CW, CH);
    ctx.imageSmoothingEnabled = true;
  } else {
    ctx.drawImage(renderer.domElement, 0, 0, CW, CH);
  }
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  ctx.drawImage(vignette, 0, 0, W, H);

  drawTitle(time);

  const step = activeStep(time);
  if (step && step.alpha > 0.01) {
    const p = project(step.step.anchor);
    ctx.globalAlpha = step.alpha;
    drawLabel(step.step.label, clamp(p.x, 30, W - 30), clamp(p.y, 90, H - 90));
    ctx.globalAlpha = 1;
    drawSubtitle(step.step.sub, step.alpha);
  }

  const shot = shotAt(time);
  if (shot) {
    drawShotBadge(shot, time);
    const end = shot.index + 1 < SHOTS.length ? SHOTS[shot.index + 1].t : CATCH_T;
    const a = Math.min(1, (time - shot.shot.t) / 0.18) * Math.min(1, Math.max(0, (end - time) / 0.18));
    drawSubtitle(shot.shot.sub, a);
  } else {
    const stage = activeStage(time);
    if (stage && stage.alpha > 0.01) {
      drawSubtitle(stage.stage.sub, stage.alpha);
    }
  }

  drawChips(time);
  drawEndCard(time);
  drawProgress(time);
  if (state.scanlines) drawScanlines();
  drawFade(time);
}

/* ---------- gaya visual ---------- */

function applyStyle(id) {
  const st = STYLES[id] ? STYLES[id] : STYLES.cel;
  state.style = id in STYLES ? id : 'cel';

  scene.background.setHex(st.bg);
  scene.fog.color.setHex(st.bg);
  scene.fog.near = st.fogNear;
  scene.fog.far = st.fogFar;

  hemi.intensity = st.lights.hemi;
  key.intensity = st.lights.key;
  rim.intensity = st.lights.rim;
  fill.intensity = st.lights.fill;

  const palette = Object.assign({}, PALETTE_DEFAULT, st.roles);
  const kind = st.kind || 'toon';

  Object.keys(MATS).forEach(function (role) {
    if (palette[role] !== undefined) MATS[role].color.setHex(palette[role]);
  });

  if (kind === 'toon') {
    Object.keys(ROLE_MESHES).forEach(function (role) {
      const base = MATS[role];
      if (!base) return;
      ROLE_MESHES[role].forEach(function (m) {
        if (m.material !== base) {
          m.material = base;
          m.material.needsUpdate = true;
        }
      });
    });
    frontActive = MATS.front;
    scene.environment = null;
  } else {
    Object.keys(ROLE_MESHES).forEach(function (role) {
      const color = palette[role];
      if (color === undefined) return;
      const m = pbrMat(role, color, kind, !!st.flat);
      ROLE_MESHES[role].forEach(function (mesh2) {
        if (mesh2.material !== m) mesh2.material = m;
      });
    });
    frontActive = pbrMat('front', palette.front, kind, !!st.flat);
    scene.environment = ensureEnv();
  }

  const wantTM = kind === 'toon' ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
  if (renderer.toneMapping !== wantTM) {
    renderer.toneMapping = wantTM;
    scene.traverse(function (o) {
      if (o.material && o.material.needsUpdate !== undefined) o.material.needsUpdate = true;
    });
  }
  renderer.toneMappingExposure = st.exposure || 1;

  LINE.color.setHex(st.line);
  LINE_SOFT.color.setHex(st.line);
  LINE_SOFT.opacity = st.lineSoft;
  OUTLINES.forEach(function (l) {
    l.visible = !!st.outline;
  });

  bench.visible = !!st.bench;
  benchLip.visible = !!st.bench;
  matBorder.visible = !!st.bench;
  matSurface.visible = !!st.bench;

  board.material.map = st.boardTexture ? pegTex : null;
  board.material.color.setHex(st.boardTexture ? 0xffffff : st.boardColor);
  board.material.needsUpdate = true;

  if (renderer.shadowMap.enabled !== !!st.shadows) {
    renderer.shadowMap.enabled = !!st.shadows;
    scene.traverse(function (o) {
      if (o.material && o.material.needsUpdate !== undefined) o.material.needsUpdate = true;
    });
  }

  THEME = Object.assign({}, UI_DEFAULT, st.ui);
  state.pixel = st.pixel || 1;
  state.scanlines = !!st.scanlines;
  state.minOpen = st.open || 0;

  const buttons = document.querySelectorAll('[data-style]');
  for (let i = 0; i < buttons.length; i++) {
    const on = buttons[i].getAttribute('data-style') === state.style;
    buttons[i].className = 'pill' + (on ? ' active' : '');
    buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  renderOnce();
  return state.style;
}

window.__style = applyStyle;

function buildStyleButtons() {
  const host = document.getElementById('styles');
  if (!host) return;
  STYLE_ORDER.forEach(function (id) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pill';
    b.setAttribute('data-style', id);
    b.textContent = STYLES[id].name;
    b.addEventListener('click', function () {
      applyStyle(id);
    });
    host.appendChild(b);
  });
}

function buildSizeButtons() {
  const host = document.getElementById('sizes');
  if (!host) return;
  const options = [
    { h: 1920, label: '1080×1920' },
    { h: 1280, label: '720×1280' }
  ];
  options.forEach(function (o) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pill';
    b.setAttribute('data-size', String(o.h));
    b.textContent = o.label;
    b.addEventListener('click', function () {
      setSize(o.h);
    });
    host.appendChild(b);
  });
}

/* ---------- kamera dan daftar shot ---------- */

const DEFAULT_CAM = { pos: [6.2, 4.7, 10.0], look: [0, 1.45, 0], fov: 30 };

/* Babak bukti dipecah jadi shot pendek: makro, potongan samping, dan kembali ke
   bingkai utuh. Tiap shot satu kamera, satu gagasan — pola yang sama dengan
   referensi yang dibedah, tetapi tanpa memindahkan objek sedikit pun. */
const SHOTS = [
  {
    t: FLOW_T,
    name: 'BUKTI',
    sub: 'Dengan arah yang benar, cairan naik dari bawah ke atas.',
    cam: { pos: [6.2, 4.7, 10.0], look: [0, 1.45, 0], fov: 30 }
  },
  {
    t: 31.9,
    name: 'KONTAK GIGI',
    sub: 'Di tengah, kedua gigi mengunci dan jadi sekat.',
    cam: { pos: [2.95, 3.65, 5.4], look: [0.05, 1.65, 0.2], fov: 30 }
  },
  {
    t: 33.2,
    name: 'RUANG MENYEMPIT',
    sub: 'Ruang antar-gigi mengecil, cairan terdorong keluar.',
    cam: { pos: [3.6, 4.3, 3.4], look: [0.55, 1.65, 0.15], fov: 30 }
  },
  {
    t: 34.5,
    name: 'SISI SEBERANG',
    sub: 'Sisi seberang membuka celah dan menyedot cairan baru.',
    cam: { pos: [-3.6, 4.3, 3.4], look: [-0.55, 1.65, 0.15], fov: 30 }
  },
  {
    t: 35.6,
    name: 'PORT MASUK',
    sub: 'Cairan masuk dari port bawah.',
    cam: { pos: [2.2, 2.2, 4.8], look: [0, 0.8, 0.55], fov: 30 }
  },
  {
    t: 36.8,
    name: 'ALIRAN',
    sub: 'Aliran naik mengelilingi kedua gigi.',
    cam: { pos: [-4.6, 1.9, 3.4], look: [0, 1.9, 0], fov: 32 }
  },
  {
    t: 38.0,
    name: 'PORT KELUAR',
    sub: 'Keluar dari port atas, terus-menerus.',
    cam: { pos: [2.4, 4.1, 5.0], look: [0, 2.5, 0.55], fov: 30 }
  },
  {
    t: 39.2,
    name: 'UTUH',
    sub: 'Dua gigi, satu aliran, tanpa satu katup pun.',
    cam: { pos: [6.2, 4.7, 10.0], look: [0, 1.45, 0], fov: 30 }
  }
];

function shotAt(time) {
  if (time < FLOW_T || time >= CATCH_T) return null;
  let index = -1;
  for (let i = 0; i < SHOTS.length; i++) {
    if (time >= SHOTS[i].t) index = i;
  }
  if (index < 0) return null;
  return { shot: SHOTS[index], index: index };
}

function applyCamera(time) {
  const cur = shotAt(time);
  const c = cur ? cur.shot.cam : DEFAULT_CAM;
  camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
  if (camera.fov !== c.fov) {
    camera.fov = c.fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(c.look[0], c.look[1], c.look[2]);
}

/* ---------- render ---------- */

function renderOnce() {
  updateGears();
  updateCasing(state.t);
  updateFlow(state.t);
  applyCamera(state.t);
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
  if (voEl) {
    voEl.pause();
    voEl.currentTime = 0;
  }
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
  if (voEl && voEl.src) {
    if (state.paused) {
      voEl.pause();
    } else if (state.recording) {
      voEl.play().catch(function () {});
    }
  }
});

/* ---------- ukuran kanvas ---------- */

function setSize(height) {
  if (state.recording) {
    document.getElementById('status').textContent = 'Ukuran tidak bisa diubah saat merekam.';
    return [CW, CH];
  }
  CH = height === 1280 ? 1280 : 1920;
  CW = Math.round((CH * 9) / 16);
  canvas.width = CW;
  canvas.height = CH;
  renderer.setSize(CW, CH, false);
  camera.aspect = CW / CH;
  camera.updateProjectionMatrix();
  SCALE = CW / W;

  const label = document.getElementById('resLabel');
  if (label) label.textContent = CW + '×' + CH;

  const buttons = document.querySelectorAll('[data-size]');
  for (let i = 0; i < buttons.length; i++) {
    const on = Number(buttons[i].getAttribute('data-size')) === CH;
    buttons[i].className = 'pill' + (on ? ' active' : '');
    buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  renderOnce();
  return [CW, CH];
}

window.__size = setSize;

/* ---------- audio: VO atau musik ---------- */

const voEl = document.getElementById('vo');
const audioInput = document.getElementById('audioFile');
const audioInfo = document.getElementById('audioInfo');
let audioCtx = null;
let audioDest = null;
let audioNode = null;
let audioName = '';

function ensureAudioGraph() {
  if (!voEl || !voEl.src) return false;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  if (!audioCtx) {
    audioCtx = new AC();
    audioNode = audioCtx.createMediaElementSource(voEl);
    audioDest = audioCtx.createMediaStreamDestination();
    audioNode.connect(audioDest);
    audioNode.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(function () {});
  }
  return true;
}

if (audioInput) {
  audioInput.addEventListener('change', function () {
    const file = audioInput.files && audioInput.files[0];
    if (!file) return;
    audioName = file.name;
    if (voEl.src) URL.revokeObjectURL(voEl.src);
    voEl.src = URL.createObjectURL(file);
    voEl.load();
    voEl.addEventListener('loadedmetadata', function () {
      if (!audioInfo) return;
      const d = voEl.duration;
      const warn = d < END_T - 1 ? ' · lebih pendek dari ' + END_T + ' dtk' : '';
      audioInfo.textContent = audioName + ' · ' + d.toFixed(1) + ' dtk' + warn;
    }, { once: true });
    if (audioInfo) audioInfo.textContent = audioName + ' · memuat…';
  });
}

/* ---------- subtitle .srt ---------- */

function srtTime(seconds) {
  const ms = Math.max(0, Math.round(seconds * 1000));
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  const pad = function (n, n2) {
    return String(n).padStart(n2, '0');
  };
  return pad(h, 2) + ':' + pad(m, 2) + ':' + pad(s, 2) + ',' + pad(r, 3);
}

function buildSrt() {
  const cues = [];
  STEPS.forEach(function (s, i) {
    const end = i + 1 < STEPS.length ? STEPS[i + 1].t : REVEAL_T;
    cues.push({ start: s.t, end: end, text: s.sub });
  });
  STAGES.forEach(function (s, i) {
    const end = i + 1 < STAGES.length ? STAGES[i + 1].t : CATCH_T - 0.2;
    cues.push({ start: s.t, end: end, text: s.sub });
  });
  cues.push({
    start: CATCH_T,
    end: END_T,
    text: 'TAPI: cairan berserat atau berlumpur bisa membuat gigi macet. Episode berikutnya: pompa sentrifugal.'
  });
  cues.sort(function (a, b) {
    return a.start - b.start;
  });
  return cues
    .map(function (c, i) {
      return (i + 1) + '\n' + srtTime(c.start) + ' --> ' + srtTime(c.end) + '\n' + c.text + '\n';
    })
    .join('\n');
}

const srtBtn = document.getElementById('srtBtn');
if (srtBtn) {
  srtBtn.addEventListener('click', function () {
    const blob = new Blob([buildSrt()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pompa-gigi.srt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 4000);
  });
}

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
  const videoStream = canvas.captureStream(30);
  const tracks = videoStream.getVideoTracks();

  /* Audio ikut rekaman hanya bila ada berkas VO/musik yang dipilih. */
  if (voEl && voEl.src && ensureAudioGraph()) {
    const at = audioDest.stream.getAudioTracks();
    for (let i = 0; i < at.length; i++) tracks.push(at[i]);
  }
  const stream = new MediaStream(tracks);

  try {
    const bitrate = CH >= 1920 ? 12000000 : 6000000;
    mediaRecorder = mime
      ? new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: bitrate })
      : new MediaRecorder(stream, { videoBitsPerSecond: bitrate });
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
  if (voEl && voEl.src) {
    voEl.currentTime = 0;
    voEl.play().catch(function () {});
  }
  mediaRecorder.start();
}

function stopRecording() {
  if (voEl && voEl.src) voEl.pause();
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
    style: state.style,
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
    shot: shotAt(state.t) ? shotAt(state.t).index + 1 : 0,
    camera: [
      Math.round(camera.position.x * 100) / 100,
      Math.round(camera.position.y * 100) / 100,
      Math.round(camera.position.z * 100) / 100
    ],
    fov: Math.round(camera.fov * 10) / 10,
    frontOpacity: Math.round((frontActive || MATS.front).opacity * 100) / 100,
    canvas: [CW, CH],
    scale: Math.round(SCALE * 100) / 100,
    flowMode: flowMode(state.t)
  };
};

/* ---------- mulai ---------- */

buildSizeButtons();
setSize(1920);
buildStyleButtons();
restart();
applyStyle('cel');
requestAnimationFrame(loop);
