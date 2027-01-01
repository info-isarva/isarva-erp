import {
  CylinderGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ball, createBaker, createStage, ease, loadMark, paintedTexture, sceneFont, softShadow } from './stage3d';

// The 3D business town: one bill at the shop or the café reaches every other building through Isarva.
// This file is loaded on demand: three.js must stay out of the first page load.

// One round, in seconds
const BILL_AT = 1;
const TO_HUB = [1.3, 1.9];
const FROM_HUB = [2, 2.7];
const FADE_AT = 5.6;
const ROUND = 6.2;

// Where things stand on the island: [x, z, turn]
const PLACES = {
  shop: [-1.75, 1.1, 0.35],
  cafe: [1.75, 1.1, -0.35],
  warehouse: [-1.6, -1.25, 0.4],
  office: [1.6, -1.25, -0.4],
  phone: [0, 2.35, 0],
};
const SOURCES = ['shop', 'cafe'];

// Sample amounts
const MONEY = {
  IN: { bills: [412, 378], start: 48100, format: (n) => `₹${n.toLocaleString('en-IN')}` },
  SA: { bills: [87, 55], start: 4810, format: (n) => `SAR ${n.toLocaleString('en-US')}` },
};

const part = (value, from, to) => MathUtils.clamp((value - from) / (to - from), 0, 1);
const smooth = (t) => t * t * (3 - 2 * t);
const pop = (t) => (t <= 0 ? 0 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2);
const standard = (color, roughness = 0.45) => new MeshStandardMaterial({ color, roughness });

function box(width, height, depth, radius, material, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(new RoundedBoxGeometry(width, height, depth, 2, radius), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function tube(top, bottom, height, material, x = 0, y = 0, z = 0, sides = 32) {
  const mesh = new Mesh(new CylinderGeometry(top, bottom, height, sides), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function picture(width, height, texture, x, y, z) {
  const mesh = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }));
  mesh.position.set(x, y, z);
  return mesh;
}

function sign(text, color, font, x, y, z) {
  const { texture, paint } = paintedTexture(320, 80, (ctx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(0, 0, 320, 80, 20);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 50px ${font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 160, 43);
  });
  paint();
  return picture(1.12, 0.28, texture, x, y, z);
}

// Small label that floats above a building
function buildBubble(font, color) {
  const { texture, paint } = paintedTexture(480, 120, (ctx, text) => {
    ctx.font = `700 46px ${font}`;
    const width = Math.min(ctx.measureText(text).width + 100, 472);
    const left = (480 - width) / 2;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(left, 18, width, 84, 42);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(left + 42, 60, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, left + 68, 63);
  });
  const sprite = new Sprite(new SpriteMaterial({ map: texture, transparent: true, depthTest: false, toneMapped: false }));
  sprite.renderOrder = 10;
  let shown = '';
  sprite.userData.write = (text) => {
    if (text === shown) return;
    shown = text;
    paint(text);
  };
  return sprite;
}

function awning(width, color, white, y, z) {
  const group = new Group();
  const step = width / 7;
  for (let i = 0; i < 7; i += 1) group.add(box(step, 0.05, 0.42, 0.02, i % 2 ? white : color, (i - 3) * step, 0, 0));
  group.position.set(0, y, z);
  group.rotation.x = 0.45;
  return group;
}

function buildShop(m, font) {
  const shop = new Group();
  shop.add(box(1.35, 0.86, 1, 0.05, m.white, 0, 0.43, 0));
  shop.add(box(1.45, 0.1, 1.1, 0.04, m.blue, 0, 0.9, 0));
  shop.add(box(0.32, 0.5, 0.04, 0.02, m.navy, 0.36, 0.25, 0.5));
  shop.add(box(0.62, 0.34, 0.04, 0.02, m.glass, -0.24, 0.32, 0.5));
  shop.add(awning(1.4, m.blue, m.white, 0.62, 0.66));
  shop.add(sign('Shop', '#1d4ed8', font, 0, 1.06, 0.46));
  return shop;
}

function buildCafe(m, font) {
  const cafe = new Group();
  cafe.add(box(1.3, 0.8, 1, 0.05, m.cream, 0, 0.4, 0));
  cafe.add(box(1.4, 0.1, 1.1, 0.04, m.orange, 0, 0.84, 0));
  cafe.add(box(0.32, 0.48, 0.04, 0.02, m.navy, -0.36, 0.24, 0.5));
  cafe.add(box(0.58, 0.32, 0.04, 0.02, m.glass, 0.24, 0.32, 0.5));
  cafe.add(awning(1.35, m.orange, m.white, 0.58, 0.66));
  cafe.add(sign('Café', '#c2410c', font, 0, 1, 0.46));
  // Coffee cup on the roof
  cafe.add(tube(0.2, 0.14, 0.3, m.white, 0, 1.04, -0.12));
  cafe.add(tube(0.17, 0.17, 0.02, m.coffee, 0, 1.19, -0.12));
  const handle = new Mesh(new TorusGeometry(0.09, 0.028, 10, 20), m.white);
  handle.position.set(0.22, 1.05, -0.12);
  cafe.add(handle);
  return cafe;
}

function buildWarehouse(m, font) {
  const warehouse = new Group();
  warehouse.add(box(1.55, 0.8, 1.15, 0.04, m.white, 0, 0.4, 0));
  const roof = new Mesh(new CylinderGeometry(0.82, 0.82, 1.22, 32, 1, false, Math.PI / 2, Math.PI), m.amber);
  roof.rotation.x = Math.PI / 2;
  roof.scale.z = 0.55;
  roof.position.set(0, 0.79, 0);
  warehouse.add(roof);
  warehouse.add(box(0.74, 0.58, 0.04, 0.02, m.slate, 0, 0.29, 0.58));
  [0.14, 0.27, 0.4].forEach((y) => warehouse.add(box(0.7, 0.02, 0.05, 0.01, m.steel, 0, y, 0.59)));
  warehouse.add(sign('Warehouse', '#b45309', font, 0, 0.83, 0.64));
  const crate = new Group();
  crate.add(box(0.3, 0.28, 0.3, 0.03, m.crate, 0, 0.14, 0), box(0.31, 0.05, 0.31, 0.01, m.amber, 0, 0.14, 0));
  warehouse.add(crate);
  return { warehouse, crate };
}

function buildOffice(m, font) {
  const office = new Group();
  office.add(box(1.1, 1.75, 0.95, 0.05, m.indigo, 0, 0.87, 0));
  office.add(box(0.5, 0.14, 0.4, 0.03, m.white, 0, 1.8, -0.1));
  const windows = paintedTexture(160, 200, (ctx, lit) => {
    for (let i = 0; i < 12; i += 1) {
      ctx.fillStyle = i < lit ? '#fde68a' : '#c7d2fe';
      ctx.beginPath();
      ctx.roundRect(8 + (i % 3) * 50, 6 + (3 - Math.floor(i / 3)) * 49, 42, 38, 7);
      ctx.fill();
    }
  });
  windows.paint(0);
  office.add(picture(0.86, 1.06, windows.texture, 0, 0.8, 0.485));
  office.add(sign('Office', '#4338ca', font, 0, 1.52, 0.5));
  let shown = 0;
  const light = (lit) => {
    if (lit === shown) return;
    shown = lit;
    windows.paint(lit);
  };
  return { office, light };
}

function buildPhone(m, font) {
  const phone = new Group();
  const tilted = new Group();
  tilted.add(box(0.86, 1.5, 0.1, 0.05, m.navy));
  const screen = paintedTexture(200, 360, (ctx, amount, grown) => {
    ctx.fillStyle = '#ecfdf5';
    ctx.beginPath();
    ctx.roundRect(0, 0, 200, 360, 20);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#475569';
    ctx.font = `600 28px ${font}`;
    ctx.fillText('Today', 100, 56);
    ctx.fillStyle = '#007a55';
    ctx.font = `700 ${amount.length > 7 ? 36 : 45}px ${font}`;
    ctx.fillText(amount, 100, 112);
    [70, 100, 84, 128].forEach((height, i) => {
      const tall = i === 3 ? height * grown : height;
      ctx.fillStyle = i === 3 ? '#007a55' : '#a7f3d0';
      ctx.beginPath();
      ctx.roundRect(24 + i * 40, 320 - tall, 30, tall, 7);
      ctx.fill();
    });
  });
  tilted.add(picture(0.76, 1.37, screen.texture, 0, 0, 0.056));
  tilted.rotation.x = -0.5;
  tilted.position.y = 0.62;
  tilted.scale.setScalar(0.86);
  phone.add(tilted, box(1, 0.14, 0.5, 0.06, m.white, 0, 0.07, 0.1));
  let shown = '';
  const write = (amount, grown) => {
    const now = `${amount}|${grown.toFixed(2)}`;
    if (now === shown) return;
    shown = now;
    screen.paint(amount, grown);
  };
  return { phone, write };
}

function buildPerson(m) {
  const person = new Group();
  person.add(tube(0.07, 0.13, 0.3, m.pink, 0, 0.19, 0, 20));
  person.add(ball(0.1, m.skin, 0, 0.43, 0));
  const bag = box(0.15, 0.17, 0.09, 0.02, m.amber, 0.17, 0.17, 0.02);
  person.add(bag);
  return { person, bag };
}

function buildTree(m, x, z, size) {
  const tree = new Group();
  tree.add(tube(0.04, 0.05, 0.24, m.trunk, 0, 0.12, 0, 10), ball(0.2, m.leaf, 0, 0.4, 0), ball(0.14, m.leaf, 0.1, 0.56, 0.02));
  tree.position.set(x, 0, z);
  tree.scale.setScalar(size);
  return tree;
}

// A road from the centre with a green light that can run either way
function buildRoad(m, [x, z]) {
  const length = Math.hypot(x, z);
  const road = new Group();
  road.rotation.y = Math.atan2(x, z);
  road.add(box(0.34, 0.03, length, 0.01, m.road, 0, 0.01, length / 2));
  const light = new Mesh(new PlaneGeometry(0.12, 1).rotateX(-Math.PI / 2).translate(0, 0.035, 0.5), m.light.clone());
  const head = ball(0.1, m.light, 0, 0.1, 0);
  road.add(light, head);
  const run = (progress, inward, opacity) => {
    light.visible = progress > 0 && opacity > 0;
    head.visible = progress > 0 && progress < 1;
    if (!light.visible) return;
    const reach = Math.max(length * progress, 0.001);
    light.scale.z = reach;
    light.position.z = inward ? length - reach : 0;
    light.material.opacity = opacity;
    head.position.z = inward ? length - reach : reach;
  };
  return { road, run };
}

/** Draws the town inside `container`. Throws when the browser has no WebGL. `settled`: it does not rise into place. */
export function createBusinessTown(container, { still = false, settled = false, country = 'IN' } = {}) {
  const font = sceneFont();
  const money = MONEY[country] || MONEY.IN;
  const m = {
    grass: standard('#5fb088', 0.85),
    base: standard('#f8fafc'),
    road: standard('#f1f5f9', 0.8),
    white: standard('#f8fafc'),
    cream: standard('#fff1dc'),
    blue: standard('#2563eb', 0.35),
    navy: standard('#1e293b'),
    glass: standard('#93c5fd', 0.15),
    orange: standard('#f97316', 0.4),
    coffee: standard('#78350f'),
    amber: standard('#f59e0b', 0.4),
    slate: standard('#94a3b8'),
    steel: standard('#cbd5e1'),
    crate: standard('#d9a066', 0.7),
    indigo: standard('#6366f1', 0.35),
    green: standard('#059669', 0.35),
    pink: standard('#ec4899'),
    skin: standard('#e0ac82', 0.6),
    leaf: standard('#10b981', 0.7),
    trunk: standard('#92602f', 0.8),
    light: new MeshBasicMaterial({ color: '#00a870', transparent: true, toneMapped: false }),
  };

  const town = new Group();
  town.add(tube(3.12, 3.12, 0.16, m.grass, 0, -0.08, 0, 72), tube(3.08, 2.7, 0.34, m.base, 0, -0.33, 0, 72));

  const { warehouse, crate } = buildWarehouse(m, font);
  const { office, light: lightOffice } = buildOffice(m, font);
  const { phone, write: writePhone } = buildPhone(m, font);
  const buildings = { shop: buildShop(m, font), cafe: buildCafe(m, font), warehouse, office, phone };
  const roads = {};
  Object.entries(PLACES).forEach(([name, [x, z, turn]]) => {
    buildings[name].position.set(x, 0, z);
    buildings[name].rotation.y = turn;
    roads[name] = buildRoad(m, [x, z]);
    town.add(buildings[name], roads[name].road);
  });

  // Isarva in the centre
  const hub = new Group();
  hub.add(tube(0.66, 0.74, 0.14, m.green, 0, 0.07, 0, 48), tube(0.56, 0.56, 0.06, m.white, 0, 0.16, 0, 48));
  const plaque = new Group();
  plaque.add(box(1, 1, 0.16, 0.08, m.white));
  const markMaterial = new MeshBasicMaterial({ transparent: true, opacity: 0, toneMapped: false });
  const mark = new Mesh(new PlaneGeometry(0.76, 0.778), markMaterial);
  mark.position.z = 0.085;
  plaque.add(mark);
  plaque.rotation.x = -0.2;
  hub.add(plaque);
  const ripple = new Mesh(new TorusGeometry(0.72, 0.025, 8, 56).rotateX(Math.PI / 2), m.light.clone());
  ripple.position.y = 0.06;
  town.add(hub, ripple);

  const bake = createBaker({ blend: true });
  const trees = [[-0.75, -2.45, 1], [-0.2, -2.1, 0.75], [0.6, -2.5, 0.9], [-2.75, 0, 0.85], [2.75, 0, 0.95], [-1.05, 2.55, 0.65], [1.15, 2.5, 0.7]].map(([x, z, size]) => buildTree(m, x, z, size));
  const { person, bag } = buildPerson(m);
  town.add(person, ...trees);

  const clouds = [[-2.1, 2.7, -2.2, 0.8], [2.45, 2.45, -2.6, 0.6]].map(([x, y, z, size]) => {
    const cloud = new Group();
    cloud.add(ball(0.3, m.white), ball(0.22, m.white, -0.3, -0.06, 0), ball(0.24, m.white, 0.3, -0.04, 0));
    cloud.position.set(x, y, z);
    cloud.scale.setScalar(size);
    cloud.userData.x = x;
    town.add(cloud);
    return cloud;
  });

  const bubbles = {
    shop: [buildBubble(font, '#2563eb'), 1.6],
    cafe: [buildBubble(font, '#ea580c'), 1.65],
    warehouse: [buildBubble(font, '#d97706'), 1.75],
    office: [buildBubble(font, '#4f46e5'), 2.3],
  };
  Object.entries(bubbles).forEach(([name, [sprite]]) => {
    sprite.userData.x = PLACES[name][0];
    town.add(sprite);
  });
  bake(person, [bag]);
  bake(crate);
  bake(warehouse, [crate]);
  [buildings.shop, buildings.cafe, office, phone, plaque, bag, ...clouds].forEach((item) => bake(item));
  bake(town, [...Object.values(buildings), plaque, person, ...clouds]);
  let bubbleSize = 1;

  const ground = new Mesh(new PlaneGeometry(7.4, 6), new MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false, toneMapped: false }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.95;

  let sway = 0;

  const update = (dt, time) => {
    const round = still ? 0 : Math.floor(time / ROUND);
    const at = still ? 5 : time % ROUND;
    const source = SOURCES[round % SOURCES.length];
    const bill = money.bills[round % money.bills.length];
    const fade = 1 - part(at, FADE_AT, ROUND - 0.2);
    const reached = at > FROM_HUB[1];

    // The customer walks up, pays, then leaves with the goods
    const [x, z, turn] = PLACES[source];
    const side = Math.sign(x);
    const walk = smooth(part(at, 0, BILL_AT));
    const leave = smooth(part(at, 3.2, 4.6));
    const away = still ? 0 : leave;
    const doorX = x + Math.sin(turn) * 1.05;
    const doorZ = z + Math.cos(turn) * 1.05;
    person.position.set(
      MathUtils.lerp(MathUtils.lerp(side * 0.75, doorX, walk), side * 2.75, away),
      Math.abs(Math.sin(time * 11)) * 0.05 * (still || (walk === 1 && (away === 0 || away === 1)) ? 0 : 1),
      MathUtils.lerp(MathUtils.lerp(2.75, doorZ, walk), 0.45, away),
    );
    person.scale.setScalar(Math.max(Math.min(part(at, 0, 0.25), 1 - part(at, 4.3, 4.6) * (still ? 0 : 1)), 0.001));
    bag.visible = at > BILL_AT + 0.4;

    // One bill runs to the centre, then out to everyone else
    Object.entries(roads).forEach(([name, { run }]) => {
      const inward = name === source;
      const [from, to] = inward ? TO_HUB : FROM_HUB;
      run(smooth(part(at, from, to)), inward, fade);
    });
    const beat = part(at, TO_HUB[1], TO_HUB[1] + 0.5);
    plaque.position.y = 0.78 + Math.sin(time * 1.7) * 0.03;
    plaque.scale.setScalar(1 + Math.sin(beat * Math.PI) * 0.14);
    ripple.scale.setScalar(1 + beat * 0.7);
    ripple.material.opacity = beat > 0 && beat < 1 ? 1 - beat : 0;

    Object.entries(bubbles).forEach(([name, [sprite, height]]) => {
      const first = name === source;
      if (first) sprite.userData.write(`Bill ${money.format(bill)}`);
      else if (name === 'warehouse') sprite.userData.write('Stock updated');
      else if (name === 'office') sprite.userData.write('Accounts updated');
      else sprite.userData.write('Branch updated');
      const start = first ? BILL_AT : FROM_HUB[1];
      const shown = pop(part(at, start, start + 0.4)) * fade;
      sprite.visible = shown > 0.2;
      sprite.material.opacity = fade;
      sprite.scale.set(1.9 * bubbleSize * shown, 0.475 * bubbleSize * shown, 1);
      sprite.position.set(sprite.userData.x, height, PLACES[name][1]);
      const bounce = part(at, start, start + 0.45);
      buildings[name].scale.y = 1 + Math.sin(bounce * Math.PI * 2) * 0.06 * (1 - bounce);
    });

    // A box leaves the warehouse, the office lights up, the phone counts up
    const out = part(at, FROM_HUB[1], FROM_HUB[1] + 0.9);
    crate.visible = out > 0 && fade > 0.02;
    crate.position.z = 0.4 + smooth(out) * 0.62;
    crate.scale.setScalar(Math.max(fade, 0.001));
    lightOffice(reached ? Math.round(part(at, FROM_HUB[1], FROM_HUB[1] + 1) * 12 * (fade > 0.5 ? 1 : 0)) : 0);
    const counted = part(at, FROM_HUB[1], FROM_HUB[1] + 0.7);
    const before = money.start + Array.from({ length: round % 12 }, (_, i) => money.bills[i % money.bills.length]).reduce((a, b) => a + b, 0);
    writePhone(money.format(Math.round(before + bill * counted)), 0.6 + smooth(counted) * 0.4);
    phone.position.y = Math.sin(part(at, FROM_HUB[1], FROM_HUB[1] + 0.4) * Math.PI) * 0.14;

    clouds.forEach((cloud, i) => {
      cloud.position.x = cloud.userData.x + Math.sin(time * 0.35 + i * 2) * 0.25;
    });

    sway = ease(sway, stage.pointer.seen ? stage.pointer.x * 0.16 : Math.sin(time * 0.45) * 0.07, 4, dt);
    town.rotation.y = sway;
    const enter = still || settled ? 1 : smooth(part(time, 0, 0.8));
    town.position.y = (enter - 1) * 0.7 + Math.sin(time * 1.1) * 0.04;
  };

  const stage = createStage(container, {
    still,
    view: { fov: 24, distance: 13, height: 10, lookY: 0.3 },
    update,
    onRest() {
      still = true;
    },
    resize({ width, height }) {
      // Labels keep a readable size on small screens
      bubbleSize = MathUtils.clamp(460 / Math.min(width, height), 1, 1.4);
      if (still) Object.values(bubbles).forEach(([sprite]) => sprite.scale.set(1.9 * bubbleSize, 0.475 * bubbleSize, 1));
    },
  });
  stage.scene.add(town, ground);
  stage.open();

  loadMark((image) => {
    const painted = paintedTexture(256, 262, (ctx) => ctx.drawImage(image, 0, 3, 256, 256));
    painted.paint();
    markMaterial.map = painted.texture;
    markMaterial.opacity = 1;
    markMaterial.needsUpdate = true;
    stage.refresh();
  });

  return { setRunning: stage.setRunning, dispose: stage.dispose };
}
