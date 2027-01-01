import {
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RepeatWrapping,
  RingGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ball, createBaker, createStage, ease, loadMark, paintedTexture, sceneFont, softShadow } from '../../scene3d/stage3d';

// The 3D billing counter: products are scanned, the bill adds up on the screen, the invoice prints.
// This file is loaded on demand: three.js must stay out of the first page load.

// One round, in seconds
const ITEM_EVERY = 1.9;
const SCAN_AT = 0.85;
const PRINT_FROM = 6.1;
const PRINT_TO = 7.7;
const LEAVE_AT = 9.8;
const ROUND = 10.6;
// In the home banner the invoice must be printed before the next slide comes
const BANNER_PACE = 1.3;

const BELT_Y = 0.12;
const BELT_Z = 0.72;
const SCAN_X = -1.05;
const PAPER_WIDTH = 0.86;
const PAPER_HEIGHT = 1.72;

// Sample products and tax for each country: India bills in rupees with 18% GST, Saudi Arabia in riyals with 15% VAT.
const ITEMS = [
  { name: 'Notebook Set', IN: 240, SA: 24 },
  { name: 'Water Bottle', IN: 350, SA: 35 },
  { name: 'Gift Box', IN: 410, SA: 41 },
];
const TAXES = {
  IN: { rate: 0.18, label: 'GST 18%', coin: '₹', money: (n) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
  SA: { rate: 0.15, label: 'VAT 15%', coin: 'SAR', money: (n) => `SAR ${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
};
const priceOf = (item, tax) => item[tax === TAXES.SA ? 'SA' : 'IN'];
const part = (value, from, to) => MathUtils.clamp((value - from) / (to - from), 0, 1);
const smooth = (t) => t * t * (3 - 2 * t);
const standard = (color, roughness = 0.35, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });

function box(width, height, depth, radius, material, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(new RoundedBoxGeometry(width, height, depth, 4, radius), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function tube(top, bottom, height, material, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(new CylinderGeometry(top, bottom, height, 32), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function drawScreen(ctx, font, count, tax) {
  const row = (label, value, y, { size = 33, weight = 600, color = '#334155' } = {}) => {
    ctx.font = `${weight} ${size}px ${font}`;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.fillText(label, 32, y);
    ctx.textAlign = 'right';
    ctx.fillText(value, 608, y);
  };
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 640, 440);
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(0, 0, 640, 80);
  row('New Bill', `${count} ${count === 1 ? 'item' : 'items'}`, 54, { size: 40, weight: 700, color: '#ffffff' });
  ITEMS.forEach((item, i) => {
    if (i >= count) return;
    if (i === count - 1) {
      ctx.fillStyle = '#dbeafe';
      ctx.fillRect(12, 88 + i * 54, 616, 50);
    }
    row(item.name, tax.money(priceOf(item, tax)), 125 + i * 54, { weight: 700, color: '#0f172a' });
  });
  const subtotal = ITEMS.slice(0, count).reduce((sum, item) => sum + priceOf(item, tax), 0);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(32, 256, 576, 3);
  row(tax.label, tax.money(subtotal * tax.rate), 301);
  ctx.fillStyle = count ? '#2563eb' : '#94a3b8';
  ctx.beginPath();
  ctx.roundRect(16, 324, 608, 104, 16);
  ctx.fill();
  row('Total', tax.money(subtotal * (1 + tax.rate)), 397, { size: 60, weight: 700, color: '#ffffff' });
}

function drawPaper(ctx, font, mark, tax) {
  const subtotal = ITEMS.reduce((sum, item) => sum + priceOf(item, tax), 0);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 320, 640);
  if (mark) ctx.drawImage(mark, 108, 26, 104, 107);
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.font = `700 40px ${font}`;
  ctx.fillText('TAX INVOICE', 160, 180);
  // Riyal prices are longer, so the Saudi receipt uses a smaller font
  const fit = tax.coin.length > 1 ? 0.84 : 1;
  const line = (label, value, y, weight = 600, size = 25) => {
    size = Math.round(size * fit);
    ctx.font = `${weight} ${size}px ${font}`;
    ctx.textAlign = 'left';
    ctx.fillText(label, 24, y);
    ctx.textAlign = 'right';
    ctx.fillText(value, 296, y);
  };
  ctx.fillRect(24, 204, 272, 3);
  ITEMS.forEach((item, i) => line(item.name, tax.money(priceOf(item, tax)), 244 + i * 38));
  line(tax.label, tax.money(subtotal * tax.rate), 358);
  ctx.fillRect(24, 382, 272, 3);
  line('Total', tax.money(subtotal * (1 + tax.rate)), 432, 700, 36);
  for (let i = 0, x = 50; x < 268; i += 1) {
    const width = 2 + ((i * 7) % 5);
    ctx.fillRect(x, 480, width, 90);
    x += width + 3 + ((i * 3) % 4);
  }
}

function drawBarcode(ctx) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 96, 64);
  ctx.fillStyle = '#0f172a';
  for (let i = 0, x = 10; x < 84; i += 1) {
    const width = 2 + ((i * 5) % 4);
    ctx.fillRect(x, 10, width, 44);
    x += width + 2 + ((i * 3) % 3);
  }
}

function buildProducts() {
  const { texture, paint } = paintedTexture(96, 64, drawBarcode);
  paint();
  const label = new MeshBasicMaterial({ map: texture, toneMapped: false });
  const barcode = (y, z) => {
    const mesh = new Mesh(new PlaneGeometry(0.28, 0.19), label);
    mesh.position.set(0, y, z);
    return mesh;
  };

  const books = new Group();
  ['#2563eb', '#f59e0b', '#8b5cf6'].forEach((color, i) => {
    const y = 0.09 + i * 0.17;
    books.add(box(0.62, 0.15, 0.5, 0.03, standard(color), 0, y, 0));
    books.add(box(0.6, 0.09, 0.48, 0.02, standard('#f8fafc', 0.8), 0.025, y, 0.012));
  });
  books.add(barcode(0.26, 0.262));

  const bottle = new Group();
  bottle.add(tube(0.21, 0.21, 0.56, standard('#0ea5e9', 0.2), 0, 0.28, 0));
  bottle.add(tube(0.11, 0.21, 0.12, standard('#0ea5e9', 0.2), 0, 0.62, 0));
  bottle.add(tube(0.12, 0.12, 0.13, standard('#1e293b'), 0, 0.74, 0));
  bottle.add(barcode(0.3, 0.215));

  const gift = new Group();
  const ribbon = standard('#f8fafc', 0.3);
  gift.add(box(0.6, 0.5, 0.55, 0.04, standard('#ec4899', 0.4), 0, 0.25, 0));
  gift.add(box(0.1, 0.52, 0.57, 0.02, ribbon, -0.17, 0.25, 0));
  gift.add(ball(0.08, ribbon, -0.25, 0.56, 0), ball(0.08, ribbon, -0.09, 0.56, 0));
  gift.add(barcode(0.24, 0.282));
  gift.children[gift.children.length - 1].position.x = 0.1;

  return [books, bottle, gift];
}

function buildCounter(materials) {
  const { white, slab, blue, dark, metal } = materials;
  const counter = new Group();
  counter.add(box(5, 1.1, 2.1, 0.12, white, 0, -0.7, 0));
  counter.add(box(5.3, 0.16, 2.5, 0.07, slab, 0, -0.08, 0));
  counter.add(box(5.02, 0.14, 2.12, 0.05, blue, 0, -1.08, 0));
  const markMaterial = new MeshBasicMaterial({ transparent: true, opacity: 0, toneMapped: false });
  const mark = new Mesh(new PlaneGeometry(0.7, 0.717), markMaterial);
  mark.position.set(0, -0.58, 1.06);
  counter.add(mark);

  // Moving belt
  counter.add(box(3.6, 0.12, 0.86, 0.05, dark, -0.78, 0.05, BELT_Z));
  const belt = paintedTexture(64, 32, (ctx) => {
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, 64, 32);
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 0, 6, 32);
  });
  belt.paint();
  belt.texture.wrapS = RepeatWrapping;
  belt.texture.repeat.set(14, 1);
  const beltTop = new Mesh(new PlaneGeometry(3.46, 0.7), new MeshStandardMaterial({ map: belt.texture, roughness: 0.7 }));
  beltTop.rotation.x = -Math.PI / 2;
  beltTop.position.set(-0.78, BELT_Y - 0.005, BELT_Z);
  counter.add(beltTop);

  // Scanner above the belt
  counter.add(tube(0.2, 0.24, 0.06, dark, SCAN_X, 0.03, -0.05));
  counter.add(tube(0.05, 0.05, 1.34, metal, SCAN_X, 0.68, -0.05));
  counter.add(box(0.14, 0.12, 0.85, 0.05, metal, SCAN_X, 1.36, 0.32));
  counter.add(box(0.46, 0.22, 0.4, 0.08, blue, SCAN_X, 1.34, BELT_Z));
  const lamp = new MeshBasicMaterial({ color: '#ef4444', toneMapped: false });
  counter.add(ball(0.045, lamp, SCAN_X, 1.34, BELT_Z + 0.2));
  const beamMaterial = new MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0, side: DoubleSide, depthWrite: false, toneMapped: false });
  const beam = new Mesh(new ConeGeometry(0.42, 1.1, 32, 1, true), beamMaterial);
  beam.position.set(SCAN_X, 0.68, BELT_Z);
  beam.scale.z = 0.35;
  counter.add(beam);

  // Screen
  counter.add(box(0.8, 0.06, 0.5, 0.03, metal, 0.2, 0.03, -0.62));
  counter.add(box(0.14, 0.7, 0.1, 0.04, metal, 0.2, 0.36, -0.7));
  const monitor = new Group();
  monitor.position.set(0.2, 1.38, -0.58);
  monitor.scale.setScalar(1.16);
  monitor.rotation.x = -0.1;
  monitor.add(box(2.2, 1.56, 0.12, 0.05, dark));
  counter.add(monitor);

  // Invoice printer
  counter.add(box(1.1, 0.58, 0.82, 0.12, blue, 2.02, 0.29, -0.6));
  counter.add(box(0.94, 0.03, 0.12, 0.01, dark, 2.02, 0.58, -0.6));
  const ready = new MeshBasicMaterial({ color: '#34d399', toneMapped: false });
  counter.add(ball(0.04, ready, 1.62, 0.36, -0.19));

  // Basket for the scanned products
  const basket = new Group();
  basket.position.set(1.82, 0, 0.66);
  basket.add(box(1.16, 0.06, 0.82, 0.03, materials.basket, 0, 0.04, 0));
  [-1, 1].forEach((side) => {
    basket.add(box(1.16, 0.4, 0.06, 0.03, materials.basket, 0, 0.22, side * 0.39));
    basket.add(box(0.06, 0.4, 0.82, 0.03, materials.basket, side * 0.56, 0.22, 0));
  });
  counter.add(basket);

  return { counter, monitor, markMaterial, belt: belt.texture, beamMaterial, lamp };
}

function buildPaper(texture) {
  const geometry = new PlaneGeometry(PAPER_WIDTH, PAPER_HEIGHT, 1, 14).translate(0, PAPER_HEIGHT / 2, 0);
  const points = geometry.attributes.position;
  for (let i = 0; i < points.count; i += 1) {
    const up = points.getY(i) / PAPER_HEIGHT;
    points.setZ(i, -0.24 * up * up);
  }
  geometry.computeVertexNormals();
  return new Mesh(geometry, new MeshBasicMaterial({ map: texture, side: DoubleSide, toneMapped: false }));
}

function buildBackdrop(font, tax) {
  const backdrop = new Group();
  const disc = paintedTexture(256, 256, (ctx) => {
    const fill = ctx.createLinearGradient(30, 0, 226, 256);
    fill.addColorStop(0, '#bae6fd');
    fill.addColorStop(0.5, '#93c5fd');
    fill.addColorStop(1, '#c4b5fd');
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, 256, 256);
  });
  disc.paint();
  const circle = new Mesh(new CircleGeometry(2.65, 72), new MeshBasicMaterial({ map: disc.texture, toneMapped: false }));
  circle.position.set(0, 0.6, -3);
  const halo = new Mesh(new RingGeometry(2.8, 2.84, 72), new MeshBasicMaterial({ color: '#60a5fa', transparent: true, opacity: 0.5, toneMapped: false }));
  halo.position.copy(circle.position);
  backdrop.add(circle, halo);

  const face = paintedTexture(128, 128, (ctx) => {
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(64, 64, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#92400e';
    ctx.font = `700 ${tax.coin.length > 1 ? 34 : 76}px ${font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tax.coin, 64, 68);
  });
  face.paint();
  const edge = standard('#f59e0b', 0.3, 0.3);
  const front = new MeshStandardMaterial({ map: face.texture, roughness: 0.35 });
  const coins = [[-2.25, 2.35, -1.2, 0.32], [-2.75, 1.2, -1.6, 0.22], [-0.5, 2.95, -1.8, 0.24]].map(([x, y, z, size], i) => {
    const coin = new Group();
    coin.position.set(x, y, z);
    coin.userData = { y, turn: i * 1.7 };
    const rim = new Mesh(new CylinderGeometry(size, size, 0.08, 40, 1, true), edge);
    rim.rotation.x = Math.PI / 2;
    coin.add(rim);
    [0, Math.PI].forEach((turn) => {
      const side = new Mesh(new CircleGeometry(size, 40), front);
      side.rotation.y = turn;
      side.position.z = turn ? -0.04 : 0.04;
      coin.add(side);
    });
    backdrop.add(coin);
    return coin;
  });
  return { backdrop, coins, circles: [circle, halo] };
}

/**
 * Draws the counter inside `container`. Throws when the browser has no WebGL.
 * `onEvent` is told about 'scan' and 'invoice'.
 * `country` (IN or SA) picks the currency and tax on the bill.
 * `banner` is for the home slider, which has its own circle behind: plays faster and starts over on every visit.
 */
export function createBillingCounter(container, { still = false, banner = false, settled = false, country = 'IN', onEvent } = {}) {
  const font = sceneFont();
  const tax = TAXES[country] || TAXES.IN;
  const materials = {
    white: standard('#f8fafc', 0.3),
    slab: standard('#dbe7f8', 0.25),
    blue: standard('#2563eb', 0.28),
    dark: standard('#1e293b', 0.4),
    metal: standard('#cbd5e1', 0.3, 0.5),
    basket: standard('#10b981', 0.4),
  };
  const parts = buildCounter(materials);
  const products = buildProducts();
  const { backdrop, coins, circles } = buildBackdrop(font, tax);
  if (banner) circles.forEach((item) => { item.visible = false; });

  const screen = paintedTexture(640, 440, (ctx, count) => drawScreen(ctx, font, count, tax));
  const display = new Mesh(new PlaneGeometry(2.04, 1.4), new MeshBasicMaterial({ map: screen.texture, toneMapped: false }));
  display.position.z = 0.065;
  parts.monitor.add(display);

  const bill = paintedTexture(320, 640, (ctx, mark) => drawPaper(ctx, font, mark, tax));
  bill.paint(null);
  const paper = buildPaper(bill.texture);

  const bake = createBaker({ blend: true });
  [parts.counter, ...products, ...coins].forEach((item) => bake(item));

  const turntable = new Group();
  turntable.add(parts.counter, paper, ...products);
  const ground = new Mesh(new PlaneGeometry(6.2, 3.8), new MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false, toneMapped: false }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.27;

  let shownCount = -1;
  let printed = false;
  let turn = 0;
  let startOver = false;
  let began = 0;

  const placeProduct = (product, i, at) => {
    const t = at - i * ITEM_EVERY;
    product.visible = t > 0 && at < LEAVE_AT + 0.45;
    if (!product.visible) return;
    const arrive = smooth(part(t, 0, 0.75));
    const leave = part(t, 1.15, 1.65) ** 1.4;
    const drop = part(t, 1.65, 2.1);
    const x = MathUtils.lerp(MathUtils.lerp(-2.35, SCAN_X, arrive), 0.85, leave);
    product.position.set(
      MathUtils.lerp(x, 1.54 + i * 0.32, drop),
      MathUtils.lerp(BELT_Y, 0.08, drop) + Math.sin(drop * Math.PI) * 0.75,
      MathUtils.lerp(BELT_Z, 0.6, drop),
    );
    product.scale.setScalar(Math.min(part(t, 0, 0.25), 1 - part(at, LEAVE_AT, LEAVE_AT + 0.4)) * MathUtils.lerp(1, 0.72, drop) || 0.001);
    product.rotation.y = drop * (i - 1) * 0.3;
  };

  const update = (dt, time) => {
    // Scene time runs late on slow devices; the slider does not wait, so the banner follows the real clock
    const clock = banner ? performance.now() / 1000 : time;
    if (startOver) began = clock;
    startOver = false;
    const at = still ? LEAVE_AT - 0.2 : ((clock - began) * (banner ? BANNER_PACE : 1)) % ROUND;

    products.forEach((product, i) => placeProduct(product, i, at));

    // The belt stops for each scan and once the last product is through
    const inItem = at % ITEM_EVERY;
    const moving = at < ITEMS.length * ITEM_EVERY - 0.2 && (inItem < 0.75 || inItem > 1.15);
    if (moving) parts.belt.offset.x -= dt * 2.6;

    const count = at > LEAVE_AT + 0.4 ? 0 : ITEMS.filter((_, i) => at > i * ITEM_EVERY + SCAN_AT).length;
    if (count !== shownCount) {
      if (count > Math.max(shownCount, 0)) onEvent?.('scan');
      shownCount = count;
      screen.paint(count);
    }
    const sinceScan = at < ITEMS.length * ITEM_EVERY ? inItem - SCAN_AT : 9;
    parts.beamMaterial.opacity = sinceScan > -0.2 && sinceScan < 0.22 ? 0.42 : 0;
    parts.lamp.color.set(sinceScan > 0 && sinceScan < 0.6 ? '#22c55e' : '#ef4444');

    // Prints in small steps, then floats away
    const printing = part(at, PRINT_FROM, PRINT_TO);
    const gone = smooth(part(at, LEAVE_AT, LEAVE_AT + 0.6));
    const rise = printing === 1 ? 1 : (Math.floor(printing * 12) + smooth((printing * 12) % 1)) / 12;
    paper.visible = printing > 0 && gone < 1;
    paper.position.set(2.02, MathUtils.lerp(0.56 - PAPER_HEIGHT, 0.5, rise) + gone * 0.9, -0.6);
    paper.scale.setScalar(Math.max(1 - gone, 0.001));
    if (printing === 1 && !printed) onEvent?.('invoice');
    printed = printing === 1;

    coins.forEach((coin) => {
      coin.rotation.y = Math.sin(time * 0.9 + coin.userData.turn) * 0.9;
      coin.position.y = coin.userData.y + Math.sin(time * 1.2 + coin.userData.turn) * 0.1;
    });

    turn = ease(turn, stage.pointer.seen ? stage.pointer.x * 0.14 : Math.sin(time * 0.5) * 0.05, 4, dt);
    turntable.rotation.y = -0.26 + turn;
    const enter = still || settled ? 1 : smooth(part(time, 0, 0.8));
    turntable.position.y = (enter - 1) * 0.8;
  };

  const stage = createStage(container, {
    still,
    view: { fov: 28, distance: 13, height: 3.9, lookY: 0.62 },
    update,
    onRest() {
      still = true;
    },
  });
  stage.scene.add(turntable, backdrop, ground);
  stage.open();

  loadMark((image) => {
    const mark = paintedTexture(256, 262, (ctx) => ctx.drawImage(image, 0, 3, 256, 256));
    mark.paint();
    parts.markMaterial.map = mark.texture;
    parts.markMaterial.opacity = 1;
    parts.markMaterial.needsUpdate = true;
    bill.paint(image);
    stage.refresh();
  });

  return {
    setRunning(next) {
      if (banner && next) startOver = true;
      stage.setRunning(next);
    },
    dispose: stage.dispose,
  };
}
