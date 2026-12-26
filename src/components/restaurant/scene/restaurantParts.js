import {
  CapsuleGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RingGeometry,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { paintedTexture, v } from '../../scene3d/stage3d';

// The pieces the 3D restaurant is built from. Loaded on demand together with the scene.

const standard = (color, roughness = 0.55, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });
export const glow = (color, opacity = 1) => new MeshBasicMaterial({ color, transparent: opacity < 1, opacity, toneMapped: false });

export const createMaterials = () => ({
  base: standard('#e7e5e4', 0.8),
  road: standard('#475569', 0.9),
  line: standard('#f8fafc', 0.8),
  wall: standard('#fdf3e1', 0.85),
  panel: standard('#0b5d46', 0.7),
  skirting: standard('#7c4a21', 0.7),
  wood: standard('#a8652f', 0.6),
  woodDark: standard('#6b3d1b', 0.65),
  cloth: standard('#fffaf0', 0.8),
  seat: standard('#0f766e', 0.7),
  steel: standard('#cbd5e1', 0.35, 0.25),
  steelDark: standard('#64748b', 0.4, 0.2),
  dark: standard('#1e293b', 0.5),
  white: standard('#f8fafc', 0.5),
  tile: standard('#e2e8f0', 0.5),
  green: standard('#059669', 0.5),
  leaf: standard('#22a06b', 0.75),
  leafDark: standard('#15803d', 0.75),
  pot: standard('#c2410c', 0.75),
  orange: standard('#f97316', 0.45),
  red: standard('#dc2626', 0.45),
  amber: standard('#f59e0b', 0.5),
  crate: standard('#d9a066', 0.75),
  food: standard('#ea7317', 0.6),
  salad: standard('#65a30d', 0.7),
  paper: standard('#ffffff', 0.9),
  glass: standard('#bae6fd', 0.15),
  hair: standard('#2b1a12', 0.8),
  skins: ['#e0ac82', '#c68642', '#a86b3c', '#f0c49b'].map((color) => standard(color, 0.7)),
  shirts: ['#e11d48', '#2563eb', '#f59e0b', '#7c3aed', '#0d9488', '#db2777', '#ea580c', '#4f46e5'].map((color) => standard(color, 0.7)),
});

// Everything here is small on the screen, so round shapes get by with few corners.
export function ball(radius, material, x = 0, y = 0, z = 0) {
  const fine = radius > 0.09;
  const mesh = new Mesh(new SphereGeometry(radius, fine ? 16 : 10, fine ? 12 : 7), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function limb(from, to, radius, material) {
  const direction = to.clone().sub(from);
  const mesh = new Mesh(new CapsuleGeometry(radius, direction.length(), 3, 8), material);
  mesh.position.copy(from).addScaledVector(direction, 0.5);
  mesh.quaternion.setFromUnitVectors(v(0, 1, 0), direction.normalize());
  return mesh;
}

export function box(width, height, depth, radius, material, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(new RoundedBoxGeometry(width, height, depth, 1, radius), material);
  mesh.position.set(x, y, z);
  return mesh;
}

export function tube(top, bottom, height, material, x = 0, y = 0, z = 0, sides = 18) {
  const mesh = new Mesh(new CylinderGeometry(top, bottom, height, sides), material);
  mesh.position.set(x, y, z);
  return mesh;
}

export function picture(width, height, texture, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }));
  mesh.position.set(x, y, z);
  return mesh;
}

// Repaints a texture only when what it shows has changed.
function screen(width, height, draw) {
  const { texture, paint } = paintedTexture(width, height, draw);
  let shown = null;
  const write = (...args) => {
    const now = args.join('|');
    if (now === shown) return;
    shown = now;
    paint(...args);
  };
  return { texture, write };
}

export function woodFloor(width, depth) {
  const { texture, paint } = paintedTexture(1024, 640, (ctx) => {
    const tones = ['#c98f56', '#c08448', '#d09a62', '#b97c42', '#c78a50'];
    const row = 40;
    for (let y = 0; y < 640; y += row) {
      let x = -((y / row) % 3) * 90;
      let i = y / row;
      while (x < 1024) {
        ctx.fillStyle = tones[(i * 7 + y / row) % tones.length];
        ctx.fillRect(x, y, 268, row - 2);
        ctx.fillStyle = '#9a6433';
        ctx.fillRect(x + 268, y, 2, row);
        x += 270;
        i += 1;
      }
      ctx.fillStyle = '#9a6433';
      ctx.fillRect(0, y + row - 2, 1024, 2);
    }
  });
  paint();
  const floor = new Mesh(new PlaneGeometry(width, depth).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map: texture, roughness: 0.6 }));
  return floor;
}

export function tileFloor(width, depth) {
  const { texture, paint } = paintedTexture(512, 384, (ctx) => {
    for (let x = 0; x < 8; x += 1) {
      for (let y = 0; y < 6; y += 1) {
        ctx.fillStyle = (x + y) % 2 ? '#f1f5f9' : '#cbd5e1';
        ctx.fillRect(x * 64, y * 64, 64, 64);
      }
    }
  });
  paint();
  return new Mesh(new PlaneGeometry(width, depth).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map: texture, roughness: 0.45 }));
}

// A standing or seated figure that faces +z.
export function person(m, { skin = 0, shirt, seated = false, hat = false, apron = false, tray = false }) {
  const figure = new Group();
  const cloth = shirt;
  const hips = seated ? 0.27 : 0.3;
  if (!seated) {
    figure.add(limb(v(-0.06, 0.04, 0), v(-0.06, 0.28, 0), 0.05, m.dark), limb(v(0.06, 0.04, 0), v(0.06, 0.28, 0), 0.05, m.dark));
  }
  figure.add(tube(0.1, 0.135, 0.3, cloth, 0, hips + 0.13, 0, 20));
  figure.add(ball(0.1, cloth, 0, hips + 0.28, 0));
  if (apron) figure.add(box(0.2, 0.26, 0.03, 0.01, m.white, 0, hips + 0.09, 0.115));
  figure.add(ball(0.115, m.skins[skin % m.skins.length], 0, hips + 0.45, 0));
  if (hat) {
    figure.add(tube(0.1, 0.095, 0.12, m.white, 0, hips + 0.58, 0, 20), ball(0.125, m.white, 0, hips + 0.66, 0));
  } else {
    const hair = ball(0.12, m.hair, 0, hips + 0.475, -0.02);
    hair.scale.set(1, 0.92, 1);
    figure.add(hair);
    // The face shows in front of the hair
    figure.add(ball(0.098, m.skins[skin % m.skins.length], 0, hips + 0.44, 0.034));
  }
  const reach = tray ? 0.24 : 0.17;
  [-1, 1].forEach((side) => {
    figure.add(limb(v(side * 0.125, hips + 0.26, 0), v(side * 0.14, hips + 0.12, reach * 0.55), 0.034, cloth));
    figure.add(limb(v(side * 0.14, hips + 0.12, reach * 0.55), v(side * 0.09, hips + 0.13, reach), 0.028, m.skins[skin % m.skins.length]));
  });
  return figure;
}

export function plate(m, kind = 0) {
  const dish = new Group();
  dish.add(tube(0.1, 0.07, 0.02, m.white, 0, 0.01, 0, 24));
  dish.add(ball(0.05, kind % 2 ? m.salad : m.food, -0.02, 0.03, 0), ball(0.034, kind % 2 ? m.food : m.salad, 0.04, 0.03, 0.02));
  dish.children.slice(1).forEach((item) => item.scale.set(1, 0.6, 1));
  return dish;
}

// A table with chairs. `seats` holds the angle of every chair.
export function table(m, { round, seats }) {
  const group = new Group();
  const top = 0.4;
  if (round) group.add(tube(0.34, 0.34, 0.045, m.cloth, 0, top, 0, 40), tube(0.35, 0.35, 0.02, m.wood, 0, top - 0.03, 0, 40));
  else group.add(box(0.66, 0.045, 0.66, 0.02, m.cloth, 0, top, 0), box(0.68, 0.03, 0.68, 0.01, m.wood, 0, top - 0.03, 0));
  group.add(tube(0.04, 0.05, top - 0.04, m.woodDark, 0, top / 2, 0, 14), tube(0.18, 0.2, 0.03, m.woodDark, 0, 0.015, 0, 28));
  seats.forEach((angle) => {
    const chair = new Group();
    chair.add(box(0.27, 0.05, 0.27, 0.02, m.seat, 0, 0.24, 0), box(0.27, 0.27, 0.045, 0.02, m.wood, 0, 0.42, -0.125));
    [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].forEach(([x, z]) => chair.add(tube(0.016, 0.016, 0.22, m.woodDark, x, 0.11, z, 8)));
    chair.position.set(Math.sin(angle) * 0.53, 0, Math.cos(angle) * 0.53);
    chair.rotation.y = angle + Math.PI;
    group.add(chair);
  });

  // The coloured ring on the floor tells the state of the table
  const ring = new Mesh(new RingGeometry(0.76, 0.84, 56).rotateX(-Math.PI / 2), glow('#34d399', 0.95));
  ring.material.depthWrite = false;
  ring.position.y = 0.012;
  return { group, ring, top: top + 0.025 };
}

export function guests(m, seats, seed) {
  const party = new Group();
  seats.forEach((angle, i) => {
    const guest = person(m, { skin: seed + i, shirt: m.shirts[(seed * 3 + i * 2) % m.shirts.length], seated: true });
    guest.position.set(Math.sin(angle) * 0.5, 0, Math.cos(angle) * 0.5);
    guest.rotation.y = angle + Math.PI;
    party.add(guest);
  });
  return party;
}

export function meals(m, seats, top) {
  const set = new Group();
  seats.forEach((angle, i) => {
    const dish = plate(m, i);
    dish.position.set(Math.sin(angle) * 0.2, top, Math.cos(angle) * 0.2);
    set.add(dish);
  });
  return set;
}

export function lamp(m, x, z) {
  const group = new Group();
  group.add(tube(0.008, 0.008, 0.62, m.dark, 0, 0.42, 0, 6));
  group.add(tube(0.045, 0.17, 0.14, m.panel, 0, 0.06, 0, 28));
  group.add(new Mesh(new SphereGeometry(0.075, 18, 12), glow('#fff3c4')));
  group.position.set(x, 1.5, z);
  return group;
}

export function plant(m, x, z, size = 1) {
  const group = new Group();
  group.add(tube(0.13, 0.09, 0.2, m.pot, 0, 0.1, 0, 20));
  [[0, 0.42, 0, 0.17], [0.11, 0.32, 0.04, 0.12], [-0.1, 0.34, 0.05, 0.12], [0.02, 0.33, -0.1, 0.12]].forEach(([px, py, pz, r], i) => {
    group.add(ball(r, i % 2 ? m.leafDark : m.leaf, px, py, pz));
  });
  group.position.set(x, 0, z);
  group.scale.setScalar(size);
  return group;
}

export function stove(m) {
  const group = new Group();
  group.add(box(1.15, 0.46, 0.5, 0.03, m.steel, 0, 0.23, 0), box(1.17, 0.03, 0.52, 0.01, m.dark, 0, 0.47, 0));
  [-0.32, 0, 0.32].forEach((x) => group.add(tube(0.02, 0.02, 0.03, m.amber, x, 0.36, 0.26, 12)));
  group.add(box(1.2, 0.2, 0.46, 0.04, m.steelDark, 0, 1.24, -0.02), box(0.4, 0.4, 0.3, 0.03, m.steel, 0, 1.5, -0.06));
  // A tall pot on the left, a pan on the right
  group.add(tube(0.13, 0.13, 0.17, m.steelDark, -0.3, 0.57, 0));
  const flame = new Mesh(new TorusGeometry(0.12, 0.022, 8, 28).rotateX(Math.PI / 2), glow('#fb923c'));
  flame.position.set(0.28, 0.5, 0);
  const pan = new Group();
  pan.add(tube(0.16, 0.13, 0.05, m.dark, 0, 0, 0), tube(0.13, 0.13, 0.02, m.food, 0, 0.025, 0), limb(v(0, 0, 0.15), v(0, 0.03, 0.36), 0.016, m.dark));
  pan.position.set(0.28, 0.56, 0);
  group.add(flame, pan);
  return { group, flame, pan };
}

export function shelves(m) {
  const group = new Group();
  [-0.46, 0.46].forEach((x) => group.add(box(0.05, 1.2, 0.34, 0.01, m.steelDark, x, 0.6, 0)));
  [0.12, 0.5, 0.88].forEach((y, row) => {
    group.add(box(0.96, 0.04, 0.36, 0.01, m.steel, 0, y, 0));
    [-0.3, 0, 0.3].forEach((x, i) => {
      if ((row + i) % 3 === 0) group.add(tube(0.1, 0.1, 0.22, m.amber, x, y + 0.13, 0.02, 20));
      else if ((row + i) % 3 === 1) group.add(box(0.24, 0.2, 0.24, 0.02, m.crate, x, y + 0.12, 0.02));
      else [[-0.05, 0], [0.05, 0.03], [0, -0.05]].forEach(([dx, dz], n) => group.add(ball(0.07, n ? m.red : m.salad, x + dx, y + 0.09, dz)));
    });
  });
  return group;
}

const TICKET = { late: ['#dc2626', '#ffffff'], soon: ['#fbbf24', '#1e293b'], fresh: ['#e2e8f0', '#1e293b'], done: ['#34d399', '#064e3b'] };

// The screen on the kitchen wall. It shows open orders ('orders', '1,3'), timers ('timers', 'Table 4,12,Cooking,late;…')
// or the menu ('menu', 'Naan,1;…', where 0 means sold out). Painted twice as large, to stay sharp close up.
export function kitchenScreen(font) {
  const { texture, write } = screen(840, 480, (ctx, view, data) => {
    const card = (x, y, width, height, color, radius = 12) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, width, height, radius);
      ctx.fill();
    };
    const label = (text, x, y, size, color, room) => {
      ctx.fillStyle = color;
      ctx.font = `700 ${size}px ${font}`;
      ctx.fillText(text, x, y, room);
    };
    const list = data ? data.split(view === 'orders' ? ',' : ';') : [];
    ctx.save();
    ctx.scale(2, 2);
    card(0, 0, 420, 240, '#0f172a', 18);
    ctx.textAlign = 'center';
    if (view === 'timers') {
      list.forEach((ticket, i) => {
        const [name, minutes, status, state] = ticket.split(',');
        const x = 18 + i * 132;
        const [color, ink] = TICKET[state];
        card(x, 22, 120, 196, color);
        label(name, x + 60, 54, 25, ink, 108);
        label(minutes, x + 60, 122, 62, ink);
        label('min', x + 60, 148, 22, ink);
        card(x + 8, 168, 104, 40, 'rgba(255, 255, 255, 0.9)', 20);
        label(status, x + 60, 196, 23, '#0f172a', 92);
      });
    } else if (view === 'menu') {
      list.forEach((dish, i) => {
        const [name, on] = dish.split(',');
        const y = 18 + i * 70;
        card(16, y, 388, 62, on === '1' ? '#ffffff' : '#fecdd3');
        ctx.textAlign = 'left';
        label(name, 32, y + 41, 29, on === '1' ? '#0f172a' : '#881337', 210);
        ctx.textAlign = 'center';
        card(264, y + 11, 128, 40, on === '1' ? '#d1fae5' : '#be123c', 20);
        label(on === '1' ? 'On menu' : 'Sold out', 328, y + 39, 23, on === '1' ? '#065f46' : '#ffffff', 112);
      });
    } else {
      if (!list.length) label('All served', 210, 136, 44, '#a7f3d0');
      list.slice(0, 3).forEach((number, i) => {
        card(18 + i * 132, 22, 120, 196, i ? '#fef3c7' : '#fbbf24');
        label(`T${number}`, 78 + i * 132, 96, 60, '#1e293b');
        ctx.fillStyle = 'rgba(30, 41, 59, 0.35)';
        [126, 152, 178].forEach((y, n) => ctx.fillRect(38 + i * 132, y, n === 2 ? 48 : 80, 10));
      });
    }
    ctx.restore();
  });
  return { texture, write };
}

// The drinks bar inside the kitchen
export function drinksBar(m) {
  const group = new Group();
  group.add(box(1.36, 0.44, 0.32, 0.02, m.steel, 0, 0.22, 0), box(1.42, 0.04, 0.38, 0.01, m.wood, 0, 0.46, 0));
  [[-0.52, m.orange], [-0.36, m.red], [-0.2, m.salad]].forEach(([x, juice]) => {
    group.add(tube(0.05, 0.038, 0.13, juice, x, 0.545, 0.04, 16), tube(0.007, 0.007, 0.13, m.white, x + 0.015, 0.64, 0.04, 6));
  });
  // Blender and fruit
  group.add(tube(0.075, 0.09, 0.1, m.dark, 0.14, 0.53, 0, 18), tube(0.08, 0.06, 0.18, m.amber, 0.14, 0.67, 0, 18), tube(0.06, 0.08, 0.03, m.dark, 0.14, 0.775, 0, 18));
  group.add(box(0.36, 0.06, 0.24, 0.02, m.crate, 0.48, 0.51, 0));
  [[0.38, -0.04, m.orange], [0.5, 0.04, m.orange], [0.58, -0.05, m.salad], [0.46, -0.06, m.red]].forEach(([x, z, fruit]) => group.add(ball(0.062, fruit, x, 0.58, z)));
  return group;
}

export function counterScreen(font) {
  return screen(420, 270, (ctx, title, amount, due) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(0, 0, 420, 270, 16);
    ctx.fill();
    ctx.fillStyle = due ? '#e11d48' : '#007a55';
    ctx.beginPath();
    ctx.roundRect(0, 0, 420, 78, [16, 16, 0, 0]);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 40px ${font}`;
    ctx.fillText(title, 210, 54);
    ctx.fillStyle = '#0f172a';
    ctx.font = `700 70px ${font}`;
    ctx.fillText(amount, 210, 182, 380);
  });
}

// The billing counter: the screen turned to the guests, a printer beside it.
export function counter(m, screenTexture) {
  const group = new Group();
  group.add(box(1.7, 0.5, 0.52, 0.04, m.panel, 0, 0.25, 0), box(1.8, 0.06, 0.62, 0.02, m.wood, 0, 0.53, 0));
  [-0.55, 0, 0.55].forEach((x) => group.add(box(0.44, 0.32, 0.02, 0.01, m.green, x, 0.25, 0.262)));
  const monitor = new Group();
  monitor.add(box(0.66, 0.44, 0.05, 0.02, m.dark), picture(0.6, 0.385, screenTexture, 0, 0, 0.027));
  monitor.position.set(-0.3, 0.86, 0.05);
  monitor.rotation.x = -0.12;
  group.add(monitor, tube(0.03, 0.05, 0.12, m.dark, -0.3, 0.61, 0.02, 14));
  group.add(box(0.26, 0.17, 0.24, 0.03, m.dark, 0.5, 0.64, 0.04));
  const receipt = new Group();
  receipt.add(box(0.17, 0.34, 0.008, 0.003, m.paper, 0, 0.17, 0));
  [0.24, 0.19, 0.14].forEach((y) => receipt.add(box(0.11, 0.012, 0.01, 0.002, m.steelDark, 0, y, 0.002)));
  receipt.position.set(0.5, 0.71, 0.05);
  receipt.rotation.x = -0.12;
  group.add(receipt);
  return { group, monitor, receipt };
}

// Rider and scooter, driving towards -x.
export function scooter(m) {
  const group = new Group();
  [-0.36, 0.34].forEach((x) => {
    const wheel = tube(0.13, 0.13, 0.08, m.dark, x, 0.13, 0, 24);
    wheel.rotation.x = Math.PI / 2;
    const cap = tube(0.06, 0.06, 0.09, m.steel, x, 0.13, 0, 18);
    cap.rotation.x = Math.PI / 2;
    group.add(wheel, cap);
  });
  group.add(box(0.5, 0.07, 0.2, 0.03, m.orange, -0.04, 0.2, 0), box(0.42, 0.18, 0.2, 0.07, m.orange, 0.22, 0.32, 0), box(0.34, 0.06, 0.18, 0.03, m.dark, 0.16, 0.44, 0));
  group.add(limb(v(-0.34, 0.16, 0), v(-0.24, 0.58, 0), 0.032, m.orange), limb(v(-0.24, 0.58, -0.15), v(-0.24, 0.58, 0.15), 0.016, m.dark));
  group.add(ball(0.045, m.amber, -0.31, 0.5, 0));
  const bag = box(0.3, 0.3, 0.3, 0.03, m.green, 0.4, 0.62, 0);
  // The rider sits and holds the handlebar
  const skin = m.skins[1];
  group.add(tube(0.1, 0.12, 0.3, m.dark, 0.06, 0.6, 0, 20), ball(0.11, skin, 0.03, 0.86, 0), ball(0.135, m.orange, 0.045, 0.9, 0));
  [-0.12, 0.12].forEach((z) => {
    group.add(limb(v(0.04, 0.7, z), v(-0.2, 0.6, z), 0.032, m.dark), limb(v(0.1, 0.46, z * 0.8), v(-0.12, 0.4, z), 0.045, m.steelDark), limb(v(-0.12, 0.4, z), v(-0.1, 0.24, z), 0.04, m.steelDark));
  });
  group.add(bag);
  return { group, bag };
}

export function bubble(font, color) {
  const { texture, write } = screen(520, 120, (ctx, text, tint = color, locked = false) => {
    ctx.font = `700 46px ${font}`;
    const width = Math.min(ctx.measureText(text).width + 100, 512);
    const left = (520 - width) / 2;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(left, 18, width, 84, 42);
    ctx.fill();
    ctx.fillStyle = tint;
    ctx.strokeStyle = tint;
    ctx.beginPath();
    if (locked) {
      // A small padlock in place of the dot
      ctx.roundRect(left + 24, 56, 34, 28, 6);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(left + 41, 54, 10, Math.PI, 0);
      ctx.stroke();
    } else {
      ctx.arc(left + 42, 60, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, left + 68, 63, width - 90);
  });
  const sprite = new Sprite(new SpriteMaterial({ map: texture, transparent: true, depthTest: false, toneMapped: false }));
  sprite.renderOrder = 10;
  return { sprite, write };
}

// A coloured patch on the floor that marks a dining area
export function patch(width, depth, color) {
  const mesh = new Mesh(new PlaneGeometry(width, depth).rotateX(-Math.PI / 2), glow(color, 0));
  mesh.material.transparent = true;
  mesh.material.depthWrite = false;
  mesh.position.y = 0.009;
  return mesh;
}
