import {
  CapsuleGeometry,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  CylinderGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RingGeometry,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ball, createBaker, createStage, ease, limb, loadMark, paintedTexture, softShadow, v } from '../../scene3d/stage3d';

// The 3D assistant. Built from simple shapes, so there is no model or image to download.
// This file is loaded on demand: three.js must stay out of the first page load.

function arc(width, height, radius, material) {
  const curve = new CatmullRomCurve3([
    v(-width, 0, -0.03),
    v(-width * 0.6, height * 0.72, 0),
    v(0, height, 0.01),
    v(width * 0.6, height * 0.72, 0),
    v(width, 0, -0.03),
  ]);
  const group = new Group();
  group.add(new Mesh(new TubeGeometry(curve, 28, radius, 10), material));
  group.add(ball(radius, material, -width, 0, -0.03), ball(radius, material, width, 0, -0.03));
  return group;
}

// Seen from the palm side: pointing finger up, three fingers folded, thumb across them.
function buildPointingHand({ white, soft }) {
  const hand = new Group();
  const palm = new Mesh(new RoundedBoxGeometry(0.46, 0.44, 0.26, 5, 0.12), white);
  hand.add(palm);
  hand.add(limb(v(0.14, 0.16, 0), v(0.15, 0.42, 0.01), 0.078, white));
  hand.add(limb(v(0.15, 0.42, 0.01), v(0.14, 0.64, 0.03), 0.07, white));
  [0, -0.13, -0.25].forEach((x, i) => {
    const drop = i * 0.025;
    hand.add(limb(v(x, 0.2 - drop, 0.02), v(x, 0.17 - drop, 0.17), 0.068, white));
    hand.add(limb(v(x, 0.17 - drop, 0.17), v(x, 0.01 - drop, 0.18), 0.062, soft));
  });
  hand.add(limb(v(0.21, -0.1, 0.08), v(0.2, 0.02, 0.2), 0.075, white));
  hand.add(limb(v(0.2, 0.02, 0.2), v(0.03, 0.04, 0.27), 0.066, white));
  return hand;
}

// Rests on the keyboard, fingers towards the laptop.
function buildTypingHand({ white, soft }) {
  const hand = new Group();
  hand.add(new Mesh(new RoundedBoxGeometry(0.36, 0.2, 0.4, 5, 0.09), white));
  [-0.15, -0.05, 0.05, 0.15].forEach((z, i) => {
    const reach = i === 1 || i === 2 ? 0.04 : 0;
    hand.add(limb(v(-0.14, 0.02, z), v(-0.29 - reach, 0, z), 0.052, white));
    hand.add(limb(v(-0.29 - reach, 0, z), v(-0.36 - reach, -0.11, z), 0.047, soft));
  });
  hand.add(limb(v(-0.02, -0.02, 0.2), v(-0.17, -0.06, 0.28), 0.056, white));
  return hand;
}

function discTexture() {
  const { texture, paint } = paintedTexture(256, 256, (ctx) => {
    const fill = ctx.createLinearGradient(40, 0, 216, 256);
    fill.addColorStop(0, '#7dd3fc');
    fill.addColorStop(0.5, '#60a5fa');
    fill.addColorStop(1, '#a78bfa');
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, 256, 256);
    const light = ctx.createRadialGradient(90, 80, 5, 90, 80, 130);
    light.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
    light.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 256, 256);
  });
  paint();
  return texture;
}

// Glowing disc behind the robot, two orbits around it and a small growing chart.
function buildBackdrop({ ring, blue, violet, amber }) {
  const backdrop = new Group();
  const disc = new Mesh(new CircleGeometry(2.6, 72), new MeshBasicMaterial({ map: discTexture(), toneMapped: false }));
  disc.position.set(0, 0.6, -2.6);
  const halo = new Mesh(new RingGeometry(2.78, 2.82, 72), ring);
  halo.position.copy(disc.position);
  backdrop.add(disc, halo);

  // Flat ovals between the disc and the robot, so nothing can cut through the laptop or hands
  const orbits = [
    { width: 2.45, height: 1, turn: 0.32, speed: 0.7, balls: [[0.14, amber, 0], [0.09, blue, 2.6]] },
    { width: 2.45, height: 1.1, turn: -0.38, speed: -0.5, balls: [[0.12, violet, 1.2], [0.08, amber, 4.2]] },
  ].map(({ width, height, turn, speed, balls }, i) => {
    const orbit = new Group();
    orbit.position.set(0, 0.6, -1.5 - i * 0.3);
    orbit.rotation.z = turn;
    const path = new Mesh(new TorusGeometry(1, 0.007, 8, 96), ring);
    path.scale.set(width, height, 1);
    orbit.add(path);
    const riders = balls.map(([size, material, angle]) => {
      const rider = ball(size, material);
      orbit.add(rider);
      return { rider, angle };
    });
    orbit.userData.place = (time) => {
      riders.forEach(({ rider, angle }) => {
        const at = angle + time * speed;
        rider.position.set(Math.cos(at) * width, Math.sin(at) * height, 0);
      });
    };
    backdrop.add(orbit);
    return orbit;
  });

  const bars = [[0.55, blue], [0.85, violet], [1.2, blue]].map(([height, material], i) => {
    const bar = new Mesh(new RoundedBoxGeometry(0.2, 1, 0.2, 3, 0.05).translate(0, 0.5, 0), material);
    bar.position.set(1.62 + i * 0.27, -1.7, -0.5);
    bar.scale.y = height;
    bar.userData.height = height;
    backdrop.add(bar);
    return bar;
  });
  return { backdrop, orbits, bars };
}

function buildRobot(materials) {
  const { white, dark, blue, screen, glow, metal } = materials;
  const robot = new Group();

  // Body
  const body = new Group();
  const torso = new Mesh(new RoundedBoxGeometry(1.5, 1.4, 1.1, 6, 0.5), white);
  torso.position.y = -0.88;
  body.add(torso, ball(0.17, blue, 0.28, -0.72, 0.5));
  const neck = new Mesh(new CylinderGeometry(0.3, 0.36, 0.34, 32), dark);
  neck.position.y = -0.08;
  body.add(neck);

  // Arm on the laptop
  body.add(ball(0.27, dark, 0.8, -0.58, 0.05));
  body.add(limb(v(0.86, -0.66, 0.1), v(1.12, -1.14, 0.45), 0.19, white));
  body.add(ball(0.19, dark, 1.14, -1.2, 0.5));
  const typing = new Group();
  typing.position.set(1.14, -1.2, 0.5);
  typing.add(limb(v(-0.08, -0.04, 0.08), v(-0.5, -0.2, 0.62), 0.17, white));
  const resting = buildTypingHand(materials);
  resting.position.set(-0.64, -0.25, 0.78);
  resting.rotation.set(0, 0.35, 0.05);
  typing.add(resting);
  body.add(typing);

  // Arm that points up
  body.add(ball(0.27, dark, -0.8, -0.58, 0.05));
  body.add(limb(v(-0.86, -0.64, 0.1), v(-1.36, -0.96, 0.36), 0.19, white));
  body.add(ball(0.19, dark, -1.42, -1, 0.4));
  const pointing = new Group();
  pointing.position.set(-1.42, -1, 0.4);
  pointing.add(limb(v(-0.02, 0.1, 0.02), v(-0.14, 0.62, 0.12), 0.18, white));
  pointing.add(ball(0.17, dark, -0.17, 0.78, 0.14));
  const hand = buildPointingHand(materials);
  hand.position.set(-0.19, 1.06, 0.18);
  hand.rotation.set(0, 0.12, 0.06);
  pointing.add(hand);
  body.add(pointing);
  robot.add(body);

  // Head, turning around the neck
  const head = new Group();
  const skull = new Mesh(new RoundedBoxGeometry(2.5, 1.95, 1.9, 8, 0.88), white);
  const visor = new Mesh(new RoundedBoxGeometry(2.08, 1.46, 1.5, 8, 0.68), screen);
  visor.position.z = 0.32;
  head.add(skull, visor);

  [-1, 1].forEach((side) => {
    const ear = new Mesh(new CylinderGeometry(0.42, 0.46, 0.26, 40), blue);
    ear.rotation.z = Math.PI / 2;
    ear.position.x = side * 1.27;
    const ring = new Mesh(new TorusGeometry(0.31, 0.07, 16, 40), white);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = side * 1.4;
    head.add(ear, ring);
  });

  const mast = new Mesh(new CylinderGeometry(0.035, 0.05, 0.5, 16), metal);
  mast.position.y = 1.18;
  const beacon = ball(0.15, materials.beacon, 0, 1.5, 0);
  head.add(mast, beacon);

  // Face: smiling eyes when there is an answer, open eyes while listening and thinking
  const face = new Group();
  face.position.set(0, 0.08, 1.07);
  const smiling = new Group();
  const open = new Group();
  [-0.44, 0.44].forEach((x) => {
    const smile = arc(0.21, 0.2, 0.045, glow);
    smile.position.set(x, -0.02, -0.02);
    smiling.add(smile);
    const eye = new Mesh(new CapsuleGeometry(0.1, 0.16, 8, 20), glow);
    eye.position.set(x, 0.06, 0.03);
    eye.scale.z = 0.5;
    open.add(eye);
  });
  const mouth = arc(0.17, -0.12, 0.035, glow);
  mouth.position.set(0, -0.28, 0);
  face.add(smiling, open, mouth);
  head.add(face);

  const headPivot = new Group();
  headPivot.position.y = 0.02;
  head.position.y = 1;
  headPivot.add(head);
  robot.add(headPivot);

  return { robot, body, headPivot, face, smiling, open, mouth, beacon, pointing, typing };
}

function buildLaptop({ lid, metal }) {
  const laptop = new Group();
  const base = new Mesh(new RoundedBoxGeometry(2.1, 0.07, 1.25, 4, 0.03), metal);
  base.position.z = -0.6;
  const cover = new Group();
  const shell = new Mesh(new RoundedBoxGeometry(2.1, 1.3, 0.06, 4, 0.03), lid);
  shell.position.y = 0.65;
  const logoMaterial = new MeshBasicMaterial({ transparent: true, opacity: 0, toneMapped: false });
  const logo = new Mesh(new PlaneGeometry(0.56, 0.575), logoMaterial);
  logo.position.set(0, 0.67, 0.035);
  cover.add(shell, logo);
  cover.rotation.x = 0.16;
  laptop.add(base, cover);
  return { laptop, logoMaterial };
}

function buildPlant({ leaf, white, soil }) {
  const plant = new Group();
  const pot = new Mesh(new CylinderGeometry(0.34, 0.25, 0.52, 36), white);
  pot.position.y = 0.26;
  const earth = new Mesh(new CylinderGeometry(0.3, 0.3, 0.02, 36), soil);
  earth.position.y = 0.52;
  plant.add(pot, earth);
  const leaves = [];
  for (let i = 0; i < 7; i += 1) {
    const stem = new Group();
    const blade = new Mesh(new SphereGeometry(0.5, 16, 12), leaf);
    const size = 0.8 + (i % 3) * 0.16;
    blade.scale.set(0.24, size, 0.07);
    blade.position.y = size * 0.46;
    stem.add(blade);
    stem.position.y = 0.5;
    stem.rotation.set(0.12, (i / 7) * Math.PI * 2, 0.2 + (i % 2) * 0.3);
    stem.userData.tilt = stem.rotation.z;
    leaves.push(stem);
    plant.add(stem);
  }
  return { plant, leaves };
}

/**
 * Draws the assistant inside `container` and returns its controls.
 * Throws when the browser has no WebGL, so the caller can show a fallback.
 */
export function createAssistantRobot(container, { still = false } = {}) {
  const materials = {
    white: new MeshStandardMaterial({ color: '#f8fafc', roughness: 0.22 }),
    dark: new MeshStandardMaterial({ color: '#1e293b', roughness: 0.45 }),
    blue: new MeshStandardMaterial({ color: '#2563eb', roughness: 0.25 }),
    screen: new MeshStandardMaterial({ color: '#0b1226', roughness: 0.08 }),
    glow: new MeshBasicMaterial({ color: '#a5e8ff', toneMapped: false }),
    beacon: new MeshStandardMaterial({ color: '#2563eb', emissive: '#3b82f6', emissiveIntensity: 0.6, roughness: 0.3 }),
    metal: new MeshStandardMaterial({ color: '#94a3b8', roughness: 0.35, metalness: 0.7 }),
    lid: new MeshStandardMaterial({ color: '#c7d2e3', roughness: 0.32, metalness: 0.35 }),
    soft: new MeshStandardMaterial({ color: '#d5deea', roughness: 0.35 }),
    violet: new MeshStandardMaterial({ color: '#8b5cf6', roughness: 0.3 }),
    amber: new MeshStandardMaterial({ color: '#f59e0b', roughness: 0.3 }),
    desk: new MeshStandardMaterial({ color: '#f1f5fb', roughness: 0.5 }),
    ring: new MeshBasicMaterial({ color: '#3b82f6', transparent: true, opacity: 0.45, toneMapped: false }),
    leaf: new MeshStandardMaterial({ color: '#10b981', roughness: 0.5 }),
    soil: new MeshStandardMaterial({ color: '#57534e', roughness: 1 }),
  };

  const parts = buildRobot(materials);
  const { laptop, logoMaterial } = buildLaptop(materials);
  const { plant, leaves } = buildPlant(materials);
  const { backdrop, orbits, bars } = buildBackdrop(materials);
  const desk = new Mesh(new RoundedBoxGeometry(1, 0.1, 2.6, 4, 0.05), materials.desk);
  desk.position.set(0, -1.79, 0.9);
  const shadowMaterial = new MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false, toneMapped: false });
  const shadow = new Mesh(new PlaneGeometry(5, 2.6), shadowMaterial);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(-0.1, -1.72, 0.7);
  laptop.position.set(-0.85, -1.66, 1.75);
  laptop.rotation.y = 0.2;
  const bake = createBaker();
  [parts.typing, parts.pointing, parts.smiling, parts.open, parts.mouth, laptop].forEach((item) => bake(item));
  bake(parts.body, [parts.typing, parts.pointing]);
  bake(parts.headPivot, [parts.face, parts.beacon]);

  const desktop = new Group();
  desktop.add(backdrop, parts.robot, laptop, shadow);
  plant.position.y = -1.7;

  let mood = still ? 'done' : 'ask';
  let moodAt = 0;
  let now = 0;
  let born = null;
  const look = { x: 0, y: 0, tilt: 0 };
  const calm = new Color('#3b82f6');
  const busy = new Color('#f59e0b');
  const happy = new Color('#10b981');

  const update = (dt, time) => {
    const { pointer } = stage;
    now = time;
    if (born === null) born = time;
    const since = time - moodAt;

    // Rises from behind the laptop the first time it is seen
    const enter = still ? 1 : MathUtils.clamp((time - born) / 0.9, 0, 1);
    const back = 1 + 2.2 * (enter - 1) ** 3 + 1.2 * (enter - 1) ** 2;
    const hop = mood === 'done' && since < 0.5 && !still ? Math.sin((since / 0.5) * Math.PI) * 0.14 : 0;
    parts.robot.position.y = (back - 1) * 2.6 + Math.sin(time * 1.6) * 0.035 + hop;
    parts.body.scale.y = 1 + Math.sin(time * 1.6) * 0.006;

    // Follows the cursor; looks up at the question while thinking
    const thinking = mood === 'think';
    const idleX = Math.sin(time * 0.7) * 0.22;
    const targetX = thinking ? -0.42 : pointer.seen ? pointer.x * 0.5 : idleX;
    const targetY = thinking ? -0.2 : pointer.seen ? pointer.y * 0.24 : Math.sin(time * 0.9) * 0.05;
    look.x = ease(look.x, targetX, 5, dt);
    look.y = ease(look.y, targetY, 5, dt);
    look.tilt = ease(look.tilt, thinking ? 0.13 : mood === 'ask' ? -0.05 : 0, 5, dt);
    const nod = mood === 'done' && since < 0.9 ? Math.sin((since / 0.9) * Math.PI * 2) * 0.1 : 0;
    parts.headPivot.rotation.set(look.y + nod, look.x, look.tilt);
    parts.body.rotation.y = look.x * 0.18;
    parts.face.position.x = look.x * 0.12;

    // Blinks about every three seconds
    const smiling = mood === 'done';
    parts.smiling.visible = smiling;
    parts.open.visible = !smiling;
    const blinkAt = time % 3.1;
    parts.open.scale.y = blinkAt < 0.14 ? 0.12 : 1;
    parts.mouth.scale.x = ease(parts.mouth.scale.x, thinking ? 0.45 : 1, 8, dt);

    // Finger goes up with a question, the other hand types while thinking
    const raise = mood === 'ask' ? Math.sin(time * 5) * 0.07 : thinking ? 0.16 : Math.sin(time * 9) * 0.16;
    parts.pointing.rotation.z = ease(parts.pointing.rotation.z, raise, 9, dt);
    parts.typing.rotation.x = ease(parts.typing.rotation.x, thinking ? Math.sin(time * 22) * 0.1 : 0, 18, dt);

    materials.beacon.emissive.lerp(thinking ? busy : smiling ? happy : calm, 1 - Math.exp(-6 * dt));
    materials.beacon.color.copy(materials.beacon.emissive);
    materials.beacon.emissiveIntensity = thinking ? 0.8 + Math.sin(time * 12) * 0.5 : 0.6;
    parts.beacon.scale.setScalar(thinking ? 1.08 + Math.sin(time * 12) * 0.1 : 1);

    orbits.forEach((orbit) => orbit.userData.place(time));
    bars.forEach((bar, i) => {
      const grown = smiling ? 1 : 0.62 + Math.sin(time * 2.2 + i * 1.1) * 0.12;
      bar.scale.y = ease(bar.scale.y, bar.userData.height * grown, 5, dt);
    });

    leaves.forEach((stem, i) => {
      stem.rotation.z = stem.userData.tilt + Math.sin(time * 1.1 + i) * 0.035;
    });
  };

  const stage = createStage(container, {
    still,
    view: { fov: 28, distance: 11, height: 0.7, lookY: 0.35 },
    update,
    onRest() {
      still = true;
      mood = 'done';
    },
    resize({ width, height, half }) {
      // Wide stages leave room on the right for the floating list and the plant
      const wide = width >= 480;
      desktop.position.x = wide ? -half + 2.95 : 0.35;
      // On shorter stages the list would cover the plant
      plant.visible = wide && height > 340;
      plant.position.x = half - 0.75;
      desk.scale.x = half * 1.62;
    },
  });
  stage.scene.add(desktop, plant, desk);
  stage.open();

  // The Isarva mark on the laptop lid
  loadMark((image) => {
    const mark = paintedTexture(256, 262, (ctx) => ctx.drawImage(image, 0, 0, 256, 262));
    mark.paint();
    logoMaterial.map = mark.texture;
    logoMaterial.opacity = 1;
    logoMaterial.needsUpdate = true;
    stage.refresh();
  });

  return {
    setMood(next) {
      if (still || next === mood) return;
      mood = next;
      moodAt = now;
    },
    setRunning: stage.setRunning,
    dispose: stage.dispose,
  };
}
