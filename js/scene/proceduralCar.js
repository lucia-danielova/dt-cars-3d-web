import * as THREE from 'three';

function createTireSidewallTexture(maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#15181d';
  ctx.fillRect(0, 0, 512, 512);

  // Circumferential tread grooves (center band) & sidewall ribs (edges)
  ctx.fillStyle = '#0b0d11';
  [168, 224, 288, 344].forEach((x) => ctx.fillRect(x, 0, 12, 512));

  // Chevron sport tread pattern in center
  ctx.strokeStyle = '#0c0e12';
  ctx.lineWidth = 7;
  for (let y = -512; y < 1024; y += 26) {
    ctx.beginPath();
    ctx.moveTo(118, y);
    ctx.lineTo(256, y + 36);
    ctx.lineTo(394, y);
    ctx.stroke();
  }

  // Subtle shoulder sipes
  ctx.strokeStyle = '#20242c';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 14) {
    ctx.beginPath();
    ctx.moveTo(86, y);
    ctx.lineTo(132, y + 8);
    ctx.moveTo(426, y);
    ctx.lineTo(380, y + 8);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 6);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createGrilleHoneycombTexture(maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#06080c';
  ctx.fillRect(0, 0, 256, 128);

  ctx.strokeStyle = '#1e2633';
  ctx.lineWidth = 3;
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
  texture.repeat.set(3, 1.5);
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
  const grad = ctx.createRadialGradient(cx, cy, 70, cx, cy, 248);
  grad.addColorStop(0, '#475569');
  grad.addColorStop(0.28, '#475569');
  grad.addColorStop(0.3, '#cbd5e1');
  grad.addColorStop(0.88, '#aeb8c6');
  grad.addColorStop(1, '#64748b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Machined concentric turning grooves
  for (let r = 84; r < 242; r += 3) {
    ctx.strokeStyle = r % 9 === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(15,23,42,0.16)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Cross-drilled sport slots + ventilation holes
  ctx.fillStyle = '#181e28';
  for (let i = 0; i < 16; i += 1) {
    const baseAngle = (i / 16) * Math.PI * 2;
    [118, 152, 186, 218].forEach((radius, idx) => {
      const a = baseAngle + idx * 0.1;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, 5.2, 0, Math.PI * 2);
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

  ctx.fillStyle = '#06111c';
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(8, 8, 496, 176);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 44px sans-serif';
  ctx.fillText('21.5°C', 32, 92);
  ctx.fillStyle = '#fbbf24';
  ctx.font = '600 20px sans-serif';
  ctx.fillText('CLIMATRONIC · D&T CARS', 32, 142);

  // Mini telemetry gauges
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(410, 96, 46, Math.PI * 0.8, Math.PI * 2.05);
  ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 22px monospace';
  ctx.fillText('OK', 394, 104);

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
 * Vytvorí plynulo 3D tvarovaný povrch (parametric lofted surface) z mriežky bodov [u][v]
 * pre realistické dvojito zakrivené automobilové panely (kapota, blatníky, dvere, sklá, strecha).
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
 * Funkcia šírky karosérie v pôdoryse podľa súradnice Z (-2.25 zadok až +2.25 predok)
 * so svalnatými blatníkmi nad kolesami (+1.32 a -1.34) a aerodynamickým zúžením nosa a zadku.
 */
function bodyHalfWidthAtZ(z) {
  const base = 0.9;
  // Front & rear muscular fender haunches
  const frontFlare = 0.08 * Math.exp(-Math.pow((z - 1.32) / 0.52, 2));
  const rearFlare = 0.095 * Math.exp(-Math.pow((z + 1.32) / 0.58, 2));
  // Taper at nose and tail
  const noseTaper = z > 1.55 ? Math.pow((z - 1.55) / 0.72, 2) * 0.24 : 0;
  const tailTaper = z < -1.58 ? Math.pow((-1.58 - z) / 0.7, 2) * 0.18 : 0;
  return base + frontFlare + rearFlare - noseTaper - tailTaper;
}

/**
 * Výška bočnej línie okien (beltline) podľa Z — mierne stúpa dozadu pre športový klinový profil.
 */
function beltlineHeightAtZ(z) {
  if (z > 0.92) {
    // Hood/fender drop toward nose
    const t = Math.min(1, (z - 0.92) / 1.33);
    return 0.95 - 0.26 * Math.pow(t, 1.55);
  }
  // Gentle wedge rising toward rear haunches
  const t = Math.max(0, Math.min(1, (0.92 - z) / 3.15));
  return 0.95 + 0.09 * Math.sin(t * Math.PI * 0.78);
}

/**
 * Spodný okraj karosérie s realistickým kruhovým výrezom blatníkov nad kolesami.
 */
function lowerEdgeYAtZ(z) {
  const frontWheelDist = Math.abs(z - 1.32);
  const rearWheelDist = Math.abs(z + 1.34);
  const archR = 0.44;
  let y = 0.23;

  if (frontWheelDist < archR) {
    const archY = 0.39 + Math.sqrt(Math.max(0, archR * archR - frontWheelDist * frontWheelDist));
    y = Math.max(y, archY);
  }
  if (rearWheelDist < archR) {
    const archY = 0.39 + Math.sqrt(Math.max(0, archR * archR - rearWheelDist * rearWheelDist));
    y = Math.max(y, archY);
  }
  // Subtle front & rear overhang lift
  if (z > 1.85) y += (z - 1.85) * 0.16;
  if (z < -1.85) y += (-1.85 - z) * 0.18;
  return y;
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
 * Realistický 3D model moderného európskeho Gran Turismo sportbacku (~4.5 m)
 * s dvojito zakrivenými parametrickými panelmi, skutočnými výrezmi blatníkov,
 * LatheGeometry pneumatikami a konkávnymi diskami, otváracou kapotou + detailným motorom
 * a bezrámovými dverami s interiérom.
 */
export function createProceduralCar({ isSoftwareGl = false, maxAnisotropy = 4 } = {}) {
  const root = new THREE.Group();
  root.name = 'DTCars_RealisticSportback';

  const screenTex = createDashboardScreenTexture(maxAnisotropy);

  // =========================================================================
  // PBR Automotive Materials
  // =========================================================================
  const bodyPaintMat = new THREE.MeshPhysicalMaterial({
    color: 0x1c2638,
    metalness: 0.84,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.055,
    envMapIntensity: 1.55,
    side: THREE.DoubleSide
  });

  const glossBlackMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b0f17,
    metalness: 0.3,
    roughness: 0.18,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    side: THREE.DoubleSide
  });

  const matteCarbonMat = new THREE.MeshStandardMaterial({
    color: 0x111620,
    metalness: 0.2,
    roughness: 0.72,
    side: THREE.DoubleSide
  });

  const grilleMat = new THREE.MeshStandardMaterial({
    color: 0x1f2937,
    map: createGrilleHoneycombTexture(maxAnisotropy),
    metalness: 0.45,
    roughness: 0.55
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.96,
    roughness: 0.11
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x091322,
    metalness: 0.12,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    transparent: true,
    opacity: isSoftwareGl ? 0.56 : 0.46,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const clearLensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    metalness: 0.05,
    roughness: 0.06,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x171c26,
    metalness: 0.06,
    roughness: 0.82
  });

  const seatBolsterMat = new THREE.MeshStandardMaterial({
    color: 0x222b3a,
    metalness: 0.12,
    roughness: 0.65
  });

  const engineMetalMat = new THREE.MeshStandardMaterial({
    color: 0x9aa4b2,
    metalness: 0.88,
    roughness: 0.26
  });

  const engineCoverMat = new THREE.MeshStandardMaterial({
    color: 0x181f2b,
    metalness: 0.35,
    roughness: 0.48
  });

  const caliperMat = new THREE.MeshPhysicalMaterial({
    color: 0xfbbf24,
    metalness: 0.62,
    roughness: 0.22,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12
  });

  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.86,
    roughness: 0.24
  });

  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x1d2128,
    map: createTireSidewallTexture(maxAnisotropy),
    metalness: 0.04,
    roughness: 0.88
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xd5dde8,
    metalness: 0.94,
    roughness: 0.14
  });

  const rimInnerMat = new THREE.MeshStandardMaterial({
    color: 0x202734,
    metalness: 0.72,
    roughness: 0.34
  });

  const rotorMat = new THREE.MeshStandardMaterial({
    color: 0xd4dce6,
    map: createBrakeRotorTexture(maxAnisotropy),
    metalness: 0.9,
    roughness: 0.24
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xbae6fd,
    emissiveIntensity: 2.4,
    roughness: 0.08,
    metalness: 0.15
  });

  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 2.3,
    roughness: 0.12,
    metalness: 0.15
  });

  const exhaustMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.95,
    roughness: 0.16
  });

  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: 0x38bdf8,
    emissiveMap: screenTex,
    emissiveIntensity: 0.88,
    roughness: 0.18
  });

  const plateMat = new THREE.MeshStandardMaterial({
    map: createLicensePlateTexture(maxAnisotropy),
    roughness: 0.35,
    metalness: 0.12
  });

  // =========================================================================
  // 1. SCULPTED PARAMETRIC BODYWORK (Flanks, Front/Rear Bumpers, Roofline)
  // =========================================================================
  const bodyGroup = new THREE.Group();
  bodyGroup.name = 'SculptedBody_Main';

  // Dark underbody structural pan + wheel well liners
  const underPan = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.12, 4.05), matteCarbonMat);
  underPan.position.set(0, 0.25, 0.0);
  bodyGroup.add(underPan);

  // Dark inner wheel well domes so no gaps show behind tires
  [
    [0.86, 0.4, 1.32],
    [-0.86, 0.4, 1.32],
    [0.86, 0.4, -1.34],
    [-0.86, 0.4, -1.34]
  ].forEach(([x, y, z]) => {
    const liner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.43, 0.43, 0.34, 24, 1, true, 0, Math.PI),
      matteCarbonMat
    );
    liner.rotation.z = Math.PI / 2;
    liner.rotation.y = Math.PI / 2;
    liner.position.set(x * 0.88, y, z);
    bodyGroup.add(liner);
  });

  // Helper: Sculpted side body panel between zStart and zEnd (sideSign = +1 left, -1 right)
  function buildSideFlank(sideSign, zStart, zEnd, uSegs = 28) {
    return createParametricSurface(uSegs, 10, (u, v) => {
      const z = THREE.MathUtils.lerp(zStart, zEnd, u);
      const yBottom = lowerEdgeYAtZ(z);
      const yTop = beltlineHeightAtZ(z);
      const y = THREE.MathUtils.lerp(yBottom, yTop, v);
      const halfW = bodyHalfWidthAtZ(z);

      // Sculpted automotive flank profile: tucked rocker, muscular shoulder crease at v=0.78, gentle inward top lip
      const bulge = Math.sin(v * Math.PI) * 0.055;
      const shoulderCrease = Math.exp(-Math.pow((v - 0.78) / 0.12, 2)) * 0.032;
      const lowerTuck = (1 - v) * (1 - v) * 0.065;
      const topTuck = Math.pow(Math.max(0, v - 0.84) / 0.16, 2) * 0.075;
      const x = sideSign * (halfW + bulge + shoulderCrease - lowerTuck - topTuck);
      return [x, y, z];
    });
  }

  // Front fenders (z: +0.86 to +2.2) and Rear quarter panels (z: -2.2 to -0.46)
  // Leaving door opening (z: -0.46 to +0.86) open for articulated curved doors!
  [-1, 1].forEach((side) => {
    const frontFender = new THREE.Mesh(buildSideFlank(side, 0.84, 2.2, 24), bodyPaintMat);
    const rearQuarter = new THREE.Mesh(buildSideFlank(side, -2.2, -0.44, 26), bodyPaintMat);
    bodyGroup.add(frontFender, rearQuarter);

    // Sculpted upper fender crown bridging side fender to hood seam (z: 0.88 to 2.16)
    const fenderTop = new THREE.Mesh(
      createParametricSurface(20, 6, (u, v) => {
        const z = THREE.MathUtils.lerp(0.86, 2.16, u);
        const outerX = side * (bodyHalfWidthAtZ(z) - 0.04);
        const innerX = side * THREE.MathUtils.lerp(0.68, 0.56, u);
        const x = THREE.MathUtils.lerp(outerX, innerX, v);
        const y = beltlineHeightAtZ(z) + Math.sin(v * Math.PI) * 0.028;
        return [x, y, z];
      }),
      bodyPaintMat
    );
    bodyGroup.add(fenderTop);

    // Sculpted side rocker sill below the door opening
    const rocker = new THREE.Mesh(
      createParametricSurface(14, 6, (u, v) => {
        const z = THREE.MathUtils.lerp(-0.48, 0.88, u);
        const y = THREE.MathUtils.lerp(0.22, 0.36, v);
        const x = side * (bodyHalfWidthAtZ(z) - 0.05 + Math.sin(v * Math.PI) * 0.02);
        return [x, y, z];
      }),
      bodyPaintMat
    );
    bodyGroup.add(rocker);

    // Gloss-black aerodynamic side skirt blade
    const skirtBlade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 1.82), glossBlackMat);
    skirtBlade.position.set(side * 0.91, 0.21, 0.02);
    bodyGroup.add(skirtBlade);

    // Sculpted glossy wheel arch lip trims
    [1.32, -1.34].forEach((wz) => {
      const archTrim = new THREE.Mesh(
        new THREE.TorusGeometry(0.435, 0.024, 10, 28, Math.PI),
        glossBlackMat
      );
      archTrim.rotation.y = Math.PI / 2;
      archTrim.position.set(side * 0.955, 0.39, wz);
      bodyGroup.add(archTrim);
    });
  });

  // Sculpted Curved Front Bumper & Nose Fascia
  const frontFasciaGeo = createParametricSurface(24, 10, (u, v) => {
    const s = (u - 0.5) * 2; // -1 to +1 across width
    const y = THREE.MathUtils.lerp(0.24, 0.72, v);
    const maxW = bodyHalfWidthAtZ(2.14) - 0.04;
    const x = s * maxW * (1 - 0.06 * (1 - v));
    // Aerodynamic rounded plan-view curve (protrudes cleanly in center)
    const zCurve = 2.28 - 0.16 * s * s - Math.pow(Math.max(0, v - 0.45), 1.6) * 0.16;
    return [x, y, zCurve];
  });
  const frontFascia = new THREE.Mesh(frontFasciaGeo, bodyPaintMat);
  bodyGroup.add(frontFascia);

  // Recessed Sport Honeycomb Grille & Chrome Surround
  const grilleMesh = new THREE.Mesh(
    createParametricSurface(16, 6, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.56;
      const y = THREE.MathUtils.lerp(0.32, 0.58, v);
      const z = 2.275 - 0.11 * s * s;
      return [x, y, z];
    }),
    grilleMat
  );
  bodyGroup.add(grilleMesh);

  // Side aero intake vents on front bumper
  [-0.66, 0.66].forEach((x) => {
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.08), glossBlackMat);
    intake.position.set(x, 0.4, 2.15);
    intake.rotation.y = x > 0 ? 0.22 : -0.22;
    bodyGroup.add(intake);
  });

  // Carbon-black front chin splitter
  const frontSplitter = new THREE.Mesh(
    createParametricSurface(20, 4, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.88;
      const y = 0.22 + v * 0.025;
      const z = 2.31 - 0.18 * s * s - v * 0.24;
      return [x, y, z];
    }),
    glossBlackMat
  );
  bodyGroup.add(frontSplitter);

  // Sculpted Curved Rear Decklid & Rear Bumper
  const rearDeckGeo = createParametricSurface(22, 10, (u, v) => {
    const s = (u - 0.5) * 2;
    const z = THREE.MathUtils.lerp(-1.55, -2.18, v);
    const halfW = bodyHalfWidthAtZ(z) - 0.06;
    const x = s * halfW;
    const y = THREE.MathUtils.lerp(1.06, 0.96, v) - 0.035 * s * s;
    return [x, y, z];
  });
  bodyGroup.add(new THREE.Mesh(rearDeckGeo, bodyPaintMat));

  const rearBumperGeo = createParametricSurface(24, 10, (u, v) => {
    const s = (u - 0.5) * 2;
    const y = THREE.MathUtils.lerp(0.26, 0.96, v);
    const maxW = bodyHalfWidthAtZ(-2.14) - 0.04;
    const x = s * maxW;
    const z = -2.26 + 0.14 * s * s + Math.pow(Math.max(0, v - 0.65), 1.5) * 0.12;
    return [x, y, z];
  });
  bodyGroup.add(new THREE.Mesh(rearBumperGeo, bodyPaintMat));

  // Integrated gloss-black ducktail spoiler lip
  const rearSpoiler = new THREE.Mesh(
    createParametricSurface(18, 4, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.72;
      const z = -2.06 - v * 0.14 + 0.08 * s * s;
      const y = 0.98 + v * 0.045 - 0.025 * s * s;
      return [x, y, z];
    }),
    glossBlackMat
  );
  bodyGroup.add(rearSpoiler);

  // License plates (front & rear)
  const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.105), plateMat);
  frontPlate.position.set(0, 0.37, 2.285);
  bodyGroup.add(frontPlate);

  const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.105), plateMat);
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, 0.56, -2.275);
  bodyGroup.add(rearPlate);

  // =========================================================================
  // 2. FASTBACK GREENHOUSE: CURVED ROOF, WINDSHIELD, FASTBACK GLASS & PILLARS
  // =========================================================================
  // Curved panoramic roof arc (z: -1.12 to +0.36)
  const roofGeo = createParametricSurface(18, 16, (u, v) => {
    const s = (u - 0.5) * 2;
    const z = THREE.MathUtils.lerp(-1.12, 0.36, v);
    const archT = (z + 1.12) / 1.48; // 0 rear -> 1 front header
    const halfW = 0.63 + 0.03 * Math.sin(archT * Math.PI);
    const x = s * halfW;
    const roofCrownY = 1.38 + 0.065 * Math.sin(archT * Math.PI) - 0.048 * s * s;
    return [x, roofCrownY, z];
  });
  const roofMesh = new THREE.Mesh(roofGeo, glossBlackMat);
  bodyGroup.add(roofMesh);

  // Painted roof side rails flanking the panoramic glass
  [-1, 1].forEach((side) => {
    const railCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.78, 0.96, 0.94),
      new THREE.Vector3(side * 0.66, 1.35, 0.34),
      new THREE.Vector3(side * 0.65, 1.42, -0.35),
      new THREE.Vector3(side * 0.67, 1.32, -1.12),
      new THREE.Vector3(side * 0.79, 1.03, -1.78)
    ]);
    const railGeo = new THREE.TubeGeometry(railCurve, 32, 0.042, 10, false);
    bodyGroup.add(new THREE.Mesh(railGeo, bodyPaintMat));

    // Slender B-pillar & Rear quarter triangular window
    const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.44, 0.09), glossBlackMat);
    bPillar.position.set(side * 0.74, 1.19, -0.46);
    bPillar.rotation.z = side * 0.32;
    bodyGroup.add(bPillar);

    const quarterGlass = new THREE.Mesh(
      createParametricSurface(8, 6, (u, v) => {
        const z = THREE.MathUtils.lerp(-1.55, -0.5, u);
        const yBot = beltlineHeightAtZ(z);
        const yTop = THREE.MathUtils.lerp(1.06, 1.38, Math.pow(u, 0.75));
        const y = THREE.MathUtils.lerp(yBot, yTop, v);
        const x = side * THREE.MathUtils.lerp(bodyHalfWidthAtZ(z) - 0.07, 0.66, v);
        return [x, y, z];
      }),
      glassMat
    );
    quarterGlass.renderOrder = 3;
    bodyGroup.add(quarterGlass);
  });

  // Doubly-curved Windshield (z: +0.36 roof header to +0.98 cowl)
  const windshieldGeo = createParametricSurface(18, 12, (u, v) => {
    const s = (u - 0.5) * 2;
    const z = THREE.MathUtils.lerp(0.98, 0.34, v) - 0.08 * s * s * (1 - v * 0.4);
    const halfW = THREE.MathUtils.lerp(0.77, 0.63, v);
    const x = s * halfW;
    const y = THREE.MathUtils.lerp(0.96, 1.38, v) - 0.032 * s * s;
    return [x, y, z];
  });
  const windshield = new THREE.Mesh(windshieldGeo, glassMat);
  windshield.renderOrder = 3;
  bodyGroup.add(windshield);

  // Doubly-curved Fastback Rear Window (z: -1.12 roof to -1.78 decklid)
  const rearGlassGeo = createParametricSurface(18, 12, (u, v) => {
    const s = (u - 0.5) * 2;
    const z = THREE.MathUtils.lerp(-1.12, -1.78, v) + 0.07 * s * s;
    const halfW = THREE.MathUtils.lerp(0.63, 0.76, v);
    const x = s * halfW;
    const y = THREE.MathUtils.lerp(1.36, 1.04, v) - 0.035 * s * s;
    return [x, y, z];
  });
  const rearGlass = new THREE.Mesh(rearGlassGeo, glassMat);
  rearGlass.renderOrder = 3;
  bodyGroup.add(rearGlass);

  // Shark-fin roof antenna
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.quadraticCurveTo(0.08, 0.06, 0.16, 0.075);
  finShape.lineTo(0.18, 0);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.02, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004 });
  finGeo.rotateY(Math.PI / 2);
  finGeo.translate(-0.01, 1.39, -0.78);
  bodyGroup.add(new THREE.Mesh(finGeo, glossBlackMat));

  tagZone(bodyGroup, 'body');
  root.add(bodyGroup);

  // =========================================================================
  // 3. MATRIX LED HEADLIGHTS & 3D FULL-WIDTH OLED TAILLIGHTS (body zone)
  // =========================================================================
  const lightsGroup = new THREE.Group();
  lightsGroup.name = 'MatrixLights_Assembly';

  [-1, 1].forEach((side) => {
    const hlGroup = new THREE.Group();
    hlGroup.position.set(side * 0.64, 0.67, 2.08);
    hlGroup.rotation.y = side * 0.24;

    // Dark recessed housing
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.18), glossBlackMat);
    hlGroup.add(housing);

    // Sharp L-shaped LED DRL signature bar
    const drlLower = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.022, 0.03), headlightMat);
    drlLower.position.set(0, -0.032, 0.085);
    hlGroup.add(drlLower);

    const drlHook = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.075, 0.03), headlightMat);
    drlHook.position.set(side * 0.17, 0.0, 0.085);
    hlGroup.add(drlHook);

    // Dual Matrix LED optical lenses
    [-0.08, 0.05].forEach((ox) => {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.04, 18), headlightMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(ox, 0.012, 0.078);
      hlGroup.add(lens);
    });

    // Clear polycarbonate outer cover
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.125, 0.02), clearLensMat);
    cover.position.set(0, 0, 0.098);
    cover.renderOrder = 4;
    hlGroup.add(cover);

    lightsGroup.add(hlGroup);
  });

  // Curved full-width rear OLED light blade
  const rearLightBar = new THREE.Mesh(
    createParametricSurface(24, 4, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.78;
      const y = 0.83 + v * 0.045;
      const z = -2.235 + 0.13 * s * s;
      return [x, y, z];
    }),
    taillightMat
  );
  lightsGroup.add(rearLightBar);

  // Rear side signature blades
  [-1, 1].forEach((side) => {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.095, 0.08), taillightMat);
    blade.position.set(side * 0.67, 0.85, -2.14);
    blade.rotation.y = side * -0.25;
    lightsGroup.add(blade);
  });

  tagZone(lightsGroup, 'body');
  root.add(lightsGroup);

  // =========================================================================
  // 4. DETAILED ENGINE BAY & SCULPTED ARTICULATED HOOD (engine zone)
  // =========================================================================
  const engineBayGroup = new THREE.Group();
  engineBayGroup.name = 'EngineBay_Detailed';

  const bayTub = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.1, 1.16), matteCarbonMat);
  bayTub.position.set(0, 0.42, 1.44);
  engineBayGroup.add(bayTub);

  // V6 / Twin-Turbo Aluminum Block & Sculpted Acoustic Engine Cover
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.72), engineMetalMat);
  block.position.set(0, 0.62, 1.38);
  engineBayGroup.add(block);

  const acousticCover = new THREE.Mesh(
    createParametricSurface(12, 10, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.31;
      const z = THREE.MathUtils.lerp(1.06, 1.72, v);
      const y = 0.85 + Math.cos(s * Math.PI * 0.5) * 0.04 - v * 0.06;
      return [x, y, z];
    }),
    engineCoverMat
  );
  engineBayGroup.add(acousticCover);

  // Amber performance badge stripe on engine cover
  const coverStripe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.018, 0.075), caliperMat);
  coverStripe.position.set(0, 0.875, 1.36);
  coverStripe.rotation.x = 0.09;
  engineBayGroup.add(coverStripe);

  // Twin curved turbo intake pipes (TubeGeometry)
  [-1, 1].forEach((side) => {
    const intakeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.16, 0.78, 1.56),
      new THREE.Vector3(side * 0.32, 0.76, 1.72),
      new THREE.Vector3(side * 0.44, 0.66, 1.76)
    ]);
    engineBayGroup.add(new THREE.Mesh(new THREE.TubeGeometry(intakeCurve, 16, 0.028, 10, false), chromeMat));

    // Strut tower domes
    const strutTower = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.135, 0.2, 18), engineMetalMat);
    strutTower.position.set(side * 0.56, 0.74, 1.32);
    engineBayGroup.add(strutTower);
  });

  // Aluminum Strut Brace Bar spanning across the engine bay
  const braceCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.56, 0.85, 1.32),
    new THREE.Vector3(-0.24, 0.9, 1.12),
    new THREE.Vector3(0.24, 0.9, 1.12),
    new THREE.Vector3(0.56, 0.85, 1.32)
  ]);
  engineBayGroup.add(new THREE.Mesh(new THREE.TubeGeometry(braceCurve, 20, 0.018, 8, false), chromeMat));

  // Battery, Coolant Reservoir, Radiator & Copper AC Lines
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
    new THREE.SphereGeometry(0.105, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.3, metalness: 0.08 })
  );
  coolantSphere.scale.set(1.15, 0.82, 1.0);
  coolantSphere.position.set(0.45, 0.7, 1.08);
  engineBayGroup.add(coolantSphere);

  const radiator = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.34, 0.08), engineMetalMat);
  radiator.position.set(0, 0.56, 1.92);
  engineBayGroup.add(radiator);

  const acCondenserLine = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.82, 10), copperMat);
  acCondenserLine.rotation.z = Math.PI / 2;
  acCondenserLine.position.set(0, 0.73, 1.85);
  engineBayGroup.add(acCondenserLine);

  tagZone(engineBayGroup, 'engine');
  root.add(engineBayGroup);

  // Articulated Doubly-Curved Hood Pivot (hinged at cowl z = 0.94, y = 0.95)
  const hoodPivot = new THREE.Group();
  hoodPivot.name = 'Hood_Pivot';
  hoodPivot.position.set(0, 0.95, 0.94);

  const hoodSurfaceGeo = createParametricSurface(24, 18, (u, v) => {
    const s = (u - 0.5) * 2; // -1 to +1
    const localZ = v * 1.24; // 0 (cowl) to +1.24 (front edge)
    const worldZ = 0.94 + localZ;
    const halfW = THREE.MathUtils.lerp(0.68, 0.55, Math.pow(v, 1.1));
    const x = s * halfW;

    // Gentle dome crown + twin subtle V-shaped power creases
    const baseDrop = beltlineHeightAtZ(worldZ) - 0.95;
    const crown = Math.cos(s * Math.PI * 0.5) * 0.042 * (1 - v * 0.35);
    const powerRidge =
      Math.exp(-Math.pow((Math.abs(s) - (0.52 - v * 0.14)) / 0.11, 2)) * 0.016 * Math.sin(v * Math.PI);
    const frontLipDrop = -Math.pow(Math.max(0, v - 0.85) / 0.15, 2) * 0.045;
    const y = baseDrop + crown + powerRidge + frontLipDrop;
    return [x, y, localZ];
  });
  const hoodPanel = new THREE.Mesh(hoodSurfaceGeo, bodyPaintMat);
  hoodPivot.add(hoodPanel);

  // Metallic Hood Nose Emblem
  const emblem = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.012, 20), chromeMat);
  emblem.position.set(0, -0.225, 1.16);
  emblem.rotation.x = 0.35;
  hoodPivot.add(emblem);

  tagZone(hoodPivot, 'engine');
  root.add(hoodPivot);

  // =========================================================================
  // 5. DETAILED CABIN INTERIOR & SCULPTED ARTICULATED DOORS (cabin zone)
  // =========================================================================
  const cabinGroup = new THREE.Group();
  cabinGroup.name = 'Cabin_Interior';

  const cabinFloor = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.07, 1.65), leatherMat);
  cabinFloor.position.set(0, 0.34, 0.06);
  cabinGroup.add(cabinFloor);

  // Sloped center console + gear selector
  const consoleBase = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.32, 1.38), seatBolsterMat);
  consoleBase.position.set(0, 0.52, 0.12);
  cabinGroup.add(consoleBase);

  const gearKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.09, 12), chromeMat);
  gearKnob.position.set(0, 0.72, 0.32);
  gearKnob.rotation.x = -0.18;
  cabinGroup.add(gearKnob);

  // Wrap-around Dashboard, Digital Instrument Cluster & Central HVAC Display
  const dashBody = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.3, 0.44), leatherMat);
  dashBody.position.set(0, 0.82, 0.72);
  cabinGroup.add(dashBody);

  const climateDisplay = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.17, 0.025), screenMat);
  climateDisplay.position.set(0, 0.92, 0.51);
  climateDisplay.rotation.x = -0.16;
  cabinGroup.add(climateDisplay);

  // Turbine AC Vents
  [-0.5, -0.18, 0.18, 0.5].forEach((x) => {
    const ventRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 8, 18), chromeMat);
    ventRing.position.set(x, 0.81, 0.495);
    cabinGroup.add(ventRing);
  });

  // 3-Spoke Sport Steering Wheel (left-hand drive +X)
  const steerGroup = new THREE.Group();
  steerGroup.position.set(0.38, 0.88, 0.42);
  steerGroup.rotation.x = -0.34;
  steerGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.02, 12, 28), leatherMat));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.04, 16), seatBolsterMat);
  hub.rotation.x = Math.PI / 2;
  steerGroup.add(hub);
  [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((a) => {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.13, 0.018), chromeMat);
    sp.position.set(Math.sin(a) * 0.075, -Math.cos(a) * 0.075, 0);
    sp.rotation.z = a;
    steerGroup.add(sp);
  });
  cabinGroup.add(steerGroup);

  // Sculpted Bolstered Sport Seats (Front + Rear)
  [-0.38, 0.38].forEach((x) => {
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.48), leatherMat);
    cushion.position.set(x, 0.48, 0.04);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.62, 0.11), leatherMat);
    back.position.set(x, 0.82, -0.18);
    back.rotation.x = -0.22;
    // Side bolsters
    [-0.21, 0.21].forEach((bx) => {
      const bolster = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.54, 0.15), seatBolsterMat);
      bolster.position.set(x + bx, 0.8, -0.14);
      bolster.rotation.x = -0.22;
      cabinGroup.add(bolster);
    });
    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.09), seatBolsterMat);
    headrest.position.set(x, 1.18, -0.26);
    cabinGroup.add(cushion, back, headrest);
  });

  const rearSeat = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.18, 0.48), leatherMat);
  rearSeat.position.set(0, 0.5, -0.84);
  const rearBack = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.52, 0.13), leatherMat);
  rearBack.position.set(0, 0.82, -1.06);
  rearBack.rotation.x = -0.22;
  cabinGroup.add(rearSeat, rearBack);

  tagZone(cabinGroup, 'cabin');
  root.add(cabinGroup);

  // Sculpted Articulated Frameless Doors (matching exact body contour & crease!)
  function buildSculptedDoor(sideSign, name) {
    const pivot = new THREE.Group();
    pivot.name = name;
    const hingeX = sideSign * 0.88;
    const hingeZ = 0.86;
    pivot.position.set(hingeX, 0.66, hingeZ);

    // Outer doubly-curved door skin matching flank geometry
    const doorSkinGeo = createParametricSurface(18, 10, (u, v) => {
      const worldZ = THREE.MathUtils.lerp(0.86, -0.46, u);
      const yBottom = 0.34;
      const yTop = beltlineHeightAtZ(worldZ);
      const worldY = THREE.MathUtils.lerp(yBottom, yTop, v);
      const halfW = bodyHalfWidthAtZ(worldZ);
      const bulge = Math.sin(v * Math.PI) * 0.055;
      const crease = Math.exp(-Math.pow((v - 0.78) / 0.12, 2)) * 0.032;
      const lowerTuck = (1 - v) * (1 - v) * 0.04;
      const topTuck = Math.pow(Math.max(0, v - 0.84) / 0.16, 2) * 0.075;
      const worldX = sideSign * (halfW + bulge + crease - lowerTuck - topTuck);
      return [worldX - hingeX, worldY - 0.66, worldZ - hingeZ];
    });
    pivot.add(new THREE.Mesh(doorSkinGeo, bodyPaintMat));

    // Inner door trim card
    const innerCard = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.52, 1.24), leatherMat);
    innerCard.position.set(-sideSign * 0.04, -0.02, -0.66);
    pivot.add(innerCard);

    // Curved frameless coupe window glass with tumblehome lean
    const doorWindowGeo = createParametricSurface(14, 8, (u, v) => {
      const worldZ = THREE.MathUtils.lerp(0.76, -0.46, u);
      const yBot = beltlineHeightAtZ(worldZ) - 0.01;
      const yRoof = worldZ > 0.32
        ? THREE.MathUtils.lerp(1.06, 1.37, (0.76 - worldZ) / 0.44)
        : THREE.MathUtils.lerp(1.37, 1.4, (0.32 - worldZ) / 0.78);
      const worldY = THREE.MathUtils.lerp(yBot, yRoof, v);
      const worldX = sideSign * THREE.MathUtils.lerp(bodyHalfWidthAtZ(worldZ) - 0.07, 0.65, v);
      return [worldX - hingeX, worldY - 0.66, worldZ - hingeZ];
    });
    const doorGlass = new THREE.Mesh(doorWindowGeo, glassMat);
    doorGlass.renderOrder = 3;
    pivot.add(doorGlass);

    // Flush metallic door handle
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.032, 0.18), chromeMat);
    handle.position.set(sideSign * 0.072, 0.17, -0.96);
    pivot.add(handle);

    // Aerodynamic Wing Mirror with subtle LED indicator strip
    const mirrorStem = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.036, 0.06), glossBlackMat);
    mirrorStem.position.set(sideSign * 0.08, 0.31, -0.18);
    const mirrorShell = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 12), bodyPaintMat);
    mirrorShell.scale.set(1.25, 0.72, 0.85);
    mirrorShell.position.set(sideSign * 0.16, 0.34, -0.2);
    const mirrorLed = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.02), headlightMat);
    mirrorLed.position.set(sideSign * 0.16, 0.34, -0.12);
    pivot.add(mirrorStem, mirrorShell, mirrorLed);

    tagZone(pivot, 'cabin');
    return pivot;
  }

  const doorLeftPivot = buildSculptedDoor(1, 'Door_Left_Pivot');
  const doorRightPivot = buildSculptedDoor(-1, 'Door_Right_Pivot');
  root.add(doorLeftPivot, doorRightPivot);

  // =========================================================================
  // 6. REALISTIC LATHE-PROFILE TIRES, CONCAVE 10-SPOKE RIMS & BRAKES
  // =========================================================================
  const wheelsGroup = new THREE.Group();
  wheelsGroup.name = 'Wheels_And_Brakes';
  const wheelEntries = [];

  // Realistic rounded tire cross-section profile via LatheGeometry
  const tireProfile = [
    new THREE.Vector2(0.255, -0.135),
    new THREE.Vector2(0.32, -0.145),
    new THREE.Vector2(0.37, -0.128),
    new THREE.Vector2(0.386, -0.095),
    new THREE.Vector2(0.389, 0.0),
    new THREE.Vector2(0.386, 0.095),
    new THREE.Vector2(0.37, 0.128),
    new THREE.Vector2(0.32, 0.145),
    new THREE.Vector2(0.255, 0.135)
  ];
  const sharedTireGeo = new THREE.LatheGeometry(tireProfile, 40);
  sharedTireGeo.rotateZ(Math.PI / 2);

  // Concave machined alloy barrel via LatheGeometry
  const rimProfile = [
    new THREE.Vector2(0.252, -0.125),
    new THREE.Vector2(0.236, -0.125),
    new THREE.Vector2(0.234, 0.085),
    new THREE.Vector2(0.256, 0.122),
    new THREE.Vector2(0.264, 0.122),
    new THREE.Vector2(0.264, -0.125)
  ];
  const sharedRimBarrelGeo = new THREE.LatheGeometry(rimProfile, 36);
  sharedRimBarrelGeo.rotateZ(Math.PI / 2);

  const wheelConfigs = [
    { name: 'Wheel_FL', x: 0.89, y: 0.388, z: 1.32, zoneId: 'wheels', side: 1 },
    { name: 'Wheel_FR', x: -0.89, y: 0.388, z: 1.32, zoneId: 'brakes', side: -1 },
    { name: 'Wheel_RL', x: 0.89, y: 0.388, z: -1.34, zoneId: 'wheels', side: 1 },
    { name: 'Wheel_RR', x: -0.89, y: 0.388, z: -1.34, zoneId: 'brakes', side: -1 }
  ];

  wheelConfigs.forEach((cfg) => {
    const wheelAssembly = new THREE.Group();
    wheelAssembly.name = cfg.name;
    wheelAssembly.position.set(cfg.x, cfg.y, cfg.z);

    // Lathe tire
    wheelAssembly.add(new THREE.Mesh(sharedTireGeo, tireMat));

    // Alloy barrel
    const barrel = new THREE.Mesh(sharedRimBarrelGeo, rimInnerMat);
    if (cfg.side < 0) barrel.scale.x = -1;
    wheelAssembly.add(barrel);

    // Outer machined lip ring
    const lipRing = new THREE.Mesh(new THREE.TorusGeometry(0.256, 0.012, 10, 36), rimMat);
    lipRing.rotation.y = Math.PI / 2;
    lipRing.position.x = cfg.side * 0.118;
    wheelAssembly.add(lipRing);

    // Concave center hub + 5 lug bolts
    const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.08, 20), rimMat);
    hubCap.rotation.z = Math.PI / 2;
    hubCap.position.x = cfg.side * 0.065;
    wheelAssembly.add(hubCap);

    const centerBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 16), glossBlackMat);
    centerBadge.rotation.z = Math.PI / 2;
    centerBadge.position.x = cfg.side * 0.102;
    wheelAssembly.add(centerBadge);

    // 5 Y-split concave sport spokes (10 slim machined blades angling outward from hub to lip)
    for (let s = 0; s < 5; s += 1) {
      const baseAngle = (s / 5) * Math.PI * 2;
      [-0.14, 0.14].forEach((offset) => {
        const angle = baseAngle + offset;
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.21, 0.02), rimMat);
        const midR = 0.148;
        spoke.position.set(
          cfg.side * 0.095,
          Math.cos(angle) * midR,
          Math.sin(angle) * midR
        );
        spoke.rotation.x = -angle;
        // Slight concave dish tilt
        spoke.rotation.z = cfg.side * -0.14;
        wheelAssembly.add(spoke);
      });

      // Lug bolt
      const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.025, 8), chromeMat);
      lug.rotation.z = Math.PI / 2;
      lug.position.set(
        cfg.side * 0.102,
        Math.cos(baseAngle) * 0.044,
        Math.sin(baseAngle) * 0.044
      );
      wheelAssembly.add(lug);
    }

    // Large Cross-Drilled Ventilated Brake Rotor
    const rotorGeo = new THREE.CylinderGeometry(0.205, 0.205, 0.026, 32);
    rotorGeo.rotateZ(Math.PI / 2);
    const rotor = new THREE.Mesh(rotorGeo, rotorMat);
    rotor.position.x = cfg.side * 0.015;
    wheelAssembly.add(rotor);

    // Multi-Piston Curved Performance Brake Caliper (Amber Gold)
    const caliperGroup = new THREE.Group();
    const caliperBody = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.175, 0.095), caliperMat);
    caliperBody.position.set(cfg.side * 0.026, 0.045, -0.155);
    caliperBody.rotation.x = 0.28;
    caliperGroup.add(caliperBody);
    wheelAssembly.add(caliperGroup);

    // Coilover Suspension Damper & Spring behind wheel
    const damper = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.36, 12), engineMetalMat);
    damper.position.set(-cfg.side * 0.19, 0.24, 0);
    const spring = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.2, 14, 6, true), copperMat);
    spring.position.set(-cfg.side * 0.19, 0.27, 0);
    wheelAssembly.add(damper, spring);

    tagZone(wheelAssembly, cfg.zoneId);
    rotor.userData.zoneId = 'brakes';
    caliperBody.userData.zoneId = 'brakes';

    wheelsGroup.add(wheelAssembly);
    wheelEntries.push(wheelAssembly);
  });

  root.add(wheelsGroup);

  // =========================================================================
  // 7. AERODYNAMIC REAR DIFFUSER, QUAD EXHAUST TIPS & REAR AXLE (exhaust zone)
  // =========================================================================
  const exhaustGroup = new THREE.Group();
  exhaustGroup.name = 'Exhaust_And_RearAxle';

  // Gloss-black curved rear diffuser
  const diffuser = new THREE.Mesh(
    createParametricSurface(20, 6, (u, v) => {
      const s = (u - 0.5) * 2;
      const x = s * 0.78;
      const y = THREE.MathUtils.lerp(0.24, 0.44, v);
      const z = -2.275 + 0.12 * s * s + v * 0.04;
      return [x, y, z];
    }),
    glossBlackMat
  );
  exhaustGroup.add(diffuser);

  // 5 sharp vertical diffuser strakes
  [-0.36, -0.18, 0, 0.18, 0.36].forEach((x) => {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.17, 0.2), glossBlackMat);
    fin.position.set(x, 0.32, -2.23);
    exhaustGroup.add(fin);
  });

  // Rear Axle, Differential & Muffler Canister
  const rearAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1.46, 14), engineMetalMat);
  rearAxle.rotation.z = Math.PI / 2;
  rearAxle.position.set(0, 0.36, -1.34);
  exhaustGroup.add(rearAxle);

  const diffHousing = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 12), engineCoverMat);
  diffHousing.position.set(0, 0.36, -1.34);
  exhaustGroup.add(diffHousing);

  const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.76, 18), exhaustMat);
  muffler.rotation.z = Math.PI / 2;
  muffler.position.set(0, 0.3, -1.84);
  exhaustGroup.add(muffler);

  // Quad thin-walled brushed titanium exhaust tips
  [-0.6, -0.47, 0.47, 0.6].forEach((x) => {
    const outerTip = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.048, 0.22, 22, 1, true), exhaustMat);
    outerTip.rotation.x = Math.PI / 2;
    outerTip.position.set(x, 0.31, -2.22);
    exhaustGroup.add(outerTip);

    const tipLip = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.005, 8, 22), chromeMat);
    tipLip.position.set(x, 0.31, -2.33);
    exhaustGroup.add(tipLip);

    const innerBore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.92 })
    );
    innerBore.rotation.x = Math.PI / 2;
    innerBore.position.set(x, 0.31, -2.25);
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
