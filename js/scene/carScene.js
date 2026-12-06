import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { CAR_ZONES, getZoneById } from '../data/services.js';
import { MODEL_CONFIG } from '../config.js';
import { createProceduralCar } from './proceduralCar.js';

const DEFAULT_CAMERA_POS = new THREE.Vector3(4.35, 1.95, 4.15);
const DEFAULT_CAMERA_TARGET = new THREE.Vector3(0, 0.68, 0.05);

// Reusable scratch vectors (zero per-frame GC)
const _projVec = new THREE.Vector3();
const _mouse = new THREE.Vector2();
const _highlightColor = new THREE.Color(0x38bdf8);
const _blackColor = new THREE.Color(0x000000);

function detectSoftwareWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return {
      supported: true,
      isSoftwareGl: /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu)
    };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(128, 256, 20, 128, 256, 128);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.46)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export class CarShowroomScene {
  constructor({
    container,
    hotspotLayer,
    hoverTooltip,
    onZoneSelect,
    onLoadProgress,
    onLoadComplete,
    onFallbackActivated
  }) {
    this.container = container;
    this.hotspotLayer = hotspotLayer;
    this.hoverTooltip = hoverTooltip;
    this.onZoneSelect = onZoneSelect;
    this.onLoadProgress = onLoadProgress;
    this.onLoadComplete = onLoadComplete;
    this.onFallbackActivated = onFallbackActivated;

    const webglProbe = detectSoftwareWebGL();
    this.webglSupported = webglProbe.supported;
    this.isSoftwareGl = webglProbe.isSoftwareGl;

    this.activeZoneId = null;
    this.hoveredZoneId = null;
    this.partsOpenOverride = false;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.animTargets = {
      hood: 0,
      doorLeft: 0,
      doorRight: 0,
      lightsBoost: 0
    };
    this.animState = {
      hood: 0,
      doorLeft: 0,
      doorRight: 0,
      lightsBoost: 0
    };

    this.cameraGoalPos = null;
    this.cameraGoalTarget = null;
    this.clock = new THREE.Clock();

    this.renderBusy = false;
    this.renderDirty = false;
    this.frameId = 0;
    this.lastHoverTime = 0;
    this.pointerDownPos = { x: 0, y: 0 };
    this.activePointerId = null;

    this.raycaster = new THREE.Raycaster();
    this.raycastProxies = [];
    this.zoneMeshes = new Map();
    this.hotspotElements = new Map();
    this.boundParts = {
      hood: null,
      doorLeft: null,
      doorRight: null,
      headlightMaterial: null,
      taillightMaterial: null
    };
    this.initialPartRotations = new WeakMap();
    this.gltfMixer = null;
    this.gltfActions = [];
    this.activeModelGroup = null;
    this.modelSource = 'procedural';

    if (!this.webglSupported) {
      this.onFallbackActivated?.('Váš prehliadač nepodporuje WebGL — zobrazujeme náhradný režim.');
      this.buildHotspotElements();
      return;
    }

    try {
      this.initRendererAndScene();
      this.initLightingAndShowroom();
      this.initControls();
      this.buildRaycastProxies();
      this.buildHotspotElements();
      this.bindEvents();
      this.loadInitialCar();
    } catch (error) {
      console.error('Chyba pri inicializácii 3D scény:', error);
      this.webglSupported = false;
      this.buildHotspotElements();
      this.onFallbackActivated?.('Nepodarilo sa spustiť 3D akceleráciu — zobrazujeme náhradný režim.');
    }
  }

  getResponsiveFov(width, height) {
    const aspect = width / Math.max(height, 1);
    if (aspect >= 1.0) return 40;
    const t = THREE.MathUtils.clamp((1.0 - aspect) / 0.55, 0, 1);
    return Math.round(40 + t * 10);
  }

  getResponsiveCameraPreset(basePos, baseTarget) {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    const aspect = width / Math.max(height, 1);

    const target = baseTarget.clone();
    const pos = basePos.clone();

    if (aspect < 0.92) {
      const t = THREE.MathUtils.clamp((0.92 - aspect) / 0.45, 0, 1);
      const distScale = 1 + t * 0.42;
      const offset = pos.clone().sub(target).multiplyScalar(distScale);
      offset.y += t * 0.22;
      target.y += t * 0.08;
      pos.copy(target).add(offset);
    }

    return { pos, target };
  }

  initRendererAndScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x070b12);
    this.scene.fog = new THREE.FogExp2(0x070b12, 0.038);

    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(this.getResponsiveFov(width, height), width / height, 0.1, 80);
    const initial = this.getResponsiveCameraPreset(DEFAULT_CAMERA_POS, DEFAULT_CAMERA_TARGET);
    this.camera.position.copy(initial.pos);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance'
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.appendChild(this.renderer.domElement);

    // Mandatory studio environment map for metallic car paint & alloy reflections
    try {
      const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
      this.envRenderTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.035);
      this.scene.environment = this.envRenderTarget.texture;
      pmremGenerator.dispose();
    } catch (error) {
      console.warn('PMREM environment fallback:', error);
    }
  }

  initLightingAndShowroom() {
    // Cool sky / dark workshop floor hemisphere fill
    const hemiLight = new THREE.HemisphereLight(0xcbe2fa, 0x0b111c, 0.82);
    hemiLight.position.set(0, 12, 0);
    this.scene.add(hemiLight);

    // Warm primary key light (casts soft shadow)
    const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.35);
    keyLight.position.set(6.5, 9.5, 5.5);
    if (!this.isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 26;
      const d = 4.6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    this.scene.add(keyLight);

    // Cool rear rim light for crisp silhouette separation
    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 1.25);
    rimLight.position.set(-6.0, 4.8, -6.5);
    this.scene.add(rimLight);

    // Studio overhead softboxes (skipped on software WebGL or unsupported GPUs)
    if (!this.isSoftwareGl) {
      try {
        RectAreaLightUniformsLib.init();
        const topSoftbox = new THREE.RectAreaLight(0xe8f4ff, 3.2, 6.2, 2.0);
        topSoftbox.position.set(0, 4.1, 0.15);
        topSoftbox.lookAt(0, 0.5, 0.15);
        this.scene.add(topSoftbox);

        const sideStrip = new THREE.RectAreaLight(0xffe9c2, 1.85, 4.6, 0.65);
        sideStrip.position.set(4.5, 1.75, 1.2);
        sideStrip.lookAt(0, 0.78, 0.3);
        this.scene.add(sideStrip);

        const leftStrip = new THREE.RectAreaLight(0xbbe6ff, 1.25, 4.4, 0.65);
        leftStrip.position.set(-4.5, 1.8, -0.6);
        leftStrip.lookAt(0, 0.78, -0.2);
        this.scene.add(leftStrip);
      } catch (error) {
        console.warn('RectAreaLight fallback to directional fill:', error);
        const fillLight = new THREE.DirectionalLight(0xe2f1ff, 0.95);
        fillLight.position.set(-4, 6, 4);
        this.scene.add(fillLight);
      }
    }

    // Showroom Floor (offset slightly below y=0 to avoid z-fighting)
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b111c,
      metalness: 0.35,
      roughness: 0.58
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(24, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Brushed showroom turntable disc + subtle metallic ring
    const turntable = new THREE.Mesh(
      new THREE.CylinderGeometry(3.25, 3.35, 0.04, 64),
      new THREE.MeshStandardMaterial({
        color: 0x101827,
        metalness: 0.55,
        roughness: 0.38
      })
    );
    turntable.position.y = -0.02;
    turntable.receiveShadow = true;
    this.scene.add(turntable);

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.7,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    const turntableRing = new THREE.Mesh(new THREE.RingGeometry(3.16, 3.2, 72), ringMat);
    turntableRing.rotation.x = -Math.PI / 2;
    turntableRing.position.y = 0.004;
    this.scene.add(turntableRing);

    // Contact shadow plane directly underneath the car
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 5.2),
      new THREE.MeshBasicMaterial({
        map: createContactShadowTexture(),
        transparent: true,
        opacity: 0.62,
        depthWrite: false
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.006;
    this.scene.add(shadowPlane);
  }

  initControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.copy(DEFAULT_CAMERA_TARGET);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = 2.1;
    this.controls.maxDistance = 8.6;
    this.controls.minPolarAngle = 0.22;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.04;
    this.controls.rotateSpeed = 0.75;
    this.controls.zoomSpeed = 0.85;
    this.controls.update();

    this.controls.addEventListener('start', () => {
      // Cancel scripted camera fly-to when user grabs the scene manually
      this.cameraGoalPos = null;
      this.cameraGoalTarget = null;
    });

    this.controls.addEventListener('change', () => {
      this.requestRender();
    });
  }

  buildRaycastProxies() {
    const proxyDefs = [
      { zoneId: 'engine', size: [1.55, 0.78, 1.32], pos: [0, 0.76, 1.48] },
      { zoneId: 'wheels', size: [0.5, 0.84, 0.88], pos: [0.94, 0.42, 1.32] },
      { zoneId: 'wheels', size: [0.5, 0.84, 0.88], pos: [0.94, 0.42, -1.34] },
      { zoneId: 'brakes', size: [0.5, 0.84, 0.88], pos: [-0.94, 0.42, 1.32] },
      { zoneId: 'brakes', size: [0.5, 0.84, 0.88], pos: [-0.94, 0.42, -1.34] },
      { zoneId: 'cabin', size: [1.84, 1.05, 1.68], pos: [0, 0.98, 0.02] },
      { zoneId: 'body', size: [1.9, 0.65, 0.62], pos: [0, 0.62, 2.04] },
      { zoneId: 'body', size: [1.85, 0.65, 0.78], pos: [0, 0.82, -1.86] },
      { zoneId: 'exhaust', size: [1.8, 0.52, 0.95], pos: [0, 0.34, -1.94] }
    ];

    const invisibleMat = new THREE.MeshBasicMaterial({ visible: false });
    this.proxyGroup = new THREE.Group();
    this.proxyGroup.name = 'RaycastProxies';

    proxyDefs.forEach((def) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(...def.size), invisibleMat);
      mesh.position.set(...def.pos);
      mesh.userData.zoneId = def.zoneId;
      this.proxyGroup.add(mesh);
      this.raycastProxies.push(mesh);
    });

    this.scene.add(this.proxyGroup);
  }

  buildHotspotElements() {
    if (!this.hotspotLayer) return;
    this.hotspotLayer.replaceChildren();
    this.hotspotElements.clear();

    const hotspotIcons = {
      engine: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 10V7h8v3m-4-3V4m-3 0h6M4 11h2l2-2h8l2 2h2v7h-3l-2 2H9l-2-2H4v-7z" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      wheels: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>`,
      brakes: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M18.5 6.5A9.5 9.5 0 0 1 21 12a9.5 9.5 0 0 1-2.5 5.5" stroke-linecap="round"/></svg>`,
      cabin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" stroke-linecap="round"/></svg>`,
      body: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 14l2-5h12l2 5v4H4v-4z" stroke-linejoin="round"/><path d="M7 14h2M15 14h2" stroke-linecap="round"/></svg>`,
      exhaust: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 14h7l3-4h8v4h-6l-3 4H3v-4z" stroke-linejoin="round"/></svg>`,
      maintenance: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5h6M9 13l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    };

    CAR_ZONES.forEach((zone) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-pin';
      btn.dataset.zone = zone.id;
      btn.setAttribute('aria-label', `Vybraná zóna ${zone.title}`);
      btn.setAttribute('aria-hidden', 'true');
      btn.tabIndex = -1;

      const iconWrap = document.createElement('span');
      iconWrap.className = 'hotspot-icon';
      iconWrap.innerHTML = hotspotIcons[zone.icon] || '';

      const label = document.createElement('span');
      label.className = 'hotspot-label';
      label.textContent = zone.title;

      btn.append(iconWrap, label);
      btn.addEventListener('click', (event) => {
        event.stopPropagation();
        this.focusZone(zone.id);
        this.onZoneSelect?.(zone.id);
      });

      this.hotspotLayer.appendChild(btn);
      this.hotspotElements.set(zone.id, { element: btn, anchor: new THREE.Vector3(...zone.hotspot) });
    });
  }

  async loadInitialCar() {
    this.onLoadProgress?.(18, 'Inicializácia 3D dielne...');

    let modelUrl = MODEL_CONFIG.customModelUrl?.trim() || '';
    const isStaticHost =
      window.location.protocol === 'file:' || /\.github\.io$/i.test(window.location.hostname);

    if (!modelUrl && MODEL_CONFIG.autoDetectEndpoint && !isStaticHost) {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 2500);
      try {
        const response = await fetch(MODEL_CONFIG.autoDetectEndpoint, {
          signal: controller.signal
        });
        if (response.ok) {
          const payload = await response.json();
          if (payload && typeof payload.url === 'string' && payload.url.length > 0) {
            modelUrl = payload.url;
          }
        }
      } catch {
        // Static hosting or timeout — proceed directly to procedural model
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    if (modelUrl) {
      try {
        await this.loadExternalGltf(modelUrl);
        return;
      } catch (error) {
        console.warn('Nepodarilo sa načítať externý 3D model, aktivujem vstavaný 3D model:', error);
      }
    }

    this.onLoadProgress?.(68, 'Zostavovanie interaktívneho 3D modelu...');
    try {
      this.mountProceduralCar();
    } catch (error) {
      console.error('Chyba pri načítaní vstavaného 3D modelu:', error);
      this.onFallbackActivated?.('Nepodarilo sa zobraziť 3D model — zobrazujeme náhradný režim.');
    }
  }

  mountProceduralCar() {
    this.clearCurrentModel();

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const { root, parts } = createProceduralCar({
      isSoftwareGl: this.isSoftwareGl,
      maxAnisotropy: maxAniso
    });

    this.activeModelGroup = root;
    this.modelSource = 'procedural';
    this.boundParts = {
      hood: parts.hood,
      doorLeft: parts.doorLeft,
      doorRight: parts.doorRight,
      headlightMaterial: parts.headlightMaterial,
      taillightMaterial: parts.taillightMaterial
    };

    if (parts.hood) this.initialPartRotations.set(parts.hood, parts.hood.rotation.clone());
    if (parts.doorLeft) this.initialPartRotations.set(parts.doorLeft, parts.doorLeft.rotation.clone());
    if (parts.doorRight) this.initialPartRotations.set(parts.doorRight, parts.doorRight.rotation.clone());

    this.indexZoneMeshes(root);
    this.scene.add(root);

    if (!this.isSoftwareGl) {
      try {
        this.renderer.compile(this.scene, this.camera);
      } catch (error) {
        console.warn('Shader pre-compile warning:', error);
      }
    }

    this.onLoadProgress?.(100, 'Pripravené');
    this.onLoadComplete?.({ source: 'procedural' });
    this.requestRender();
  }

  loadExternalGltf(url) {
    return new Promise((resolve, reject) => {
      const loader = new GLTFLoader();
      this.onLoadProgress?.(35, 'Načítavam 3D model vozidla (.glb)...');

      loader.load(
        url,
        (gltf) => {
          this.clearCurrentModel();
          const model = gltf.scene;

          // Center horizontally, normalize length to targetCarLength, ground bottom to y=0
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const maxHoriz = Math.max(size.x, size.z, 0.001);
          const scale = MODEL_CONFIG.targetCarLength / maxHoriz;
          model.scale.setScalar(scale);

          // Rotate 90° if car was exported along X axis instead of Z
          if (size.x > size.z * 1.15) {
            model.rotation.y = Math.PI / 2;
          }

          model.updateMatrixWorld(true);
          const scaledBox = new THREE.Box3().setFromObject(model);
          const center = scaledBox.getCenter(new THREE.Vector3());
          model.position.x -= center.x;
          model.position.z -= center.z;
          model.position.y -= scaledBox.min.y;

          this.boundParts = {
            hood: null,
            doorLeft: null,
            doorRight: null,
            headlightMaterial: null,
            taillightMaterial: null
          };

          const patterns = MODEL_CONFIG.partNamePatterns;
          model.traverse((child) => {
            const name = child.name || '';
            if (!this.boundParts.hood && patterns.hood.test(name)) {
              this.boundParts.hood = child;
              this.initialPartRotations.set(child, child.rotation.clone());
            } else if (!this.boundParts.doorLeft && patterns.doorLeft.test(name)) {
              this.boundParts.doorLeft = child;
              this.initialPartRotations.set(child, child.rotation.clone());
            } else if (!this.boundParts.doorRight && patterns.doorRight.test(name)) {
              this.boundParts.doorRight = child;
              this.initialPartRotations.set(child, child.rotation.clone());
            }

            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              if (patterns.hood.test(name)) child.userData.zoneId = 'engine';
              else if (patterns.doorLeft.test(name) || patterns.doorRight.test(name)) child.userData.zoneId = 'cabin';
              else if (patterns.brakes.test(name)) child.userData.zoneId = 'brakes';
              else if (patterns.wheels.test(name)) child.userData.zoneId = 'wheels';
              else if (patterns.exhaust.test(name)) child.userData.zoneId = 'exhaust';
              else if (patterns.lights.test(name)) child.userData.zoneId = 'body';
            }
          });

          if (gltf.animations && gltf.animations.length > 0) {
            this.gltfMixer = new THREE.AnimationMixer(model);
            this.gltfActions = gltf.animations.map((clip) => this.gltfMixer.clipAction(clip));
          }

          this.activeModelGroup = model;
          this.modelSource = 'glb';
          this.indexZoneMeshes(model);
          this.scene.add(model);

          if (!this.isSoftwareGl) {
            this.renderer.compile(this.scene, this.camera);
          }

          this.onLoadProgress?.(100, '3D model načítaný');
          this.onLoadComplete?.({ source: 'glb', url });
          this.requestRender();
          resolve();
        },
        (progress) => {
          if (progress.total > 0) {
            const pct = Math.min(95, 35 + Math.round((progress.loaded / progress.total) * 60));
            this.onLoadProgress?.(pct, `Načítavam 3D model (${pct} %)...`);
          }
        },
        (error) => {
          reject(error);
        }
      );
    });
  }

  /**
   * Umožňuje používateľovi okamžite otestovať vlastný lokálny .glb súbor priamo v prehliadači.
   */
  async loadLocalGlbFile(file) {
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    try {
      await this.loadExternalGltf(blobUrl);
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
  }

  clearCurrentModel() {
    if (this.gltfMixer) {
      this.gltfMixer.stopAllAction();
      this.gltfMixer = null;
      this.gltfActions = [];
    }
    if (this.activeModelGroup) {
      const geometries = new Set();
      const materials = new Set();
      this.scene.remove(this.activeModelGroup);
      this.activeModelGroup.traverse((child) => {
        if (child.isMesh) {
          if (child.geometry) geometries.add(child.geometry);
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m && materials.add(m));
          } else if (child.material) {
            materials.add(child.material);
          }
        }
      });
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      this.activeModelGroup = null;
    }
    this.zoneMeshes.clear();
  }

  indexZoneMeshes(root) {
    this.zoneMeshes.clear();

    // Detect materials shared across multiple zones so hovering/selecting one zone
    // never bleeds into or overwrites the highlight of another zone.
    const matZones = new Map();
    const taggedMeshes = [];

    root.traverse((child) => {
      if (!child.isMesh || !child.userData.zoneId) return;
      taggedMeshes.push(child);
      const zoneId = child.userData.zoneId;
      const mat = child.material;
      if (mat && !Array.isArray(mat)) {
        if (!matZones.has(mat)) matZones.set(mat, new Set());
        matZones.get(mat).add(zoneId);
      }
    });

    const clonedByZoneAndMat = new Map();

    taggedMeshes.forEach((mesh) => {
      const zoneId = mesh.userData.zoneId;
      const mat = mesh.material;
      if (
        mat &&
        !Array.isArray(mat) &&
        mat !== this.boundParts.headlightMaterial &&
        mat !== this.boundParts.taillightMaterial &&
        matZones.get(mat)?.size > 1
      ) {
        const key = `${zoneId}:${mat.uuid}`;
        let zoneMat = clonedByZoneAndMat.get(key);
        if (!zoneMat) {
          zoneMat = mat.clone();
          clonedByZoneAndMat.set(key, zoneMat);
        }
        mesh.material = zoneMat;
      }

      const list = this.zoneMeshes.get(zoneId) || [];
      list.push(mesh);
      this.zoneMeshes.set(zoneId, list);
    });
  }

  focusZone(zoneId) {
    const zone = getZoneById(zoneId);
    if (!zone) return;

    this.activeZoneId = zoneId;
    const preset = this.getResponsiveCameraPreset(
      new THREE.Vector3(...zone.cameraPos),
      new THREE.Vector3(...zone.cameraTarget)
    );
    this.cameraGoalPos = preset.pos;
    this.cameraGoalTarget = preset.target;

    // Trigger articulated opening animation matching the selected zone
    this.animTargets.hood = zone.animation === 'hood' || this.partsOpenOverride ? 1 : 0;
    this.animTargets.doorLeft = zone.animation === 'doors' || this.partsOpenOverride ? 1 : 0;
    this.animTargets.doorRight = zone.animation === 'doors' || this.partsOpenOverride ? 1 : 0;
    this.animTargets.lightsBoost = zone.animation === 'lights' ? 1 : 0;

    this.updateHotspotActiveState();
    this.applyZoneHighlight();
    this.requestRender();
  }

  resetView() {
    this.activeZoneId = null;
    this.partsOpenOverride = false;
    this.animTargets.hood = 0;
    this.animTargets.doorLeft = 0;
    this.animTargets.doorRight = 0;
    this.animTargets.lightsBoost = 0;
    const preset = this.getResponsiveCameraPreset(DEFAULT_CAMERA_POS, DEFAULT_CAMERA_TARGET);
    this.cameraGoalPos = preset.pos;
    this.cameraGoalTarget = preset.target;
    this.updateHotspotActiveState();
    this.applyZoneHighlight();
    this.requestRender();
  }

  toggleOpenAllParts() {
    this.partsOpenOverride = !this.partsOpenOverride;
    const openVal = this.partsOpenOverride ? 1 : 0;
    this.animTargets.hood = openVal;
    this.animTargets.doorLeft = openVal;
    this.animTargets.doorRight = openVal;
    this.requestRender();
    return this.partsOpenOverride;
  }

  setHoveredZone(zoneId, clientX = 0, clientY = 0) {
    if (this.hoveredZoneId !== zoneId) {
      this.hoveredZoneId = zoneId;
      if (this.renderer) {
        this.renderer.domElement.style.cursor = zoneId ? 'pointer' : 'grab';
      }
      this.applyZoneHighlight();
      this.requestRender();
    }

    if (this.hoverTooltip) {
      if (zoneId && clientX > 0 && clientY > 0) {
        const zone = getZoneById(zoneId);
        if (zone) {
          this.hoverTooltip.textContent = `${zone.title} — kliknite pre diagnostiku`;
          this.hoverTooltip.style.transform = `translate3d(${Math.round(clientX + 16)}px, ${Math.round(clientY - 12)}px, 0)`;
          this.hoverTooltip.classList.add('is-visible');
        }
      } else {
        this.hoverTooltip.classList.remove('is-visible');
      }
    }
  }

  applyZoneHighlight() {
    const highlightedZone = this.hoveredZoneId || this.activeZoneId;

    this.zoneMeshes.forEach((meshes, zoneId) => {
      const isLit = zoneId === highlightedZone && zoneId !== 'body';
      meshes.forEach((mesh) => {
        const mat = mesh.material;
        if (!mat || !mat.emissive || mat === this.boundParts.headlightMaterial || mat === this.boundParts.taillightMaterial) {
          return;
        }
        if (mesh.userData.skipEmissiveHighlight) return;
        if (isLit) {
          mat.emissive.copy(_highlightColor);
          mat.emissiveIntensity = zoneId === this.hoveredZoneId ? 0.16 : 0.08;
        } else {
          mat.emissive.copy(_blackColor);
          mat.emissiveIntensity = 0;
        }
      });
    });
  }

  clearSelection() {
    this.activeZoneId = null;
    this.updateHotspotActiveState();
    this.applyZoneHighlight();
    this.requestRender();
  }

  updateHotspotActiveState() {
    this.hotspotElements.forEach(({ element }, zoneId) => {
      const isSelected = zoneId === this.activeZoneId;
      element.classList.toggle('is-active', isSelected);
      element.setAttribute('aria-pressed', String(isSelected));
      element.setAttribute('aria-hidden', String(!isSelected));
      element.tabIndex = isSelected ? 0 : -1;
    });
  }

  updateHotspotPositions() {
    if (!this.camera || !this.hotspotLayer) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.hotspotElements.forEach(({ element, anchor }, zoneId) => {
      // Zobraz ikonu výhradne pre aktuálne kliknutú/vybranú časť vozidla
      if (zoneId !== this.activeZoneId) {
        element.style.opacity = '0';
        element.style.pointerEvents = 'none';
        return;
      }

      _projVec.copy(anchor).project(this.camera);
      const isVisible = _projVec.z < 1 && _projVec.z > -1;
      if (!isVisible) {
        element.style.opacity = '0';
        element.style.pointerEvents = 'none';
        return;
      }

      const rawX = ((_projVec.x + 1) * 0.5) * width;
      const rawY = ((-_projVec.y + 1) * 0.5) * height;
      const padX = Math.min(96, width * 0.24);
      const x = THREE.MathUtils.clamp(rawX, padX, width - padX);
      const y = THREE.MathUtils.clamp(rawY, 84, height - 84);
      element.style.opacity = '1';
      element.style.pointerEvents = 'auto';
      element.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) translate(-50%, -50%)`;
    });
  }

  resolveZoneFromObject(object) {
    let curr = object;
    while (curr) {
      if (curr.userData && curr.userData.zoneId) {
        return curr.userData.zoneId;
      }
      curr = curr.parent;
    }
    return null;
  }

  raycastPointer(event) {
    if (!this.renderer || !this.camera) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    _mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    _mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(_mouse, this.camera);

    // 1. Direct raycast against actual 3D car meshes (accurate even when hood/doors are open)
    if (this.activeModelGroup) {
      const modelHits = this.raycaster.intersectObject(this.activeModelGroup, true);
      for (const hit of modelHits) {
        const zoneId = this.resolveZoneFromObject(hit.object);
        if (zoneId) return zoneId;
      }
    }

    // 2. Fallback proxy hitboxes for external .glb models without named part meshes
    const proxyHits = this.raycaster.intersectObjects(this.raycastProxies, false);
    if (proxyHits.length > 0) {
      return proxyHits[0].object.userData.zoneId || null;
    }
    return null;
  }

  bindEvents() {
    const dom = this.renderer.domElement;

    dom.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      this.activePointerId = event.pointerId;
      this.pointerDownPos.x = event.clientX;
      this.pointerDownPos.y = event.clientY;
    });

    dom.addEventListener('pointermove', (event) => {
      const now = performance.now();
      if (now - this.lastHoverTime < 45) return;
      this.lastHoverTime = now;

      if (event.buttons > 0 || event.pointerType === 'touch') {
        this.setHoveredZone(null);
        return;
      }
      const hitZone = this.raycastPointer(event);
      this.setHoveredZone(hitZone, event.clientX, event.clientY);
    });

    dom.addEventListener('pointerleave', () => {
      this.setHoveredZone(null);
    });

    dom.addEventListener('pointercancel', () => {
      this.activePointerId = null;
    });

    dom.addEventListener('pointerup', (event) => {
      if (this.activePointerId !== event.pointerId) return;
      this.activePointerId = null;
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const dx = event.clientX - this.pointerDownPos.x;
      const dy = event.clientY - this.pointerDownPos.y;
      const dragThreshold = event.pointerType === 'touch' ? 14 : 10;
      if (Math.hypot(dx, dy) > dragThreshold) return; // Ignore orbit drags

      const hitZone = this.raycastPointer(event);
      if (hitZone) {
        this.setHoveredZone(null);
        this.focusZone(hitZone);
        this.onZoneSelect?.(hitZone);
      }
    });

    dom.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      window.cancelAnimationFrame(this.frameId);
      window.clearTimeout(this.frameId);
      this.onFallbackActivated?.('Grafický kontext 3D zobrazenia bol prerušený.');
    });

    dom.addEventListener('webglcontextrestored', () => {
      this.requestRender();
    });

    this.handleResize = () => {
      if (!this.renderer || !this.camera) return;
      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || window.innerHeight;
      this.camera.fov = this.getResponsiveFov(width, height);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      this.requestRender();
    };
    window.addEventListener('resize', this.handleResize);
  }

  stepTransitions(delta) {
    const dt = Math.min(delta, 0.08);
    const speed = this.reducedMotion ? 30 : 6.2;
    let needsMoreFrames = false;

    // Smooth camera preset interpolation
    if (this.cameraGoalPos && this.cameraGoalTarget) {
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, this.cameraGoalPos.x, speed, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, this.cameraGoalPos.y, speed, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, this.cameraGoalPos.z, speed, dt);

      this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, this.cameraGoalTarget.x, speed, dt);
      this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, this.cameraGoalTarget.y, speed, dt);
      this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, this.cameraGoalTarget.z, speed, dt);

      const posDist = this.camera.position.distanceTo(this.cameraGoalPos);
      const tgtDist = this.controls.target.distanceTo(this.cameraGoalTarget);
      if (posDist < 0.015 && tgtDist < 0.015) {
        this.camera.position.copy(this.cameraGoalPos);
        this.controls.target.copy(this.cameraGoalTarget);
        this.cameraGoalPos = null;
        this.cameraGoalTarget = null;
      } else {
        needsMoreFrames = true;
      }
    }

    // Smooth part opening animations (hood, doors, headlight highlight)
    ['hood', 'doorLeft', 'doorRight', 'lightsBoost'].forEach((key) => {
      const diff = Math.abs(this.animState[key] - this.animTargets[key]);
      if (diff > 0.004) {
        this.animState[key] = THREE.MathUtils.damp(this.animState[key], this.animTargets[key], 5.5, dt);
        needsMoreFrames = true;
      } else {
        this.animState[key] = this.animTargets[key];
      }
    });

    if (this.boundParts.hood) {
      const base = this.initialPartRotations.get(this.boundParts.hood);
      if (base) {
        // Negative X rotation lifts front edge (+Z) upward around hinge
        this.boundParts.hood.rotation.x = base.x - this.animState.hood * 0.74;
      }
    }

    if (this.boundParts.doorLeft) {
      const base = this.initialPartRotations.get(this.boundParts.doorLeft);
      if (base) {
        this.boundParts.doorLeft.rotation.y = base.y - this.animState.doorLeft * 0.96;
      }
    }

    if (this.boundParts.doorRight) {
      const base = this.initialPartRotations.get(this.boundParts.doorRight);
      if (base) {
        this.boundParts.doorRight.rotation.y = base.y + this.animState.doorRight * 0.96;
      }
    }

    if (this.boundParts.headlightMaterial) {
      this.boundParts.headlightMaterial.emissiveIntensity = 2.2 + this.animState.lightsBoost * 2.4;
    }

    if (this.gltfMixer) {
      this.gltfMixer.update(dt);
    }

    // OrbitControls damping requires extra frames until settled
    if (this.controls.enableDamping) {
      const prevCam = _projVec.copy(this.camera.position);
      this.controls.update();
      if (prevCam.distanceToSquared(this.camera.position) > 1e-7) {
        needsMoreFrames = true;
      }
    } else {
      this.controls.update();
    }

    return needsMoreFrames;
  }

  afterDraw(callback) {
    const gl = this.renderer.getContext();
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(callback, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(callback, 80);
    }
  }

  requestRender() {
    if (!this.renderer || !this.scene || !this.camera) return;
    if (this.renderBusy) {
      this.renderDirty = true;
      return;
    }

    this.renderBusy = true;
    this.frameId = window.requestAnimationFrame(() => {
      this.renderDirty = false;
      let keepAnimating = false;
      try {
        const delta = this.clock.getDelta();
        keepAnimating = this.stepTransitions(delta);
        this.renderer.render(this.scene, this.camera);
        this.updateHotspotPositions();
      } catch (error) {
        console.error('Chyba pri vykresľovaní 3D snímky:', error);
        this.renderBusy = false;
        return;
      }

      const done = () => {
        this.renderBusy = false;
        if (this.renderDirty || keepAnimating) {
          this.requestRender();
        }
      };

      if (this.isSoftwareGl) {
        this.afterDraw(done);
      } else {
        done();
      }
    });
  }

  dispose() {
    window.cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    window.removeEventListener('resize', this.handleResize);
    this.clearCurrentModel();
    this.envRenderTarget?.dispose();
    this.controls?.dispose();
    this.renderer?.dispose();
  }
}
