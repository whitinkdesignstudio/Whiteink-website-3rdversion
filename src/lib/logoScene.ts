import * as THREE from 'three';
import logo from './logo.json';

/** 3D logo: gold W with its drop. Returns a function that cleans it up. */
export function mountLogo(box: HTMLElement, spot: HTMLElement) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
    small = innerWidth < 900;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  r.toneMapping = THREE.NeutralToneMapping;
  r.toneMappingExposure = 1.55;
  const s = new THREE.Scene(),
    es = new THREE.Scene();
  es.background = new THREE.Color(0xe9e4da);
  for (const [x, y, z, w, h, c, i] of [
    [0, 9, 2, 12, 8, 0xffffff, 5],
    [-9, 2, 5, 4, 10, 0xfff6e2, 3.4],
    [9, 3, 4, 3, 10, 0xffffff, 3],
    [0, -8, 0, 16, 16, 0xb9a47a, 0.8],
    [3, 1, 10, 5, 3, 0xffffff, 2.6],
    [-4, -1, 10, 1.6, 7, 0x7a5a22, 0.5],
    [6, 0, -9, 8, 8, 0x9a8358, 0.7],
    [-12, -2, -3, 5, 8, 0x8a7348, 0.6],
  ]) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    es.add(m);
  }
  s.environment = new THREE.PMREMGenerator(r).fromScene(es, 0.015).texture;
  s.environmentIntensity = 0.78;
  const cam = new THREE.PerspectiveCamera(27, 1, 0.1, 100);
  cam.position.set(0, 0, 8.2);
  cam.lookAt(0, -0.08, 0);
  const k = new THREE.DirectionalLight(0xfff4e0, 2.2);
  k.position.set(4, 7, 5);
  const k2 = new THREE.DirectionalLight(0xffffff, 0.8);
  k2.position.set(-5, 2, 3);
  s.add(k, k2);
  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xcf9f45,
    metalness: 1,
    roughness: 0.17,
    clearcoat: 0.6,
    clearcoatRoughness: 0.12,
  });
  // W from the traced logo outline
  const shape = new THREE.Shape(
    logo.w.map((p) => new THREE.Vector2((p[0] - 1990) / 1000, -(p[1] - 1030) / 1000)).reverse(),
  );
  const wg = new THREE.ExtrudeGeometry(shape, {
    depth: 0.4,
    bevelThickness: 0.07,
    bevelSize: 0.05,
    bevelOffset: -0.045,
    bevelSegments: 8,
    curveSegments: 1,
  });
  wg.translate(0, 0, -0.2);
  smooth(wg);
  function smooth(g: THREE.BufferGeometry) {
    const p = g.attributes.position,
      n = g.attributes.normal,
      M = new Map<string, number[]>(),
      key = (i: number) =>
        `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`;
    for (let i = 0; i < p.count; i++) {
      const q = key(i);
      const same = M.get(q);
      if (same) same.push(i);
      else M.set(q, [i]);
    }
    const N = n.array.slice();
    for (const l of M.values())
      for (const i of l) {
        let x = 0,
          y = 0,
          z = 0;
        for (const j of l) {
          const d = N[i * 3] * N[j * 3] + N[i * 3 + 1] * N[j * 3 + 1] + N[i * 3 + 2] * N[j * 3 + 2];
          if (d > 0.82) {
            x += N[j * 3];
            y += N[j * 3 + 1];
            z += N[j * 3 + 2];
          }
        }
        const L = Math.hypot(x, y, z) || 1;
        n.setXYZ(i, x / L, y / L, z / L);
      }
    for (let i = 0; i < p.count; i += 3) {
      const z = [0, 1, 2].map((j) => p.getZ(i + j));
      if (z.every((v) => Math.abs(v) > 0.2695))
        for (let j = 0; j < 3; j++) n.setXYZ(i + j, 0, 0, Math.sign(z[0]));
    }
  }
  const pts = [];
  for (let i = 90; i >= 0; i--) {
    const a = (Math.PI * i) / 90;
    pts.push(
      new THREE.Vector2(
        Math.max(Math.sin(a) * Math.pow(Math.sin(a / 2), 1.7) * 0.44, 0.0004),
        -(1 - Math.cos(a)) * 0.49,
      ),
    );
  }
  const dg = new THREE.LatheGeometry(pts, 64),
    tip = new THREE.Vector3(0.937, -0.047, 0);
  const poolY = -1.12;
  const G = new THREE.Group();
  s.add(G);
  G.add(new THREE.Mesh(wg, gold));
  const hang = new THREE.Mesh(dg, gold);
  hang.position.copy(tip);
  G.add(hang);

  // Liquid surface group (stationary under the W, in creamy white matching the hero background)
  const liquidGroup = new THREE.Group();
  liquidGroup.position.set(0, 0.24, 0);
  liquidGroup.scale.setScalar(0.84);
  s.add(liquidGroup);

  // 1. Creamy-white liquid splash spire/crown that rises on impact
  const crownPts: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    const r = 0.34 * (1 - Math.pow(u, 0.45)) + 0.004;
    const y = Math.pow(u, 1.8) * 0.62;
    crownPts.push(new THREE.Vector2(r, y));
  }
  const crownGeo = new THREE.LatheGeometry(crownPts, 48);
  const creamMat = new THREE.MeshPhysicalMaterial({
    color: 0xf7efe0,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0,
  });
  const crown = new THREE.Mesh(crownGeo, creamMat);
  crown.position.set(tip.x, poolY, 0);
  liquidGroup.add(crown);

  // 2. Concentric creamy-white / warm-ivory ripple rings on the liquid surface
  const rippleGeo = new THREE.TorusGeometry(1, 0.024, 14, 72);
  const ripples = [0, 1, 2].map(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xeadfcd,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 0.8,
      transparent: true,
      opacity: 0,
    });
    const ring = new THREE.Mesh(rippleGeo, mat);
    ring.rotation.x = Math.PI / 2 + 0.12;
    ring.position.set(tip.x * 0.85, poolY, 0);
    liquidGroup.add(ring);
    return { ring, mat };
  });

  // 3. Six tiny golden splash droplets bursting out on impact
  const dropletGeo = new THREE.SphereGeometry(0.036, 16, 16);
  const dropletConfigs = [
    { vx: -0.32, vy: 0.52, vz: 0.12, scale: 1.0 },
    { vx: 0.28, vy: 0.58, vz: -0.1, scale: 0.85 },
    { vx: -0.14, vy: 0.68, vz: -0.22, scale: 0.72 },
    { vx: 0.16, vy: 0.46, vz: 0.25, scale: 0.9 },
    { vx: -0.42, vy: 0.36, vz: -0.08, scale: 0.65 },
    { vx: 0.38, vy: 0.4, vz: 0.14, scale: 0.6 },
  ];
  const droplets = dropletConfigs.map((cfg) => {
    const mesh = new THREE.Mesh(dropletGeo, gold);
    mesh.visible = false;
    liquidGroup.add(mesh);
    return { mesh, ...cfg };
  });

  function draw(t: number, dropT = 0) {
    k.position.set(4 * Math.cos(2 * Math.PI * t), 5, 6);
    k2.position.set(-5 * Math.cos(2 * Math.PI * t), 2, 4);
    G.scale.setScalar(0.84);
    G.position.set(0, 0.24, 0);

    if (calm) {
      G.rotation.y = 0;
      hang.position.copy(tip);
      hang.scale.set(1, 1, 1);
      creamMat.opacity = 0;
      ripples.forEach(({ mat }) => (mat.opacity = 0));
      droplets.forEach(({ mesh }) => (mesh.visible = false));
    } else {
      // Gentle swivel rotation of the W like the reference video
      G.rotation.y = Math.sin(dropT * Math.PI * 2) * 0.24;

      // Drop cycle (6.5s):
      // 0.00..0.22 grow at tip, 0.22..0.60 hang & shimmer, 0.60..0.69 detach & fall, 0.69..1.00 splash & ripples
      if (dropT < 0.22) {
        const p = dropT / 0.22;
        const ease = p * p * (3 - 2 * p);
        const sc = 0.18 + ease * 0.82;
        hang.scale.set(sc, sc, sc);
        hang.position.copy(tip);
      } else if (dropT < 0.6) {
        const p = (dropT - 0.22) / 0.38;
        const sag = Math.sin(p * Math.PI * 0.5) * 0.04;
        hang.scale.set(1, 1 + sag * 1.4, 1);
        hang.position.set(tip.x, tip.y - sag, tip.z);
      } else if (dropT < 0.69) {
        const p = (dropT - 0.6) / 0.09;
        const fall = p * p * (tip.y - 0.04 - poolY);
        hang.scale.set(0.92, 1.18, 0.92);
        hang.position.set(tip.x, tip.y - 0.04 - fall, tip.z);
      } else {
        hang.scale.set(0, 0, 0);
        hang.position.copy(tip);
      }

      // Impact & splash phase (0.69 -> 1.00, wrapping smoothly into 0.00 -> 0.12 for ripples)
      const impactAge = dropT >= 0.69 ? dropT - 0.69 : dropT + 0.31;

      // Creamy-white splash crown rises and settles
      if (impactAge >= 0 && impactAge < 0.18) {
        const p = impactAge / 0.18;
        const rise = Math.sin(p * Math.PI);
        crown.scale.set(0.75 + p * 0.45, rise * 1.15, 0.75 + p * 0.45);
        creamMat.opacity = Math.sin(p * Math.PI) * 0.92;
      } else {
        creamMat.opacity = 0;
      }

      // Golden splash droplets arc out and fall back into the liquid
      if (impactAge >= 0 && impactAge < 0.24) {
        const p = impactAge / 0.24;
        const gravity = 1.35;
        droplets.forEach((d) => {
          d.mesh.visible = true;
          const y = d.vy * p * 1.4 - 0.5 * gravity * p * p;
          if (y < -0.02) {
            d.mesh.visible = false;
            return;
          }
          d.mesh.position.set(tip.x + d.vx * p, poolY + y, d.vz * p);
          const s = d.scale * (1 - p * 0.45);
          d.mesh.scale.setScalar(s);
        });
      } else {
        droplets.forEach((d) => (d.mesh.visible = false));
      }

      // Concentric creamy-white ripples expand across the surface
      ripples.forEach(({ ring, mat }, idx) => {
        const delay = idx * 0.06;
        const waveT = impactAge - delay;
        if (waveT > 0 && waveT < 0.38) {
          const p = waveT / 0.38;
          const easeOut = 1 - Math.pow(1 - p, 2.2);
          const radius = 0.18 + easeOut * (1.55 - idx * 0.18);
          ring.scale.set(radius, radius, 1 - p * 0.4);
          mat.opacity = Math.sin(p * Math.PI) * (0.78 - idx * 0.16);
        } else {
          mat.opacity = 0;
        }
      });
    }
    r.render(s, cam);
  }
  const size = () => {
    const w = box.clientWidth,
      h = box.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.fov = w / h < 1.1 ? (27 * 1.1) / (w / h) : 27;
    cam.updateProjectionMatrix();
    draw(0.02, 0.28);
  };
  let on = true;
  const seen = new IntersectionObserver((e) => {
    on = e[0].isIntersecting;
  });
  seen.observe(box);
  size();
  spot.replaceChildren(r.domElement);
  box.dataset.ready = '';
  r.domElement.setAttribute('role', 'img');
  r.domElement.setAttribute('aria-label', 'The White Ink W and drop logo in gold, seen from the front');
  const ro = new ResizeObserver(size);
  ro.observe(box);
  if (!calm)
    r.setAnimationLoop((ms) => {
      if (on && box.clientWidth) draw((ms / 6500) % 1, (ms / 6500) % 1);
    });

  return () => {
    r.setAnimationLoop(null);
    seen.disconnect();
    ro.disconnect();
    r.dispose();
    r.domElement.remove();
  };
}
