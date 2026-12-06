import * as THREE from 'three';

function createMetallicFlakeRoughnessMap(maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#343434';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle deterministic automotive metallic micro-flake sparkle
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 4200; i += 1) {
    const x = Math.floor(rand() * 256);
    const y = Math.floor(rand() * 256);
    const v = 38 + Math.floor(rand() * 34);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 1, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(14, 14);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createTireTextures(maxAnisotropy = 4) {
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = 512;
  colorCanvas.height = 512;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bctx = bumpCanvas.getContext('2d');

  // Rich matte rubber base
  ctx.fillStyle = '#171a20';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#909090';
  bctx.fillRect(0, 0, 512, 512);

  // Sidewall micro-ribs & rim protector ring shading (u near edges)
  ctx.fillStyle = '#12151a';
  ctx.fillRect(0, 0, 96, 512);
  ctx.fillRect(416, 0, 96, 512);

  ctx.strokeStyle = '#252a33';
  ctx.lineWidth = 2;
  [36, 54, 72, 440, 458, 476].forEach((x) => {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  });

  // 4 deep circumferential rain channels in tread center
  ctx.fillStyle = '#090b0e';
  bctx.fillStyle = '#181818';
  [162, 222, 290, 350].forEach((x) => {
    ctx.fillRect(x, 0, 14, 512);
    bctx.fillRect(x, 0, 14, 512);
  });

  // Directional V-sport tread blocks
  ctx.strokeStyle = '#0a0c10';
  bctx.strokeStyle = '#242424';
  ctx.lineWidth = 8;
  bctx.lineWidth = 8;
  for (let y = -512; y < 1024; y += 24) {
    ctx.beginPath();
    ctx.moveTo(108, y);
    ctx.lineTo(256, y + 34);
    ctx.lineTo(404, y);
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(108, y);
    bctx.lineTo(256, y + 34);
    bctx.lineTo(404, y);
    bctx.stroke();
  }

  // Fine shoulder sipes
  ctx.strokeStyle = '#21262f';
  bctx.strokeStyle = '#555555';
  ctx.lineWidth = 2.5;
  bctx.lineWidth = 2.5;
  for (let y = 0; y < 512; y += 12) {
    ctx.beginPath();
    ctx.moveTo(88, y);
    ctx.lineTo(138, y + 9);
    ctx.moveTo(424, y);
    ctx.lineTo(374, y + 9);
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(88, y);
    bctx.lineTo(138, y + 9);
    bctx.moveTo(424, y);
    bctx.lineTo(374, y + 9);
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 7);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(1, 7);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

function createGrilleHoneycombTexture(maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#05070b';
  ctx.fillRect(0, 0, 256, 128);

  ctx.strokeStyle = '#263040';
  ctx.lineWidth = 3.2;
  const r = 10;
  const dx = r * 1.75;
  const dy = r * 1.5;

  for (let row = -1; row < 12; row += 1) {
    for (let col = -1; col < 18; col += 1) {
      const cx = col * dx + (row % 2 === 0 ? 0 : dx * 0.5);
      const cy = row * dy;
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const a = (Math.PI / 3) * i + Math.PI / 6;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3.2, 1.6);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createBrakeRotorTexture(maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const cx = 256;
  const cy = 256;
  const grad = ctx.createRadialGradient(cx, cy, 62, cx, cy, 248);
  grad.addColorStop(0, '#334155');
  grad.addColorStop(0.28, '#334155');
  grad.addColorStop(0.3, '#dce4ee');
  grad.addColorStop(0.86, '#b8c3d2');
  grad.addColorStop(0.95, '#7c8899');
  grad.addColorStop(1, '#475569');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Machined concentric turning lines
  for (let r = 82; r < 244; r += 2.5) {
    ctx.strokeStyle = r % 10 < 2.5 ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.18)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Swept cross-drilled sport ventilation holes
  ctx.fillStyle = '#141923';
  for (let i = 0; i < 18; i += 1) {
    const baseAngle = (i / 18) * Math.PI * 2;
    [114, 146, 178, 212].forEach((radius, idx) => {
      const a = baseAngle + idx * 0.11;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, 4.8, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createDashboardScreenTexture(maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#050d17';
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, 496, 176);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 44px sans-serif';
  ctx.fillText('21.5°C', 28, 90);
  ctx.fillStyle = '#fbbf24';
  ctx.font = '600 18px sans-serif';
  ctx.fillText('CLIMATRONIC · D&T CARS', 28, 140);

  // Digital gauge arc
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(414, 96, 46, Math.PI * 0.78, Math.PI * 2.1);
  ctx.stroke();
  ctx.fillStyle = '#f1f5f9';
  ctx.font = '700 22px monospace';
  ctx.fillText('OK', 398, 104);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createClusterTexture(maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#040912';
  ctx.fillRect(0, 0, 512, 160);

  // Twin virtual cockpit dials
  [120, 392].forEach((cx, idx) => {
    ctx.strokeStyle = idx === 0 ? '#38bdf8' : '#fbbf24';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, 86, 52, Math.PI * 0.75, Math.PI * 2.25);
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 24px monospace';
    ctx.fillText(idx === 0 ? '0' : '850', cx - (idx === 0 ? 8 : 24), 94);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 12px sans-serif';
    ctx.fillText(idx === 0 ? 'km/h' : 'RPM', cx - 16, 118);
  });

  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 14px monospace';
  ctx.fillText('DIAGNOSTIKA OK', 194, 86);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createLicensePlateTexture(maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 252, 60);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(4, 4, 30, 56);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 13px sans-serif';
  ctx.fillText('SK', 10, 50);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 30px monospace';
  ctx.fillText('BA-DT888', 46, 44);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

/**
 * Vytvorí plynulo 3D tvarovaný povrch z mriežky bodov [u][v]
 * pre hladké dvojito zakrivené automobilové panely bez ostrých hrán.
 */
function createParametricSurface(uSegs, vSegs, evalPoint) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iu = 0; iu <= uSegs; iu += 1) {
    const u = iu / uSegs;
    for (let iv = 0; iv <= vSegs; iv += 1) {
      const v = iv / vSegs;
      const [x, y, z] = evalPoint(u, v);
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const rowLen = vSegs + 1;
  for (let iu = 0; iu < uSegs; iu += 1) {
    for (let iv = 0; iv < vSegs; iv += 1) {
      const a = iu * rowLen + iv;
      const b = (iu + 1) * rowLen + iv;
      const c = (iu + 1) * rowLen + (iv + 1);
      const d = iu * rowLen + (iv + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Šírka karosérie v pôdoryse podľa Z (-2.25 zadok až +2.25 predok)
 * so svalnatými blatníkmi nad kolesami (+1.32 a -1.34) a aerodynamickým zaoblením.
 */
function bodyHalfWidthAtZ(z) {
  const base = 0.91;
  const frontFlare = 0.088 * Math.exp(-Math.pow((z - 1.32) / 0.5, 2));
  const rearFlare = 0.105 * Math.exp(-Math.pow((z + 1.32) / 0.56, 2));
  const noseTaper = z > 1.52 ? Math.pow((z - 1.52) / 0.74, 2) * 0.25 : 0;
  const tailTaper = z < -1.56 ? Math.pow((-1.56 - z) / 0.72, 2) * 0.19 : 0;
  return base + frontFlare + rearFlare - noseTaper - tailTaper;
}

/**
 * Klinová bočná línia okien (beltline) s elegantným klesaním kapoty dopredu.
 */
function beltlineHeightAtZ(z) {
  if (z > 0.92) {
    const t = Math.min(1, (z - 0.92) / 1.34);
    return 0.955 - 0.275 * Math.pow(t, 1.5);
  }
  const t = Math.max(0, Math.min(1, (0.92 - z) / 3.16));
  return 0.955 + 0.095 * Math.sin(t * Math.PI * 0.78);
}

/**
 * Spodný profil boku karosérie s presnými kruhovými výrezmi blatníkov.
 */
function lowerEdgeYAtZ(z) {
  const frontWheelDist = Math.abs(z - 1.32);
  const rearWheelDist = Math.abs(z + 1.34);
  const archR = 0.442;
  let y = 0.225;

  if (frontWheelDist < archR) {
    const archY = 0.388 + Math.sqrt(Math.max(0, archR * archR - frontWheelDist * frontWheelDist));
    y = Math.max(y, archY);
  }
  if (rearWheelDist < archR) {
    const archY = 0.388 + Math.sqrt(Math.max(0, archR * archR - rearWheelDist * rearWheelDist));
    y = Math.max(y, archY);
  }
  if (z > 1.84) y += (z - 1.84) * 0.16;
  if (z < -1.84) y += (-1.84 - z) * 0.19;
  return y;
}

function createHelicalSpringGeometry(radius, height, turns, tubeRadius) {
  const pts = [];
  const steps = turns * 14;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, (t - 0.5) * height, Math.sin(angle) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, steps, tubeRadius, 8, false);
}

function createCurvedCaliperGeometry() {
  const shape = new THREE.Shape();
  const rInner = 0.145;
  const rOuter = 0.228;
  const aStart = -0.48;
  const aEnd = 0.54;
  shape.absarc(0, 0, rOuter, aStart, aEnd, false);
  shape.absarc(0, 0, rInner, aEnd, aStart, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.088,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 3,
    curveSegments: 16
  });
  geo.center();
  geo.rotateY(Math.PI / 2);
  return geo;
}

function createSportSeatGeometry() {
  // Side-view ergonomic sport bucket seat profile extruded across width
  const s = new THREE.Shape();
  s.moveTo(-0.24, 0.0);
  s.lineTo(0.24, 0.02);
  s.quadraticCurveTo(0.29, 0.07, 0.24, 0.13);
  s.lineTo(-0.08, 0.14);
  s.quadraticCurveTo(-0.14, 0.36, -0.22, 0.66);
  s.quadraticCurveTo(-0.24, 0.78, -0.18, 0.8);
  s.quadraticCurveTo(-0.12, 0.78, -0.09, 0.65);
  s.quadraticCurveTo(-0.02, 0.38, 0.02, 0.16);
  s.lineTo(-0.24, 0.12);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3
  });
  geo.translate(0, 0, -0.21);
  geo.rotateY(-Math.PI / 2);
  return geo;
}

function tagZone(object, zoneId) {
  object.traverse((child) => {
    if (child.isMesh) {
      child.userData.zoneId = zoneId;
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

/**
 * Vysoko realistický procedurálny 3D model moderného Gran Turismo sportbacku (~4.6 m):
 * - Dvojito zakrivené lakované panely s metalickým clearcoatom a plynulými rohmi nárazníkov
 * - CNC dvojfarebné 10-lúčové disky, realistický dezén pneumatík s bump mapou,
 *   zakrivené 6-piestikové brzdové strmene, vŕtané kotúče a špirálové pružiny podvozku
 * - Otváracia kapota s hydraulickými vzperami a detailným V6 twin-turbo motorom
 * - Bezrámové zakrivené dvere s ergonomickým interiérom a digitálnym kokpitom
 */
export function createProceduralCar({ isSoftwareGl = false, maxAnisotropy = 4 } = {}) {
  const root = new THREE.Group();
  root.name = 'DTCars_RealisticSportback';

  const flakeRoughnessMap = createMetallicFlakeRoughnessMap(maxAnisotropy);
  const tireTex = createTireTextures(maxAnisotropy);
  const screenTex = createDashboardScreenTexture(maxAnisotropy);
  const clusterTex = createClusterTexture(maxAnisotropy);

  // =========================================================================
  // Showroom PBR Automotive Materials
  // =========================================================================
  const bodyPaintMat = new THREE.MeshPhysicalMaterial({
    color: 0x263549, // Rich metallic slate-steel automotive paint
    metalness: 0.86,
    roughness: 0.24,
    roughnessMap: flakeRoughnessMap,
    clearcoat: 1.0,
    clearcoatRoughness: 0.045,
    reflectivity: 1.0,
    envMapIntensity: 1.85,
    side: THREE.DoubleSide
  });

  const glossBlackMat = new THREE.MeshPhysicalMaterial({
    color: 0x090d14,
    metalness: 0.35,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.07,
    envMapIntensity: 1.5,
    side: THREE.DoubleSide
  });

  const satinTrimMat = new THREE.MeshStandardMaterial({
    color: 0x1e2634,
    metalness: 0.62,
    roughness: 0.34,
    side: THREE.DoubleSide
  });

  const matteCarbonMat = new THREE.MeshStandardMaterial({
    color: 0x10141d,
    metalness: 0.18,
    roughness: 0.74,
    side: THREE.DoubleSide
  });

  const grilleMat = new THREE.MeshStandardMaterial({
    color: 0x242e3d,
    map: createGrilleHoneycombTexture(maxAnisotropy),
    metalness: 0.5,
    roughness: 0.48,
    side: THREE.DoubleSide
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xeaf0f6,
    metalness: 0.98,
    roughness: 0.09,
    envMapIntensity: 1.7
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x071220,
    metalness: 0.14,
    roughness: 0.03,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.0,
    transparent: true,
    opacity: isSoftwareGl ? 0.54 : 0.42,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const clearLensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6f4ff,
    metalness: 0.06,
    roughness: 0.04,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const smokedLensMat = new THREE.MeshPhysicalMaterial({
    color: 0x1a090d,
    metalness: 0.1,
    roughness: 0.06,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x151a23,
    metalness: 0.05,
    roughness: 0.84
  });

  const alcantaraMat = new THREE.MeshStandardMaterial({
    color: 0x202938,
    metalness: 0.08,
    roughness: 0.92
  });

  const engineMetalMat = new THREE.MeshStandardMaterial({
    color: 0xa4aebc,
    metalness: 0.9,
    roughness: 0.24
  });

  const engineCoverMat = new THREE.MeshStandardMaterial({
    color: 0x171e2a,
    metalness: 0.38,
    roughness: 0.44
  });

  const caliperMat = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b,
    metalness: 0.65,
    roughness: 0.2,
    clearcoat: 0.92,
    clearcoatRoughness: 0.08
  });

  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.88,
    roughness: 0.22
  });

  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x1d2128,
    map: tireTex.map,
    bumpMap: tireTex.bumpMap,
    bumpScale: 0.014,
    metalness: 0.04,
    roughness: 0.86
  });

  const rimFaceMat = new THREE.MeshStandardMaterial({
    color: 0xe6edf5,
    metalness: 0.96,
    roughness: 0.12,
    envMapIntensity: 1.7
  });

  const rimInnerMat = new THREE.MeshStandardMaterial({
    color: 0x19202c,
    metalness: 0.78,
    roughness: 0.28
  });

  const rotorMat = new THREE.MeshStandardMaterial({
    color: 0xd8e0ea,
    map: createBrakeRotorTexture(maxAnisotropy),
    metalness: 0.92,
    roughness: 0.22
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xcbe9ff,
    emissiveIntensity: 2.6,
    roughness: 0.06,
    metalness: 0.1
  });

  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 2.6,
    roughness: 0.1,
    metalness: 0.15
  });

  const exhaustMat = new THREE.MeshStandardMaterial({
    color: 0xd6dee8,
    metalness: 0.96,
    roughness: 0.14
  });

  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: 0x38bdf8,
    emissiveMap: screenTex,
    emissiveIntensity: 0.92,
    roughness: 0.16
  });

  const clusterMat = new THREE.MeshStandardMaterial({
    map: clusterTex,
    emissive: 0x38bdf8,
    emissiveMap: clusterTex,
    emissiveIntensity: 0.85,
    roughness: 0.18
  });

  const plateMat = new THREE.MeshStandardMaterial({
    map: createLicensePlateTexture(maxAnisotropy),
    roughness: 0.34,
    metalness: 0.1
  });

  // =========================================================================
  // 1. SEAMLESS SCULPTED PARAMETRIC BODYWORK
  // =========================================================================
  const bodyGroup = new THREE.Group();
  bodyGroup.name = 'SculptedBody_Main';

  // Full structural underbody chassis pan + inner wheel well housings
  const underPan = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.12, 4.02), matteCarbonMat);
  underPan.position.set(0, 0.245, 0.0);
  bodyGroup.add(underPan);

  [
    [0.86, 0.39, 1.32],
    [-0.86, 0.39, 1.32],
    [0.86, 0.39, -1.34],
    [-0.86, 0.39, -1.34]
  ].forEach(([x, y, z]) => {
    const liner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.435, 0.435, 0.38, 28, 1, true, 0, Math.PI),
      matteCarbonMat
    );
    liner.rotation.z = Math.PI / 2;
    liner.rotation.y = Math.PI / 2;
    liner.position.set(x * 0.86, y, z);
    bodyGroup.add(liner);

    // Back plate of wheel well so you never see through the chassis
    const backWall = new THREE.Mesh(new THREE.CircleGeometry(0.43, 24, 0, Math.PI), matteCarbonMat);
    backWall.rotation.y = x > 0 ? Math.PI / 2 : -Math.PI / 2;
    backWall.position.set(x * 0.67, y, z);
    bodyGroup.add(backWall);
  });

  // Sculpted side body panels with muscular character line & lower aero scallop
  function buildSideFlank(sideSign, zStart, zEnd, uSegs = 30) {
    return createParametricSurface(uSegs, 14, (u, v) => {
      const z = THREE.MathUtils.lerp(zStart, zEnd, u);
      const yBottom = lowerEdgeYAtZ(z);
      const yTop = beltlineHeightAtZ(z);
      const y = THREE.MathUtils.lerp(yBottom, yTop, v);
      const halfW = bodyHalfWidthAtZ(z);

      const bulge = Math.sin(v * Math.PI) * 0.062;
      const shoulderCrease = Math.exp(-Math.pow((v - 0.78) / 0.11, 2)) * 0.036;
      const lowerScallop = -Math.exp(-Math.pow((v - 0.24) / 0.14, 2)) * 0.022;
      const lowerTuck = (1 - v) * (1 - v) * 0.068;
      const topTuck = Math.pow(Math.max(0, v - 0.82) / 0.18, 2) * 0.082;
      const x = sideSign * (halfW + bulge + shoulderCrease + lowerScallop - lowerTuck - topTuck);
      return [x, y, z];
    });
  }

  [-1, 1].forEach((side) => {
    // Front fender & rear quarter panel
    const frontFender = new THREE.Mesh(buildSideFlank(side, 0.84, 2.2, 28), bodyPaintMat);
    const rearQuarter = new THREE.Mesh(buildSideFlank(side, -2.2, -0.44, 30), bodyPaintMat);
    bodyGroup.add(frontFender, rearQuarter);

    // Upper fender crown seamlessly bridging side flank to hood shutline
    const fenderTop = new THREE.Mesh(
      createParametricSurface(22, 8, (u, v) => {
        const z = THREE.MathUtils.lerp(0.86, 2.16, u);
        const outerX = side * (bodyHalfWidthAtZ(z) - 0.045);
        const innerX = side * THREE.MathUtils.lerp(0.68, 0.54, u);
        const x = THREE.MathUtils.lerp(outerX, innerX, v);
        const y = beltlineHeightAtZ(z) + Math.sin(v * Math.PI) * 0.032;
        return [x, y, z];
      }),
      bodyPaintMat
    );
    bodyGroup.add(fenderTop);

    // Rear haunch shoulder bridging rear quarter to decklid/rear glass
    const rearHaunch = new THREE.Mesh(
      createParametricSurface(18, 8, (u, v) => {
        const z = THREE.MathUtils.lerp(-2.16, -0.5, u);
        const outerX = side * (bodyHalfWidthAtZ(z) - 0.045);
        const innerX = side * THREE.MathUtils.lerp(0.7, 0.73, u);
        const x = THREE.MathUtils.lerp(outerX, innerX, v);
        const y = beltlineHeightAtZ(z) + Math.sin(v * Math.PI) * 0.038;
        return [x, y, z];
      }),
      bodyPaintMat
    );
    bodyGroup.add(rearHaunch);

    // Sculpted side rocker sill + gloss-black aero skirt blade
    const rocker = new THREE.Mesh(
      createParametricSurface(16, 6, (u, v) => {
        const z = THREE.MathUtils.lerp(-0.48, 0.88, u);
        const y = THREE.MathUtils.lerp(0.22, 0.365, v);
        const x = side * (bodyHalfWidthAtZ(z) - 0.048 + Math.sin(v * Math.PI) * 0.025);
        return [x, y, z];
      }),
      bodyPaintMat
    );
    bodyGroup.add(rocker);

    const skirtBlade = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.044, 1.84), glossBlackMat);
    skirtBlade.position.set(side * 0.925, 0.21, 0.0);
    bodyGroup.add(skirtBlade);

    // Flush wheel-arch flares
    [1.32, -1.34].forEach((wz) => {
      const archTrim = new THREE.Mesh(
        new THREE.TorusGeometry(0.438, 0.024, 12, 36, Math.PI),
        glossBlackMat
      );
      archTrim.rotation.y = Math.PI / 2;
      archTrim.position.set(side * 0.968, 0.388, wz);
      bodyGroup.add(archTrim);
    });

    // Front fender side aero gill vent behind front wheel
    const sideVent = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.16, 0.065), glossBlackMat);
    sideVent.position.set(side * 0.935, 0.56, 0.9);
    sideVent.rotation.x = 0.2;
    bodyGroup.add(sideVent);
  });

  // Wrap-around Curved Front Bumper & Nose Fascia (smoothly meets both fenders!)
  const frontFasciaGeo = createParametricSurface(30, 14, (u, v) => {
    const s = (u - 0.5) * 2; // -1 to +1
    const absS = Math.abs(s);
    const y = THREE.MathUtils.lerp(0.23, 0.72, v);
    const cornerW = bodyHalfWidthAtZ(2.14) + 0.015;
    const x = s * cornerW * (1 - 0.05 * (1 - v) - 0.04 * v * v);
    const zCurve =
      2.31 - 0.21 * Math.pow(absS, 2.2) - Math.pow(Math.max(0, v - 0.42), 1.55) * 0.17;
    return [x, y, zCurve];
  });
  bodyGroup.add(new THREE.Mesh(frontFasciaGeo, bodyPaintMat));

  // Upper nose bridge connecting bumper cleanly to hood front lip
  const noseBridgeGeo = createParametricSurface(24, 6, (u, v) => {
    const s = (u - 0.5) * 2;
    const absS = Math.abs(s);
    const x = s * THREE.MathUtils.lerp(0.66, 0.56, v);
    const z = THREE.MathUtils.lerp(2.22, 2.12, v) - 0.14 * absS * absS;
    const y = THREE.MathUtils.lerp(0.68, 0.71, v) - 0.025 * absS * absS;
    return [x, y, z];
  });
  bodyGroup.add(new THREE.Mesh(noseBridgeGeo, bodyPaintMat));

  // Recessed Hexagonal Sport Honeycomb Grille + Satin-Chrome Surround Frame
  const grilleMesh = new THREE.Mesh(
    createParametricSurface(20, 8, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.54;
      const y = THREE.MathUtils.lerp(0.31, 0.58, v);
      const z = 2.295 - 0.13 * s * s;
      return [x, y, z];
    }),
    grilleMat
  );
  bodyGroup.add(grilleMesh);

  // Sculpted Grille Outer Frame Bars (top & bottom curved chrome accents)
  [0.585, 0.305].forEach((gy) => {
    const pts = [];
    for (let i = 0; i <= 14; i += 1) {
      const s = (i / 14) * 2 - 1;
      pts.push(new THREE.Vector3(s * 0.55, gy, 2.305 - 0.13 * s * s));
    }
    const barGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.011, 8, false);
    bodyGroup.add(new THREE.Mesh(barGeo, chromeMat));
  });

  // Sculpted Front Side Aero Air Curtains + Horizontal Blades
  [-1, 1].forEach((side) => {
    const ventGroup = new THREE.Group();
    ventGroup.position.set(side * 0.67, 0.39, 2.16);
    ventGroup.rotation.y = side * 0.32;
    ventGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.17, 0.07), glossBlackMat));
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.018, 0.085), satinTrimMat);
    fin.position.set(0, 0.01, 0.015);
    ventGroup.add(fin);
    bodyGroup.add(ventGroup);
  });

  // Carbon-gloss front chin splitter with side winglets
  const frontSplitter = new THREE.Mesh(
    createParametricSurface(24, 5, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.9;
      const y = 0.215 + v * 0.025;
      const z = 2.34 - 0.22 * s * s - v * 0.24;
      return [x, y, z];
    }),
    glossBlackMat
  );
  bodyGroup.add(frontSplitter);

  // Wrap-around Sculpted Rear Decklid & Rear Bumper
  const rearDeckGeo = createParametricSurface(26, 12, (u, v) => {
    const s = (u - 0.5) * 2;
    const z = THREE.MathUtils.lerp(-1.54, -2.2, v);
    const halfW = bodyHalfWidthAtZ(z) - 0.045;
    const x = s * halfW;
    const y = THREE.MathUtils.lerp(1.06, 0.955, v) - 0.036 * s * s;
    return [x, y, z];
  });
  bodyGroup.add(new THREE.Mesh(rearDeckGeo, bodyPaintMat));

  const rearBumperGeo = createParametricSurface(30, 14, (u, v) => {
    const s = (u - 0.5) * 2;
    const absS = Math.abs(s);
    const y = THREE.MathUtils.lerp(0.25, 0.96, v);
    const maxW = bodyHalfWidthAtZ(-2.14) + 0.01;
    const x = s * maxW * (1 - 0.03 * v);
    const z = -2.28 + 0.18 * Math.pow(absS, 2.15) + Math.pow(Math.max(0, v - 0.62), 1.5) * 0.12;
    return [x, y, z];
  });
  bodyGroup.add(new THREE.Mesh(rearBumperGeo, bodyPaintMat));

  // Gloss-black integrated ducktail lip spoiler
  const rearSpoiler = new THREE.Mesh(
    createParametricSurface(22, 5, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.74;
      const z = -2.06 - v * 0.15 + 0.09 * s * s;
      const y = 0.975 + v * 0.052 - 0.028 * s * s;
      return [x, y, z];
    }),
    glossBlackMat
  );
  bodyGroup.add(rearSpoiler);

  // Front & Rear SK License Plates with slim black holders
  const frontPlateHolder = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.125, 0.018), glossBlackMat);
  frontPlateHolder.position.set(0, 0.365, 2.295);
  const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.105), plateMat);
  frontPlate.position.set(0, 0.365, 2.306);
  bodyGroup.add(frontPlateHolder, frontPlate);

  const rearPlateHolder = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.125, 0.018), glossBlackMat);
  rearPlateHolder.position.set(0, 0.555, -2.275);
  const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.105), plateMat);
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, 0.555, -2.286);
  bodyGroup.add(rearPlateHolder, rearPlate);

  // =========================================================================
  // 2. FASTBACK GREENHOUSE: PANORAMIC ROOF, CURVED GLASS, SAIL PILLARS & TRIM
  // =========================================================================
  const roofGeo = createParametricSurface(20, 18, (u, v) => {
    const s = (u - 0.5) * 2;
    const z = THREE.MathUtils.lerp(-1.14, 0.38, v);
    const archT = (z + 1.14) / 1.52;
    const halfW = 0.635 + 0.032 * Math.sin(archT * Math.PI);
    const x = s * halfW;
    const roofCrownY = 1.38 + 0.068 * Math.sin(archT * Math.PI) - 0.048 * s * s;
    return [x, roofCrownY, z];
  });
  bodyGroup.add(new THREE.Mesh(roofGeo, glossBlackMat));

  // Painted roof side arches, A-pillars, sculpted C-pillar sail panels & chrome window trim
  [-1, 1].forEach((side) => {
    const railCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.785, 0.96, 0.95),
      new THREE.Vector3(side * 0.665, 1.355, 0.35),
      new THREE.Vector3(side * 0.655, 1.425, -0.35),
      new THREE.Vector3(side * 0.675, 1.325, -1.14),
      new THREE.Vector3(side * 0.805, 1.03, -1.8)
    ]);
    bodyGroup.add(new THREE.Mesh(new THREE.TubeGeometry(railCurve, 36, 0.044, 12, false), bodyPaintMat));

    // Slender chrome upper window daylight opening (DLO) trim
    const trimCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.79, 0.97, 0.88),
      new THREE.Vector3(side * 0.685, 1.335, 0.32),
      new THREE.Vector3(side * 0.675, 1.4, -0.36),
      new THREE.Vector3(side * 0.705, 1.29, -1.1),
      new THREE.Vector3(side * 0.81, 1.045, -1.56)
    ]);
    bodyGroup.add(new THREE.Mesh(new THREE.TubeGeometry(trimCurve, 32, 0.0085, 8, false), chromeMat));

    // Gloss-black B-pillar
    const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.44, 0.088), glossBlackMat);
    bPillar.position.set(side * 0.745, 1.19, -0.46);
    bPillar.rotation.z = side * 0.32;
    bodyGroup.add(bPillar);

    // Sculpted painted C-pillar sail panel behind quarter window
    const cPillar = new THREE.Mesh(
      createParametricSurface(8, 8, (u, v) => {
        const z = THREE.MathUtils.lerp(-1.82, -1.44, u);
        const yBot = beltlineHeightAtZ(z);
        const yTop = THREE.MathUtils.lerp(1.04, 1.22, u);
        const y = THREE.MathUtils.lerp(yBot, yTop, v);
        const x = side * THREE.MathUtils.lerp(bodyHalfWidthAtZ(z) - 0.055, 0.72, v);
        return [x, y, z];
      }),
      bodyPaintMat
    );
    bodyGroup.add(cPillar);

    // Tinted rear quarter triangular glass
    const quarterGlass = new THREE.Mesh(
      createParametricSurface(10, 6, (u, v) => {
        const z = THREE.MathUtils.lerp(-1.48, -0.49, u);
        const yBot = beltlineHeightAtZ(z);
        const yTop = THREE.MathUtils.lerp(1.13, 1.385, Math.pow(u, 0.72));
        const y = THREE.MathUtils.lerp(yBot, yTop, v);
        const x = side * THREE.MathUtils.lerp(bodyHalfWidthAtZ(z) - 0.068, 0.665, v);
        return [x, y, z];
      }),
      glassMat
    );
    quarterGlass.renderOrder = 3;
    bodyGroup.add(quarterGlass);
  });

  // Doubly-curved Windshield + Wiper Blades
  const windshieldGeo = createParametricSurface(20, 14, (u, v) => {
    const s = (u - 0.5) * 2;
    const z = THREE.MathUtils.lerp(0.98, 0.34, v) - 0.082 * s * s * (1 - v * 0.4);
    const halfW = THREE.MathUtils.lerp(0.775, 0.635, v);
    const x = s * halfW;
    const y = THREE.MathUtils.lerp(0.96, 1.38, v) - 0.032 * s * s;
    return [x, y, z];
  });
  const windshield = new THREE.Mesh(windshieldGeo, glassMat);
  windshield.renderOrder = 3;
  bodyGroup.add(windshield);

  // Windshield cowl tray & twin wiper blades
  const cowlTray = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.04, 0.14), matteCarbonMat);
  cowlTray.position.set(0, 0.945, 0.95);
  bodyGroup.add(cowlTray);

  [-0.22, 0.24].forEach((wx) => {
    const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.018), glossBlackMat);
    wiper.position.set(wx, 0.982, 0.925);
    wiper.rotation.y = 0.14;
    wiper.rotation.z = -0.05;
    bodyGroup.add(wiper);
  });

  // Doubly-curved Fastback Rear Window + Top 3rd Brake Light Strip
  const rearGlassGeo = createParametricSurface(20, 14, (u, v) => {
    const s = (u - 0.5) * 2;
    const z = THREE.MathUtils.lerp(-1.12, -1.79, v) + 0.072 * s * s;
    const halfW = THREE.MathUtils.lerp(0.635, 0.765, v);
    const x = s * halfW;
    const y = THREE.MathUtils.lerp(1.365, 1.04, v) - 0.035 * s * s;
    return [x, y, z];
  });
  const rearGlass = new THREE.Mesh(rearGlassGeo, glassMat);
  rearGlass.renderOrder = 3;
  bodyGroup.add(rearGlass);

  // Shark-fin roof antenna
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.quadraticCurveTo(0.08, 0.058, 0.16, 0.072);
  finShape.lineTo(0.18, 0);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.02,
    bevelEnabled: true,
    bevelSize: 0.004,
    bevelThickness: 0.004
  });
  finGeo.rotateY(Math.PI / 2);
  finGeo.translate(-0.01, 1.392, -0.78);
  bodyGroup.add(new THREE.Mesh(finGeo, glossBlackMat));

  tagZone(bodyGroup, 'body');
  root.add(bodyGroup);

  // =========================================================================
  // 3. MATRIX LED HEADLIGHTS & 3D SMOKED OLED TAILLIGHTS (body zone)
  // =========================================================================
  const lightsGroup = new THREE.Group();
  lightsGroup.name = 'MatrixLights_Assembly';

  [-1, 1].forEach((side) => {
    const hlGroup = new THREE.Group();
    hlGroup.position.set(side * 0.64, 0.675, 2.09);
    hlGroup.rotation.y = side * 0.28;
    hlGroup.rotation.z = side * -0.05;

    // Sleek sculpted dark optical bucket
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.115, 0.18), glossBlackMat);
    hlGroup.add(housing);

    // Chrome inner reflector trim
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.082, 0.02), chromeMat);
    bezel.position.set(0, 0, 0.075);
    hlGroup.add(bezel);

    // Signature sharp twin-angle LED DRL light blade
    const drlLower = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.018, 0.026), headlightMat);
    drlLower.position.set(0, -0.036, 0.088);
    hlGroup.add(drlLower);

    const drlHook = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.072, 0.026), headlightMat);
    drlHook.position.set(side * 0.185, -0.004, 0.088);
    drlHook.rotation.z = side * -0.18;
    hlGroup.add(drlHook);

    // Triple Matrix LED crystalline projector optics
    [-0.1, 0.01, 0.11].forEach((ox) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.005, 8, 18), chromeMat);
      ring.position.set(ox, 0.01, 0.084);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.036, 18), headlightMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(ox, 0.01, 0.078);
      hlGroup.add(ring, lens);
    });

    // Clear polycarbonate sculpted outer lens
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.018), clearLensMat);
    cover.position.set(0, 0, 0.098);
    cover.renderOrder = 4;
    hlGroup.add(cover);

    lightsGroup.add(hlGroup);
  });

  // Smoked full-width rear light housing + glowing 3D OLED light blade
  const rearLightHousing = new THREE.Mesh(
    createParametricSurface(26, 5, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.81;
      const y = 0.805 + v * 0.095;
      const z = -2.248 + 0.15 * s * s;
      return [x, y, z];
    }),
    glossBlackMat
  );
  lightsGroup.add(rearLightHousing);

  const rearLightBar = new THREE.Mesh(
    createParametricSurface(26, 4, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.79;
      const y = 0.842 + v * 0.024;
      const z = -2.256 + 0.148 * s * s;
      return [x, y, z];
    }),
    taillightMat
  );
  lightsGroup.add(rearLightBar);

  // Outer smoked lens covering full-width taillight assembly
  const rearLensCover = new THREE.Mesh(
    createParametricSurface(26, 5, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.815;
      const y = 0.805 + v * 0.095;
      const z = -2.264 + 0.15 * s * s;
      return [x, y, z];
    }),
    smokedLensMat
  );
  rearLensCover.renderOrder = 4;
  lightsGroup.add(rearLensCover);

  // 3D vertical OLED signature segments on left & right rear clusters
  [-1, 1].forEach((side) => {
    [0.54, 0.62, 0.7].forEach((ox) => {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.068, 0.024), taillightMat);
      seg.position.set(side * ox, 0.852, -2.252 + 0.15 * ox * ox);
      seg.rotation.y = side * -0.22;
      lightsGroup.add(seg);
    });
  });

  // High-mount 3rd LED brake light at top of rear glass
  const thirdBrake = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.016, 0.022), taillightMat);
  thirdBrake.position.set(0, 1.355, -1.16);
  lightsGroup.add(thirdBrake);

  tagZone(lightsGroup, 'body');
  root.add(lightsGroup);

  // =========================================================================
  // 4. DETAILED V6 TWIN-TURBO ENGINE BAY & ARTICULATED HOOD (engine zone)
  // =========================================================================
  const engineBayGroup = new THREE.Group();
  engineBayGroup.name = 'EngineBay_Detailed';

  const bayTub = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.1, 1.18), matteCarbonMat);
  bayTub.position.set(0, 0.42, 1.44);
  engineBayGroup.add(bayTub);

  // Aluminum engine block + sculpted acoustic cover + cooling ribs
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.74), engineMetalMat);
  block.position.set(0, 0.62, 1.38);
  engineBayGroup.add(block);

  const acousticCover = new THREE.Mesh(
    createParametricSurface(14, 12, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.32;
      const z = THREE.MathUtils.lerp(1.04, 1.74, v);
      const y = 0.855 + Math.cos(s * Math.PI * 0.5) * 0.044 - v * 0.065;
      return [x, y, z];
    }),
    engineCoverMat
  );
  engineBayGroup.add(acousticCover);

  // Performance intake ribs & amber accent badge
  [-0.14, 0, 0.14].forEach((rx) => {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.016, 0.52), engineMetalMat);
    rib.position.set(rx, 0.865, 1.38);
    rib.rotation.x = 0.09;
    engineBayGroup.add(rib);
  });

  const coverStripe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.018, 0.072), caliperMat);
  coverStripe.position.set(0, 0.882, 1.36);
  coverStripe.rotation.x = 0.09;
  engineBayGroup.add(coverStripe);

  // Oil filler cap (yellow rim) & windshield washer cap (cyan-blue)
  const oilCap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.025, 16), caliperMat);
  oilCap.position.set(-0.22, 0.84, 1.62);
  engineBayGroup.add(oilCap);

  const washerCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 0.024, 14),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35 })
  );
  washerCap.position.set(0.48, 0.72, 1.66);
  engineBayGroup.add(washerCap);

  // Twin curved turbo charge pipes, airboxes & strut towers
  [-1, 1].forEach((side) => {
    const intakeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.16, 0.78, 1.56),
      new THREE.Vector3(side * 0.34, 0.77, 1.72),
      new THREE.Vector3(side * 0.46, 0.66, 1.78)
    ]);
    engineBayGroup.add(new THREE.Mesh(new THREE.TubeGeometry(intakeCurve, 18, 0.028, 12, false), chromeMat));

    const strutTower = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.135, 0.21, 20), engineMetalMat);
    strutTower.position.set(side * 0.56, 0.74, 1.32);
    engineBayGroup.add(strutTower);

    // 3 strut top mount bolts
    for (let b = 0; b < 3; b += 1) {
      const a = (b / 3) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.018, 8), chromeMat);
      bolt.position.set(side * 0.56 + Math.cos(a) * 0.065, 0.85, 1.32 + Math.sin(a) * 0.065);
      engineBayGroup.add(bolt);
    }
  });

  // CNC Aluminum Strut Brace Bar
  const braceCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.56, 0.855, 1.32),
    new THREE.Vector3(-0.24, 0.905, 1.12),
    new THREE.Vector3(0.24, 0.905, 1.12),
    new THREE.Vector3(0.56, 0.855, 1.32)
  ]);
  engineBayGroup.add(new THREE.Mesh(new THREE.TubeGeometry(braceCurve, 22, 0.018, 10, false), chromeMat));

  // Battery + positive clamp, coolant expansion tank, radiator & copper AC line
  const battery = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.24), matteCarbonMat);
  battery.position.set(-0.46, 0.64, 1.08);
  engineBayGroup.add(battery);

  const posClamp = new THREE.Mesh(
    new THREE.BoxGeometry(0.055, 0.04, 0.055),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
  );
  posClamp.position.set(-0.39, 0.76, 1.04);
  engineBayGroup.add(posClamp);

  const coolantSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.105, 18, 14),
    new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.28, metalness: 0.08 })
  );
  coolantSphere.scale.set(1.15, 0.82, 1.0);
  coolantSphere.position.set(0.45, 0.7, 1.08);
  engineBayGroup.add(coolantSphere);

  const radiator = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.34, 0.08), engineMetalMat);
  radiator.position.set(0, 0.56, 1.92);
  engineBayGroup.add(radiator);

  const acCondenserLine = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.84, 12), copperMat);
  acCondenserLine.rotation.z = Math.PI / 2;
  acCondenserLine.position.set(0, 0.73, 1.85);
  engineBayGroup.add(acCondenserLine);

  tagZone(engineBayGroup, 'engine');
  root.add(engineBayGroup);

  // Articulated Doubly-Curved Hood Pivot (hinged at cowl z = 0.94, y = 0.955)
  const hoodPivot = new THREE.Group();
  hoodPivot.name = 'Hood_Pivot';
  hoodPivot.position.set(0, 0.955, 0.94);

  const hoodSurfaceGeo = createParametricSurface(28, 20, (u, v) => {
    const s = (u - 0.5) * 2;
    const localZ = v * 1.24;
    const worldZ = 0.94 + localZ;
    const halfW = THREE.MathUtils.lerp(0.68, 0.54, Math.pow(v, 1.1));
    const x = s * halfW;

    const baseDrop = beltlineHeightAtZ(worldZ) - 0.955;
    const crown = Math.cos(s * Math.PI * 0.5) * 0.046 * (1 - v * 0.32);
    const powerRidge =
      Math.exp(-Math.pow((Math.abs(s) - (0.52 - v * 0.15)) / 0.1, 2)) * 0.018 * Math.sin(v * Math.PI);
    const frontLipDrop = -Math.pow(Math.max(0, v - 0.84) / 0.16, 2) * 0.048;
    const y = baseDrop + crown + powerRidge + frontLipDrop;
    return [x, y, localZ];
  });
  hoodPivot.add(new THREE.Mesh(hoodSurfaceGeo, bodyPaintMat));

  // Under-hood acoustic insulation liner (visible when hood opens!)
  const hoodLiner = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.016, 0.92), matteCarbonMat);
  hoodLiner.position.set(0, -0.09, 0.58);
  hoodLiner.rotation.x = 0.19;
  hoodPivot.add(hoodLiner);

  // Chrome Nose Emblem
  const emblem = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.012, 22), chromeMat);
  emblem.position.set(0, -0.23, 1.16);
  emblem.rotation.x = 0.35;
  hoodPivot.add(emblem);

  tagZone(hoodPivot, 'engine');
  root.add(hoodPivot);

  // =========================================================================
  // 5. DETAILED CABIN INTERIOR & SCULPTED ARTICULATED DOORS (cabin zone)
  // =========================================================================
  const cabinGroup = new THREE.Group();
  cabinGroup.name = 'Cabin_Interior';

  const cabinFloor = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.07, 1.66), leatherMat);
  cabinFloor.position.set(0, 0.34, 0.06);
  cabinGroup.add(cabinFloor);

  // Center console tunnel, chrome trim & electronic gear selector
  const consoleBase = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.32, 1.4), alcantaraMat);
  consoleBase.position.set(0, 0.52, 0.12);
  cabinGroup.add(consoleBase);

  const consoleTopTrim = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.016, 1.24), glossBlackMat);
  consoleTopTrim.position.set(0, 0.685, 0.14);
  cabinGroup.add(consoleTopTrim);

  const gearKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.085, 14), chromeMat);
  gearKnob.position.set(0, 0.725, 0.32);
  gearKnob.rotation.x = -0.18;
  cabinGroup.add(gearKnob);

  // Wrap-around Dashboard, Virtual Cockpit Cluster & Floating Infotainment Screen
  const dashBody = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.3, 0.44), leatherMat);
  dashBody.position.set(0, 0.82, 0.72);
  cabinGroup.add(dashBody);

  const climateDisplay = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.022), screenMat);
  climateDisplay.position.set(0, 0.925, 0.51);
  climateDisplay.rotation.x = -0.16;
  cabinGroup.add(climateDisplay);

  const clusterDisplay = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.02), clusterMat);
  clusterDisplay.position.set(0.38, 0.92, 0.53);
  clusterDisplay.rotation.x = -0.18;
  cabinGroup.add(clusterDisplay);

  // Turbine AC Vents
  [-0.5, -0.18, 0.18, 0.5].forEach((x) => {
    const ventRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 10, 20), chromeMat);
    ventRing.position.set(x, 0.81, 0.495);
    cabinGroup.add(ventRing);
  });

  // 3-Spoke Sport Steering Wheel with flat-bottom look & hub
  const steerGroup = new THREE.Group();
  steerGroup.position.set(0.38, 0.88, 0.41);
  steerGroup.rotation.x = -0.34;
  steerGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.021, 14, 32), leatherMat));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.04, 18), alcantaraMat);
  hub.rotation.x = Math.PI / 2;
  steerGroup.add(hub);
  [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((a) => {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.13, 0.018), chromeMat);
    sp.position.set(Math.sin(a) * 0.075, -Math.cos(a) * 0.075, 0);
    sp.rotation.z = a;
    steerGroup.add(sp);
  });
  cabinGroup.add(steerGroup);

  // Contoured Ergonomic Sport Bucket Seats (ExtrudeGeometry)
  const sharedSeatGeo = createSportSeatGeometry();
  [-0.38, 0.38].forEach((x) => {
    const seat = new THREE.Mesh(sharedSeatGeo, leatherMat);
    seat.position.set(x, 0.4, 0.02);
    cabinGroup.add(seat);

    // Side thigh & rib bolsters
    [-0.2, 0.2].forEach((bx) => {
      const bolster = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.48, 0.14), alcantaraMat);
      bolster.position.set(x + bx, 0.78, -0.13);
      bolster.rotation.x = -0.22;
      cabinGroup.add(bolster);
    });
  });

  const rearSeat = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.18, 0.48), leatherMat);
  rearSeat.position.set(0, 0.5, -0.84);
  const rearBack = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.52, 0.13), leatherMat);
  rearBack.position.set(0, 0.82, -1.06);
  rearBack.rotation.x = -0.22;
  cabinGroup.add(rearSeat, rearBack);

  tagZone(cabinGroup, 'cabin');
  root.add(cabinGroup);

  // Sculpted Articulated Frameless Doors
  function buildSculptedDoor(sideSign, name) {
    const pivot = new THREE.Group();
    pivot.name = name;
    const hingeX = sideSign * 0.89;
    const hingeZ = 0.86;
    pivot.position.set(hingeX, 0.66, hingeZ);

    // Outer doubly-curved door skin matching flank creases exactly
    const doorSkinGeo = createParametricSurface(20, 14, (u, v) => {
      const worldZ = THREE.MathUtils.lerp(0.86, -0.46, u);
      const yBottom = 0.34;
      const yTop = beltlineHeightAtZ(worldZ);
      const worldY = THREE.MathUtils.lerp(yBottom, yTop, v);
      const halfW = bodyHalfWidthAtZ(worldZ);
      const bulge = Math.sin(v * Math.PI) * 0.062;
      const crease = Math.exp(-Math.pow((v - 0.78) / 0.11, 2)) * 0.036;
      const scallop = -Math.exp(-Math.pow((v - 0.24) / 0.14, 2)) * 0.022;
      const lowerTuck = (1 - v) * (1 - v) * 0.042;
      const topTuck = Math.pow(Math.max(0, v - 0.82) / 0.18, 2) * 0.082;
      const worldX = sideSign * (halfW + bulge + crease + scallop - lowerTuck - topTuck);
      return [worldX - hingeX, worldY - 0.66, worldZ - hingeZ];
    });
    pivot.add(new THREE.Mesh(doorSkinGeo, bodyPaintMat));

    // Inner leather door card + metallic speaker grille ring
    const innerCard = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.52, 1.24), leatherMat);
    innerCard.position.set(-sideSign * 0.035, -0.02, -0.66);
    pivot.add(innerCard);

    const speakerRing = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.006, 8, 20), chromeMat);
    speakerRing.rotation.y = Math.PI / 2;
    speakerRing.position.set(-sideSign * 0.06, -0.12, -0.26);
    pivot.add(speakerRing);

    // Curved frameless coupe window glass
    const doorWindowGeo = createParametricSurface(16, 10, (u, v) => {
      const worldZ = THREE.MathUtils.lerp(0.76, -0.46, u);
      const yBot = beltlineHeightAtZ(worldZ) - 0.01;
      const yRoof =
        worldZ > 0.32
          ? THREE.MathUtils.lerp(1.06, 1.375, (0.76 - worldZ) / 0.44)
          : THREE.MathUtils.lerp(1.375, 1.405, (0.32 - worldZ) / 0.78);
      const worldY = THREE.MathUtils.lerp(yBot, yRoof, v);
      const worldX = sideSign * THREE.MathUtils.lerp(bodyHalfWidthAtZ(worldZ) - 0.072, 0.655, v);
      return [worldX - hingeX, worldY - 0.66, worldZ - hingeZ];
    });
    const doorGlass = new THREE.Mesh(doorWindowGeo, glassMat);
    doorGlass.renderOrder = 3;
    pivot.add(doorGlass);

    // Flush-recessed brushed metal door handle
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.03, 0.185), chromeMat);
    handle.position.set(sideSign * 0.078, 0.17, -0.96);
    pivot.add(handle);

    // Dual-tone Aerodynamic Wing Mirror + LED turn signal strip
    const mirrorStem = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.034, 0.056), glossBlackMat);
    mirrorStem.position.set(sideSign * 0.085, 0.31, -0.18);
    const mirrorLower = new THREE.Mesh(new THREE.SphereGeometry(0.09, 18, 14), glossBlackMat);
    mirrorLower.scale.set(1.28, 0.65, 0.84);
    mirrorLower.position.set(sideSign * 0.165, 0.332, -0.2);
    const mirrorCap = new THREE.Mesh(new THREE.SphereGeometry(0.092, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), bodyPaintMat);
    mirrorCap.scale.set(1.28, 0.74, 0.86);
    mirrorCap.position.set(sideSign * 0.165, 0.336, -0.2);
    const mirrorLed = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.011, 0.018), headlightMat);
    mirrorLed.position.set(sideSign * 0.165, 0.34, -0.12);
    pivot.add(mirrorStem, mirrorLower, mirrorCap, mirrorLed);

    tagZone(pivot, 'cabin');
    return pivot;
  }

  const doorLeftPivot = buildSculptedDoor(1, 'Door_Left_Pivot');
  const doorRightPivot = buildSculptedDoor(-1, 'Door_Right_Pivot');
  root.add(doorLeftPivot, doorRightPivot);

  // =========================================================================
  // 6. HIGH-DETAIL TIRES, CNC Y-SPOKE RIMS, 6-PISTON CALIPERS & HELICAL COILOVERS
  // =========================================================================
  const wheelsGroup = new THREE.Group();
  wheelsGroup.name = 'Wheels_And_Brakes';
  const wheelEntries = [];

  // Realistic rounded performance tire profile with subtle rim-protector shoulder
  const tireProfile = [
    new THREE.Vector2(0.256, -0.138),
    new THREE.Vector2(0.295, -0.148),
    new THREE.Vector2(0.352, -0.14),
    new THREE.Vector2(0.378, -0.118),
    new THREE.Vector2(0.388, -0.088),
    new THREE.Vector2(0.39, 0.0),
    new THREE.Vector2(0.388, 0.088),
    new THREE.Vector2(0.378, 0.118),
    new THREE.Vector2(0.352, 0.14),
    new THREE.Vector2(0.295, 0.148),
    new THREE.Vector2(0.256, 0.138)
  ];
  const sharedTireGeo = new THREE.LatheGeometry(tireProfile, 48);
  sharedTireGeo.rotateZ(Math.PI / 2);

  // Concave alloy rim barrel
  const rimProfile = [
    new THREE.Vector2(0.252, -0.128),
    new THREE.Vector2(0.236, -0.128),
    new THREE.Vector2(0.234, 0.088),
    new THREE.Vector2(0.258, 0.124),
    new THREE.Vector2(0.266, 0.124),
    new THREE.Vector2(0.266, -0.128)
  ];
  const sharedRimBarrelGeo = new THREE.LatheGeometry(rimProfile, 44);
  sharedRimBarrelGeo.rotateZ(Math.PI / 2);

  const sharedCaliperGeo = createCurvedCaliperGeometry();
  const sharedSpringGeo = createHelicalSpringGeometry(0.048, 0.22, 6, 0.009);

  const wheelConfigs = [
    { name: 'Wheel_FL', x: 0.905, y: 0.388, z: 1.32, zoneId: 'wheels', side: 1 },
    { name: 'Wheel_FR', x: -0.905, y: 0.388, z: 1.32, zoneId: 'brakes', side: -1 },
    { name: 'Wheel_RL', x: 0.905, y: 0.388, z: -1.34, zoneId: 'wheels', side: 1 },
    { name: 'Wheel_RR', x: -0.905, y: 0.388, z: -1.34, zoneId: 'brakes', side: -1 }
  ];

  wheelConfigs.forEach((cfg) => {
    const wheelAssembly = new THREE.Group();
    wheelAssembly.name = cfg.name;
    wheelAssembly.position.set(cfg.x, cfg.y, cfg.z);

    // Performance Tire
    wheelAssembly.add(new THREE.Mesh(sharedTireGeo, tireMat));

    // Inner dark alloy barrel
    const barrel = new THREE.Mesh(sharedRimBarrelGeo, rimInnerMat);
    if (cfg.side < 0) barrel.scale.x = -1;
    wheelAssembly.add(barrel);

    // Diamond-cut outer lip ring
    const lipRing = new THREE.Mesh(new THREE.TorusGeometry(0.258, 0.011, 12, 44), rimFaceMat);
    lipRing.rotation.y = Math.PI / 2;
    lipRing.position.x = cfg.side * 0.12;
    wheelAssembly.add(lipRing);

    // Recessed forged center hub + D&T amber accent ring + 5 lug bolts
    const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.072, 0.078, 24), rimInnerMat);
    hubCap.rotation.z = Math.PI / 2;
    hubCap.position.x = cfg.side * 0.065;
    wheelAssembly.add(hubCap);

    const centerBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 20), glossBlackMat);
    centerBadge.rotation.z = Math.PI / 2;
    centerBadge.position.x = cfg.side * 0.102;
    wheelAssembly.add(centerBadge);

    const centerRing = new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.004, 8, 24), caliperMat);
    centerRing.rotation.y = Math.PI / 2;
    centerRing.position.x = cfg.side * 0.111;
    wheelAssembly.add(centerRing);

    // 5 bi-tone Y-split forged sport spokes (dark backing + diamond-cut bright face)
    for (let s = 0; s < 5; s += 1) {
      const baseAngle = (s / 5) * Math.PI * 2;
      [-0.145, 0.145].forEach((offset) => {
        const angle = baseAngle + offset;
        const midR = 0.152;

        const spokeBack = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.212, 0.026), rimInnerMat);
        spokeBack.position.set(cfg.side * 0.088, Math.cos(angle) * midR, Math.sin(angle) * midR);
        spokeBack.rotation.x = -angle;
        spokeBack.rotation.z = cfg.side * -0.15;
        wheelAssembly.add(spokeBack);

        const spokeFace = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.21, 0.015), rimFaceMat);
        spokeFace.position.set(cfg.side * 0.104, Math.cos(angle) * midR, Math.sin(angle) * midR);
        spokeFace.rotation.x = -angle;
        spokeFace.rotation.z = cfg.side * -0.15;
        wheelAssembly.add(spokeFace);
      });

      const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.026, 8), chromeMat);
      lug.rotation.z = Math.PI / 2;
      lug.position.set(
        cfg.side * 0.102,
        Math.cos(baseAngle) * 0.046,
        Math.sin(baseAngle) * 0.046
      );
      wheelAssembly.add(lug);
    }

    // Cross-Drilled Ventilated Brake Rotor + Hub Hat
    const rotorGeo = new THREE.CylinderGeometry(0.212, 0.212, 0.026, 36);
    rotorGeo.rotateZ(Math.PI / 2);
    const rotor = new THREE.Mesh(rotorGeo, rotorMat);
    rotor.position.x = cfg.side * 0.015;
    wheelAssembly.add(rotor);

    // Curved 6-Piston Performance Caliper (ExtrudeGeometry)
    const caliper = new THREE.Mesh(sharedCaliperGeo, caliperMat);
    caliper.position.set(cfg.side * 0.024, 0.02, -0.155);
    wheelAssembly.add(caliper);

    // Coilover Suspension Strut & True Helical Spring behind wheel
    const damper = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.36, 14), engineMetalMat);
    damper.position.set(-cfg.side * 0.19, 0.24, 0);
    const spring = new THREE.Mesh(sharedSpringGeo, copperMat);
    spring.position.set(-cfg.side * 0.19, 0.27, 0);
    wheelAssembly.add(damper, spring);

    tagZone(wheelAssembly, cfg.zoneId);
    rotor.userData.zoneId = 'brakes';
    caliper.userData.zoneId = 'brakes';

    wheelsGroup.add(wheelAssembly);
    wheelEntries.push(wheelAssembly);
  });

  root.add(wheelsGroup);

  // =========================================================================
  // 7. AERODYNAMIC REAR DIFFUSER, QUAD EXHAUST TIPS & REAR AXLE (exhaust zone)
  // =========================================================================
  const exhaustGroup = new THREE.Group();
  exhaustGroup.name = 'Exhaust_And_RearAxle';

  const diffuser = new THREE.Mesh(
    createParametricSurface(24, 7, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.8;
      const y = THREE.MathUtils.lerp(0.235, 0.445, v);
      const z = -2.285 + 0.14 * s * s + v * 0.045;
      return [x, y, z];
    }),
    glossBlackMat
  );
  exhaustGroup.add(diffuser);

  // 5 sharp vertical diffuser strakes
  [-0.36, -0.18, 0, 0.18, 0.36].forEach((x) => {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.175, 0.21), glossBlackMat);
    fin.position.set(x, 0.32, -2.235);
    exhaustGroup.add(fin);
  });

  // Rear Multi-Link Axle, Differential & Brushed Muffler Canister
  const rearAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1.48, 16), engineMetalMat);
  rearAxle.rotation.z = Math.PI / 2;
  rearAxle.position.set(0, 0.36, -1.34);
  exhaustGroup.add(rearAxle);

  const diffHousing = new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 14), engineCoverMat);
  diffHousing.position.set(0, 0.36, -1.34);
  exhaustGroup.add(diffHousing);

  const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.78, 20), exhaustMat);
  muffler.rotation.z = Math.PI / 2;
  muffler.position.set(0, 0.3, -1.84);
  exhaustGroup.add(muffler);

  // Quad thin-walled brushed titanium exhaust tips with rolled bevel lips
  [-0.61, -0.47, 0.47, 0.61].forEach((x) => {
    const outerTip = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.049, 0.23, 24, 1, true), exhaustMat);
    outerTip.rotation.x = Math.PI / 2;
    outerTip.position.set(x, 0.31, -2.225);
    exhaustGroup.add(outerTip);

    const tipLip = new THREE.Mesh(new THREE.TorusGeometry(0.047, 0.0055, 10, 24), chromeMat);
    tipLip.position.set(x, 0.31, -2.34);
    exhaustGroup.add(tipLip);

    const innerBore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.041, 0.041, 0.15, 18),
      new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.94 })
    );
    innerBore.rotation.x = Math.PI / 2;
    innerBore.position.set(x, 0.31, -2.255);
    exhaustGroup.add(innerBore);
  });

  tagZone(exhaustGroup, 'exhaust');
  root.add(exhaustGroup);

  return {
    root,
    parts: {
      hood: hoodPivot,
      doorLeft: doorLeftPivot,
      doorRight: doorRightPivot,
      wheels: wheelEntries,
      headlightMaterial: headlightMat,
      taillightMaterial: taillightMat
    }
  };
}
