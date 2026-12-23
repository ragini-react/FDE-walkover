import {
  AdditiveBlending, CanvasTexture, CapsuleGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight,
  Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NeutralToneMapping, PerspectiveCamera,
  PMREMGenerator, PlaneGeometry, PointLight, Quaternion, Scene, SphereGeometry, SRGBColorSpace, TorusGeometry, Vector3,
  WebGLRenderer, type BufferGeometry, type Material, type Object3D,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * GUDDA AI, the robot. Built entirely in code, so there is no model file to download.
 * The caller sets a `Pose` (where the hands go, what it feels, what it holds); the robot
 * eases towards it on every `update`, and adds breathing, blinking and balance by itself.
 * Directions are the viewer's: "right" is the right-hand side of the screen.
 */
export type Prop = "lens" | "pen" | "plug" | null;
export type Mood = "calm" | "happy" | "focus" | "listen" | "think" | "proud";
type V3 = [number, number, number];

export type Pose = {
  left: V3; right: V3;
  /** Body and head turn, in radians. Positive turns towards the right of the screen. */
  turn: number; look: [number, number];
  mood: Mood; prop: Prop;
  /** 0-1: legs folded forward, as if sitting on an edge. */
  sit: number;
  /** 0-1: both hands tap a keyboard. */
  type: number;
  /** 0-1: the right hand waves. */
  wave: number;
  /** 0-1: both hands rise and fall in turn, like a conductor's. */
  conduct: number;
  /** 0-1: small jumps, arms in the air. */
  cheer: number;
  nod: number;
};

export const REST: Pose = {
  left: [-0.98, -0.98, 0.22], right: [0.98, -0.98, 0.22], turn: 0, look: [0, 0], mood: "calm", prop: null,
  sit: 0, type: 0, wave: 0, conduct: 0, cheer: 0, nod: 0,
};

/** Face numbers per mood: eye opening, how much the eye becomes a happy arc, smile, open mouth, brow tilt. */
const FACES: Record<Mood, { open: number; arc: number; smile: number; mouth: number; tilt: number; blush: number }> = {
  calm: { open: 1, arc: 0, smile: 0.6, mouth: 0, tilt: 0, blush: 0.35 },
  happy: { open: 1, arc: 1, smile: 1, mouth: 0.75, tilt: 0, blush: 1 },
  focus: { open: 0.74, arc: 0, smile: 0.25, mouth: 0, tilt: 0.35, blush: 0.15 },
  listen: { open: 1.16, arc: 0, smile: 0.7, mouth: 0.15, tilt: 0, blush: 0.5 },
  think: { open: 0.86, arc: 0, smile: 0.05, mouth: 0, tilt: -0.3, blush: 0.15 },
  proud: { open: 1, arc: 1, smile: 0.85, mouth: 0, tilt: 0, blush: 0.8 },
};

const CYAN = "#5fe6ff", BLUE = "#4b7bff", VIOLET = "#8f63ff";
/** The canvas shows this many world units from top to bottom. The robot itself is about 3.9 tall. */
const VIEW = 5.3;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (from: number, to: number, rate: number, dt: number) => to + (from - to) * Math.exp(-rate * dt);

/** A sphere squared off towards a rounded box. `taper` narrows the bottom. */
function soft(rx: number, ry: number, rz: number, n: number, taper = 0, detail = 56): BufferGeometry {
  const g = new SphereGeometry(1, detail, Math.round(detail * 0.7));
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = Math.pow(Math.abs(x) ** n + Math.abs(y) ** n + Math.abs(z) ** n, -1 / n);
    const w = 1 - taper * Math.max(0, -y * k);
    p.setXYZ(i, x * k * rx * w, y * k * ry, z * k * rz * w);
    uv.setXY(i, x * k * 0.5 + 0.5, y * k * 0.5 + 0.5);
  }
  g.computeVertexNormals();
  return g;
}

/** Soft round light, for the jet and the hand glow. */
function halo(color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d")!, g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#fff"); g.addColorStop(0.25, color); g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return new MeshBasicMaterial({ map: t, transparent: true, blending: AdditiveBlending, depthWrite: false });
}

const UP = new Vector3(0, 1, 0);
const q = new Quaternion(), dir = new Vector3(), mid = new Vector3(), side = new Vector3();

/** Lay a unit-length limb between two points. */
function span(m: Object3D, a: Vector3, b: Vector3) {
  dir.subVectors(b, a);
  m.position.addVectors(a, b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, dir.normalize());
}

export function createRobot(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  const scene = new Scene();
  const pm = new PMREMGenerator(renderer), room = new RoomEnvironment();
  const env = pm.fromScene(room, 0.05);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.42;
  room.dispose(); pm.dispose();

  const camera = new PerspectiveCamera(24, 1, 0.1, 60);
  camera.position.set(0, 0.1, VIEW / 2 / Math.tan((12 * Math.PI) / 180));

  const key = new DirectionalLight("#ffffff", 1.75); key.position.set(-2.2, 4, 5);
  const cyan = new DirectionalLight("#38d6ff", 3.4); cyan.position.set(5, 1.2, -2.4);
  const violet = new DirectionalLight("#8a4dff", 4.6); violet.position.set(-5, 0.6, -2.2);
  scene.add(key, cyan, violet, new HemisphereLight("#c9d6ff", "#4a35b8", 0.55));
  const jetLight = new PointLight("#47c8ff", 5, 3.2); jetLight.position.set(0, -2.3, 0.6);

  // Materials ---------------------------------------------------------------
  const shell = new MeshPhysicalMaterial({ color: "#eef0fb", roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 });
  const accent = new MeshPhysicalMaterial({ color: "#5a55f0", roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.1 });
  const dark = new MeshStandardMaterial({ color: "#1b1d35", roughness: 0.42, metalness: 0.35 });
  const lit = new MeshBasicMaterial({ color: new Color(CYAN) });
  const litSoft = new MeshBasicMaterial({ color: new Color(BLUE) });

  const mesh = (g: BufferGeometry, m: Material, at: V3 = [0, 0, 0], parent?: Object3D) => {
    const o = new Mesh(g, m); o.position.set(...at); parent?.add(o); return o;
  };

  // Body: root > lean > (torso, head, legs, arms) -----------------------------
  const root = new Group(), torso = new Group(), head = new Group();
  scene.add(root); root.add(torso, jetLight);

  mesh(soft(0.62, 0.66, 0.52, 2.6, 0.3), shell, [0, -0.72, 0], torso);
  mesh(soft(0.635, 0.1, 0.535, 3, 0), accent, [0, -0.86, 0], torso).scale.set(0.99, 1, 0.99);
  mesh(new CylinderGeometry(0.2, 0.26, 0.2, 32), dark, [0, -0.07, 0], torso);

  // Chest badge: a glowing G.
  const badge = document.createElement("canvas"); badge.width = badge.height = 256;
  const bx = badge.getContext("2d")!;
  bx.fillStyle = "#0b0d22"; bx.beginPath(); bx.arc(128, 128, 126, 0, 7); bx.fill();
  bx.strokeStyle = CYAN; bx.lineWidth = 20; bx.lineCap = bx.lineJoin = "round"; bx.shadowColor = CYAN; bx.shadowBlur = 26;
  bx.beginPath(); bx.arc(128, 128, 54, -0.75, -Math.PI * 2 + 0.02, true); bx.lineTo(136, 128); bx.stroke();
  const badgeTex = new CanvasTexture(badge); badgeTex.colorSpace = SRGBColorSpace; badgeTex.anisotropy = 4;
  const badgeMat = new MeshBasicMaterial({ map: badgeTex, transparent: true });
  mesh(new CircleGeometry(0.17, 40), badgeMat, [0, -0.52, 0.55], torso);
  mesh(new TorusGeometry(0.18, 0.018, 12, 48), litSoft, [0, -0.52, 0.535], torso);

  // Head ----------------------------------------------------------------------
  torso.add(head); head.position.y = 0.02;
  mesh(soft(1.02, 0.8, 0.8, 3.1), shell, [0, 0.8, 0], head);
  const face = document.createElement("canvas"); face.width = 512; face.height = 352;
  const fx = face.getContext("2d")!;
  const faceTex = new CanvasTexture(face); faceTex.colorSpace = SRGBColorSpace; faceTex.anisotropy = 8;
  const visor = new MeshPhysicalMaterial({ color: "#05060f", roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05, emissive: "#ffffff", emissiveMap: faceTex, emissiveIntensity: 1.15, envMapIntensity: 0.8 });
  mesh(soft(0.84, 0.59, 0.3, 3.4), visor, [0, 0.77, 0.61], head);
  const ears: Mesh[] = [];
  for (const s of [-1, 1]) {
    const ear = mesh(new CylinderGeometry(0.27, 0.3, 0.17, 44), accent, [s * 1.06, 0.8, 0], head); ear.rotation.z = -s * Math.PI / 2;
    const ring = mesh(new TorusGeometry(0.17, 0.026, 14, 48), lit, [s * 1.15, 0.8, 0], head); ring.rotation.y = Math.PI / 2;
    mesh(new CylinderGeometry(0.12, 0.12, 0.03, 32), dark, [s * 1.15, 0.8, 0], head).rotation.z = Math.PI / 2;
    ears.push(ring);
  }
  const antenna = new Group(); antenna.position.set(0, 1.56, 0); head.add(antenna);
  mesh(new CylinderGeometry(0.11, 0.15, 0.08, 32), accent, [0, 0.02, 0], antenna);
  mesh(new CapsuleGeometry(0.03, 0.24, 6, 14), dark, [0, 0.17, 0], antenna);
  const bulb = mesh(new SphereGeometry(0.105, 32, 24), lit, [0, 0.39, 0], antenna);
  const bulbGlow = mesh(new PlaneGeometry(0.75, 0.75), halo(CYAN), [0, 0.39, 0], antenna);

  // Legs: short boots that dangle ----------------------------------------------
  const legs = [-1, 1].map((s) => {
    const g = new Group(); g.position.set(s * 0.25, -1.26, 0); torso.add(g);
    mesh(new CapsuleGeometry(0.085, 0.12, 6, 18), dark, [0, -0.1, 0], g);
    mesh(soft(0.2, 0.155, 0.27, 2.7, 0, 32), accent, [0, -0.3, 0.05], g);
    mesh(soft(0.206, 0.022, 0.276, 3, 0, 24), lit, [0, -0.39, 0.05], g);
    const jet = mesh(new PlaneGeometry(0.5, 0.95), halo(BLUE), [0, -0.72, 0.03], g);
    return { g, jet, s };
  });

  // Arms: two-bone reach to a target -------------------------------------------
  const UPPER = 0.5, FORE = 0.46;
  const arms = [-1, 1].map((s) => {
    const upper = mesh(new CapsuleGeometry(0.105, UPPER - 0.12, 8, 20), shell, [0, 0, 0], torso);
    const elbow = mesh(new SphereGeometry(0.115, 24, 18), dark, [0, 0, 0], torso);
    const fore = mesh(new CapsuleGeometry(0.125, FORE - 0.16, 8, 20), shell, [0, 0, 0], torso);
    mesh(new SphereGeometry(0.15, 28, 20), accent, [s * 0.64, -0.4, 0], torso);
    const hand = new Group(); torso.add(hand);
    mesh(new TorusGeometry(0.108, 0.022, 12, 36), lit, [0, 0.02, 0], hand).rotation.x = Math.PI / 2;
    mesh(soft(0.155, 0.17, 0.13, 2.3, 0, 30), accent, [0, 0.15, 0], hand);
    const thumb = mesh(new CapsuleGeometry(0.048, 0.08, 6, 14), accent, [-s * 0.14, 0.17, 0.05], hand); thumb.rotation.z = s * 0.7;
    return { s, upper, elbow, fore, hand, shoulder: new Vector3(s * 0.66, -0.4, 0), at: new Vector3(...(s < 0 ? REST.left : REST.right)) };
  });

  // Things it holds, in the right hand ------------------------------------------
  const grip = arms[1].hand, glass = new MeshPhysicalMaterial({ color: CYAN, transparent: true, opacity: 0.2, roughness: 0.05, clearcoat: 1, side: 2 });
  const lens = new Group(), pen = new Group(), plug = new Group();
  mesh(new CapsuleGeometry(0.045, 0.34, 6, 16), dark, [0, 0.22, 0.06], lens);
  mesh(new TorusGeometry(0.3, 0.042, 16, 56), accent, [0, 0.74, 0.06], lens);
  mesh(new TorusGeometry(0.262, 0.014, 10, 56), lit, [0, 0.74, 0.08], lens);
  mesh(new CircleGeometry(0.27, 40), glass, [0, 0.74, 0.06], lens);
  mesh(new CapsuleGeometry(0.045, 0.42, 6, 18), shell, [0, 0.36, 0.1], pen);
  mesh(new ConeGeometry(0.047, 0.13, 20), dark, [0, 0.67, 0.1], pen);
  mesh(new SphereGeometry(0.032, 16, 12), lit, [0, 0.74, 0.1], pen);
  const penGlow = mesh(new PlaneGeometry(0.6, 0.6), halo(CYAN), [0, 0.74, 0.12], pen);
  mesh(soft(0.14, 0.16, 0.1, 3.4, 0, 28), shell, [0, 0.42, 0.04], plug);
  for (const s of [-1, 1]) mesh(new CapsuleGeometry(0.022, 0.13, 5, 12), lit, [s * 0.06, 0.63, 0.04], plug);
  mesh(new TorusGeometry(0.3, 0.028, 10, 40, Math.PI * 1.1), litSoft, [-0.28, 0.24, -0.02], plug).rotation.z = -0.5;
  const props = { lens, pen, plug }, held = { lens: 0, pen: 0, plug: 0 };
  grip.add(lens, pen, plug);

  // State -----------------------------------------------------------------------
  let pose = REST, t = 0, blinkAt = 2, cheerAt = 0;
  const now = { turn: 0, lx: 0, ly: 0, sit: 0, type: 0, wave: 0, conduct: 0, cheer: 0, nod: 0, swayX: 0, swayY: 0, antX: 0, antV: 0, hop: 0 };
  const mug = { ...FACES.calm };
  const pointer = { x: 0, y: 0 };
  let blink = 0, spin = 0, spinTo = 0, drawn = "";

  function drawFace(gx: number, gy: number) {
    const open = mug.open * (1 - blink), key = [gx, gy, open, mug.arc, mug.smile, mug.mouth, mug.tilt].map((v) => v.toFixed(2)).join();
    if (key === drawn) return;
    drawn = key;
    const W = face.width, H = face.height;
    fx.fillStyle = "#000"; fx.fillRect(0, 0, W, H);
    // Faint scan lines, so the visor reads as a screen.
    fx.fillStyle = "rgba(90,130,255,0.05)"; for (let y = 0; y < H; y += 7) fx.fillRect(0, y, W, 2);
    const cx = W / 2 + gx * 34, cy = H * 0.47 - gy * 26;
    for (const s of [-1, 1]) {
      fx.save();
      fx.translate(cx + s * 88, cy); fx.rotate(s * mug.tilt * 0.35);
      const g = fx.createLinearGradient(0, -56, 0, 56); g.addColorStop(0, "#b8f6ff"); g.addColorStop(0.5, CYAN); g.addColorStop(1, "#4d8dff");
      fx.fillStyle = fx.strokeStyle = g; fx.shadowColor = "#28b9ff"; fx.shadowBlur = 30;
      if (mug.arc < 0.98) {
        const a = 1 - mug.arc, h = Math.max(7, 66 * open * (0.35 + 0.65 * a)), w = 38;
        fx.globalAlpha = Math.min(1, a * 1.6);
        fx.beginPath(); fx.roundRect(-w, -h, w * 2, h * 2, Math.min(w, h)); fx.fill();
        if (open > 0.4) { fx.shadowBlur = 0; fx.fillStyle = "rgba(255,255,255,0.92)"; fx.beginPath(); fx.arc(-10 + gx * 5, -h * 0.45, 9.5, 0, 7); fx.fill(); }
      }
      if (mug.arc > 0.02) {
        fx.globalAlpha = Math.min(1, mug.arc * 1.6); fx.lineWidth = 23; fx.lineCap = "round"; fx.strokeStyle = g; fx.shadowBlur = 30;
        fx.beginPath(); fx.arc(0, 24, 46, Math.PI * 1.12, Math.PI * 1.88); fx.stroke();
      }
      fx.restore();
      fx.save(); fx.globalAlpha = 0.6 * mug.blush; fx.fillStyle = "#c06bff"; fx.shadowColor = "#c06bff"; fx.shadowBlur = 22;
      fx.beginPath(); fx.ellipse(cx + s * 150, cy + 66, 21, 11, 0, 0, 7); fx.fill(); fx.restore();
    }
    const my = cy + 70, mw = 24 + mug.smile * 14;
    fx.strokeStyle = fx.fillStyle = CYAN; fx.lineWidth = 10; fx.lineCap = "round"; fx.shadowColor = "#28b9ff"; fx.shadowBlur = 20;
    fx.beginPath(); fx.moveTo(cx - mw, my); fx.quadraticCurveTo(cx, my + mug.smile * 34, cx + mw, my);
    if (mug.mouth > 0.05) { fx.quadraticCurveTo(cx, my + mug.smile * 34 + mug.mouth * 58, cx - mw, my); fx.fill(); }
    fx.stroke(); fx.shadowBlur = 0;
    faceTex.needsUpdate = true;
  }

  function reach(a: (typeof arms)[number], to: Vector3) {
    dir.subVectors(to, a.shoulder);
    const d = clamp(dir.length(), 0.18, UPPER + FORE - 0.005);
    dir.normalize();
    const along = (UPPER * UPPER - FORE * FORE + d * d) / (2 * d), off = Math.sqrt(Math.max(0, UPPER * UPPER - along * along));
    // Elbows bend outwards and down.
    side.set(a.s * 0.75, -0.7, -0.35).addScaledVector(dir, -(side.dot(dir))).normalize();
    const end = mid.copy(a.shoulder).addScaledVector(dir, d).clone();
    const elbow = a.shoulder.clone().addScaledVector(dir, along).addScaledVector(side, off);
    span(a.upper, a.shoulder, elbow); a.elbow.position.copy(elbow); span(a.fore, elbow, end);
    a.hand.position.copy(end); a.hand.quaternion.copy(a.fore.quaternion);
  }

  const goal = new Vector3();
  /** Move time on by dt seconds. `vx` and `vy` (canvas widths per second) make it lean into its flight. */
  function update(dt: number, vx = 0, vy = 0) {
    t += dt;
    const k = (from: number, to: number, r = 6) => ease(from, to, r, dt);
    now.turn = k(now.turn, pose.turn, 4.5); now.sit = k(now.sit, pose.sit, 5); now.type = k(now.type, pose.type); now.wave = k(now.wave, pose.wave);
    now.conduct = k(now.conduct, pose.conduct, 4); now.cheer = k(now.cheer, pose.cheer, 5); now.nod = k(now.nod, pose.nod);
    now.lx = k(now.lx, clamp(pose.look[0] + pointer.x * 0.35, -1, 1), 5); now.ly = k(now.ly, clamp(pose.look[1] + pointer.y * 0.3, -1, 1), 5);
    now.swayX = k(now.swayX, clamp(vx, -1.6, 1.6), 7); now.swayY = k(now.swayY, clamp(vy, -1.6, 1.6), 7);
    const f = FACES[pose.mood];
    for (const n of Object.keys(mug) as (keyof typeof mug)[]) mug[n] = k(mug[n], f[n], 9);

    // Blink every few seconds, sometimes twice.
    if (t > blinkAt) { blink = 1 - Math.abs((t - blinkAt) / 0.075 - 1); if (t > blinkAt + 0.15) { blink = 0; blinkAt = t + (Math.sin(t * 91) > 0.55 ? 0.12 : 2.2 + 2.4 * Math.abs(Math.sin(t * 37))); } }

    // Cheering: squash, jump, float down.
    cheerAt = now.cheer > 0.05 ? cheerAt + dt : 0;
    const j = (cheerAt % 1.15) / 1.15, hop = now.cheer * Math.max(0, Math.sin(clamp((j - 0.12) / 0.7, 0, 1) * Math.PI));
    const squash = now.cheer * (j < 0.12 ? Math.sin((j / 0.12) * Math.PI) * 0.07 : j > 0.82 ? Math.sin(((j - 0.82) / 0.18) * Math.PI) * 0.08 : 0);
    spin = k(spin, spinTo, 5);

    const breathe = Math.sin(t * 1.9);
    root.position.y = breathe * 0.055 * (1 - now.sit * 0.8) + hop * 0.34 - squash;
    root.rotation.y = now.turn + spin + Math.sin(t * 0.7) * 0.04;
    root.rotation.z = -now.swayX * 0.32 + Math.sin(t * 1.1) * 0.018 + now.cheer * Math.sin(t * 5.4) * 0.07;
    root.rotation.x = -now.swayY * 0.16;
    root.scale.set(1 + squash * 0.6, 1 - squash, 1 + squash * 0.6);
    head.rotation.set(-now.ly * 0.3 + now.nod * Math.max(0, Math.sin(t * 5)) * 0.17 + breathe * 0.012, now.lx * 0.45, -now.lx * 0.07 + (pose.mood === "think" || pose.mood === "listen" ? 0.1 : 0) * Math.min(1, mug.smile + 0.6));

    // The antenna trails behind on a spring.
    const pull = -now.swayX * 0.7 + Math.sin(t * 1.9 + 1) * 0.05 - hop * 0.15;
    now.antV += ((pull - now.antX) * 120 - now.antV * 9) * Math.min(dt, 0.03); now.antX += now.antV * Math.min(dt, 0.03);
    antenna.rotation.z = now.antX; antenna.rotation.x = now.swayY * 0.3;
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
    bulb.scale.setScalar(1 + pulse * 0.08); bulbGlow.scale.setScalar(0.85 + pulse * 0.35);

    for (const l of legs) {
      const swing = Math.sin(t * 1.9 + l.s * 0.8) * 0.09 * (1 + now.sit * 1.6);
      l.g.rotation.x = swing + now.swayY * 0.25 - now.sit * 1.15 + hop * 0.35; l.g.rotation.z = now.swayX * 0.25 + l.s * (0.05 + hop * 0.22);
      const flick = 0.86 + 0.14 * Math.sin(t * 31 + l.s) * Math.sin(t * 17), power = (1 - now.sit) * (0.7 + 0.3 * Math.abs(now.swayX) + hop * 0.4 + Math.max(0, now.swayY) * 0.5);
      l.jet.scale.set(0.75 + 0.2 * flick, Math.max(0.01, power * flick), 1); l.jet.position.y = -0.48 - 0.3 * power;
      l.jet.rotation.y = -root.rotation.y;
    }
    jetLight.intensity = 5 * (1 - now.sit);

    for (const a of arms) {
      const to = a.s < 0 ? pose.left : pose.right;
      goal.set(...to);
      if (now.wave > 0.01 && a.s > 0) { goal.lerp(mid.set(1.2 + Math.sin(t * 7.5) * 0.17, 0.32, 0.3), now.wave); }
      goal.y += now.type * Math.max(0, Math.sin(t * 13 + a.s * 1.6)) * 0.13;
      goal.x += now.type * Math.sin(t * 4.3 + a.s) * 0.05;
      if (now.conduct > 0.01) goal.lerp(mid.set(a.s * (1.06 + 0.1 * Math.cos(t * 2.2)), -0.28 + 0.3 * Math.sin(t * 2.2 + a.s * 1.2), 0.5), now.conduct);
      if (now.cheer > 0.01) goal.lerp(mid.set(a.s * (1.12 + 0.1 * Math.sin(t * 9 + a.s)), 0.34 + hop * 0.14, 0.12), now.cheer);
      goal.y += Math.sin(t * 1.9 - 0.7 + a.s * 0.3) * 0.025; goal.x -= now.swayX * 0.2; goal.y -= now.swayY * 0.15;
      a.at.set(k(a.at.x, goal.x, 9), k(a.at.y, goal.y, 9), k(a.at.z, goal.z, 9));
      reach(a, a.at);
    }
    for (const n of ["lens", "pen", "plug"] as const) {
      held[n] = k(held[n], pose.prop === n ? 1 : 0, 9);
      props[n].visible = held[n] > 0.02; props[n].scale.setScalar(Math.max(0.001, held[n]));
    }
    penGlow.scale.setScalar(0.8 + 0.3 * pulse);
    badgeMat.opacity = 0.85 + 0.15 * pulse;
    ears.forEach((r) => r.scale.setScalar(1 + (pose.mood === "listen" ? 0.22 * pulse : 0)));
    drawFace(now.lx, now.ly);
  }

  const tip = new Vector3();
  return {
    /** Canvas heights per robot height: use it to size the canvas from the size you want the robot to be. */
    fill: 3.95 / VIEW,
    set(next: Pose) { pose = next; },
    point(x: number, y: number) { pointer.x = x; pointer.y = y; },
    spin() { spinTo += Math.PI * 2; },
    update,
    render() { renderer.render(scene, camera); },
    /** Compile and draw everything once, props included, so nothing stutters when it first appears. */
    async ready() {
      const all = Object.values(props);
      all.forEach((p) => { p.visible = true; });
      await renderer.compileAsync(scene, camera);
      update(0.001);
      all.forEach((p) => { p.visible = true; });
      renderer.render(scene, camera);
    },
    resize(css: number, dpr: number) { renderer.setPixelRatio(dpr); renderer.setSize(css, css, false); },
    /** Where the right hand is on the canvas, 0-1 from the top left. */
    hand(): [number, number] {
      grip.updateWorldMatrix(true, false);
      tip.set(0, pose.prop ? 0.7 : 0.2, 0.1).applyMatrix4(grip.matrixWorld).project(camera);
      return [tip.x / 2 + 0.5, 0.5 - tip.y / 2];
    },
    dispose() {
      scene.traverse((o) => { const m = o as Mesh; if (m.isMesh) { m.geometry.dispose(); const mat = m.material as MeshBasicMaterial; mat.map?.dispose(); mat.dispose(); } });
      faceTex.dispose(); env.dispose(); renderer.dispose();
    },
  };
}
export type Robot = ReturnType<typeof createRobot>;
