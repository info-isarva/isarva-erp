import {
  Color,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Shape,
} from 'three';
import { createBaker, createStage, ease, paintedTexture, sceneFont } from '../scene3d/stage3d';
import { ball, box, bubble, createMaterials, person, picture, tube } from '../restaurant/scene/restaurantParts';

// The 3D bank: one day passes in 18 seconds. The branch closes in the evening, the ATM and the phone go on.
// This file is loaded on demand: three.js must stay out of the first page load.

const ROUND = 18;
const OPENS = 9;
const CLOSES = 17;
const HOUR = ROUND / 24;
const CLOSED_AT = (CLOSES - OPENS) * HOUR;

// Times in seconds
// The first picture, also used as the still one: a customer is about to walk in
const START = 0.6;
const DUSK = [CLOSED_AT, CLOSED_AT + 1.6];
const DAWN = [15.2, 16.8];
// The first customer sets off just before the branch opens, so the time starts below zero
const VISIT = { come: [-2, 1.6], leave: [3.3, 6.9] };
const DOORS = [[0.4, 0.9, 1.5, 2], [2.9, 3.4, 4.2, 4.7]]; // starts to open, open, starts to close, closed
const CASH = { come: [7.4, 9.2], done: 9.7, leave: [11.6, 15] };
const PAID = [10.6, 14.4];

const ATM = [2.35, 0.55];
const PHONE = [-2.35, 0.75];
const ATM_TURN = -0.22;

// Where people walk: they come in and go out at the edges of the picture
const STREET = 2.1;
const EDGE = 4.1;
const HALL = [0, -0.9];
const atAtm = (away) => [ATM[0] + Math.sin(ATM_TURN) * away, ATM[1] + Math.cos(ATM_TURN) * away];
const ROUTES = {
  goIn: [[EDGE, STREET], [0, STREET], HALL],
  goOut: [HALL, [0, STREET], [-EDGE, STREET]],
  toAtm: [[EDGE, STREET], atAtm(1.58), atAtm(0.8)],
  fromAtm: [atAtm(0.8), atAtm(1.58), [-EDGE, STREET]],
};
const STEP_EDGES = [1.02, 0.86, 0.7];

const part = (value, [from, to]) => MathUtils.clamp((value - from) / (to - from), 0, 1);
const smooth = (t) => t * t * (3 - 2 * t);
// Height of the floor: the three steps in front of the door
const floorAt = (z) => STEP_EDGES.reduce((height, edge) => height + 0.12 * smooth(part(-z, [-edge - 0.07, -edge + 0.05])), 0);
const lengthOf = (route) => route.slice(1).reduce((sum, [x, z], i) => sum + Math.hypot(x - route[i][0], z - route[i][1]), 0);

function pointOn(route, distance) {
  let left = Math.max(distance, 0);
  for (let i = 1; i < route.length; i += 1) {
    const [fromX, fromZ] = route[i - 1];
    const [toX, toZ] = route[i];
    const length = Math.hypot(toX - fromX, toZ - fromZ);
    if (left <= length || i === route.length - 1) {
      const t = Math.min(left / length, 1);
      return [MathUtils.lerp(fromX, toX, t), MathUtils.lerp(fromZ, toZ, t)];
    }
    left -= length;
  }
  return route[0];
}

const standard = (color, roughness = 0.6) => new MeshStandardMaterial({ color, roughness });
// Lit from inside: it does not get darker at night
const bright = (color) => new MeshBasicMaterial({ color, toneMapped: false });

function board(width, height, draw) {
  const { texture, paint } = paintedTexture(width, height, draw);
  let shown = null;
  return {
    texture,
    write(...args) {
      const now = args.join('|');
      if (now === shown) return;
      shown = now;
      paint(...args);
    },
  };
}

const plate = (font, size) => (ctx, text, back, ink) => {
  const { width, height } = ctx.canvas;
  ctx.fillStyle = back;
  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, height * 0.22);
  ctx.fill();
  ctx.fillStyle = ink;
  ctx.font = `700 ${size}px ${font}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height * 0.54);
};

function buildBranch(m, font) {
  const branch = new Group();
  // Steps
  [[3.7, 0, 0.62], [3.5, 0.12, 0.46], [3.3, 0.24, 0.3]].forEach(([width, y, front]) => {
    branch.add(box(width, 0.12, 1.7 + front, 0.02, m.stone, 0, y + 0.06, front / 2));
  });
  // Hall, with its wall set back behind the columns
  // It is hollow behind the door, so a customer really walks in
  [-0.925, 0.925].forEach((x) => branch.add(box(1.15, 1.5, 1.2, 0.03, m.wall, x, 1.1, -0.2)));
  branch.add(box(0.74, 0.42, 1.2, 0.02, m.wall, 0, 1.64, -0.2), box(0.74, 1.2, 0.05, 0.01, m.inside, 0, 0.93, -0.76));
  [-0.98, 0.98].forEach((x) => {
    branch.add(box(0.56, 0.86, 0.05, 0.02, m.trim, x, 1.06, 0.41), box(0.46, 0.76, 0.05, 0.02, m.window, x, 1.06, 0.425));
    branch.add(box(0.03, 0.76, 0.03, 0.01, m.trim, x, 1.06, 0.45), box(0.46, 0.03, 0.03, 0.01, m.trim, x, 1.12, 0.45));
  });
  branch.add(box(0.06, 1.16, 0.05, 0.02, m.trim, -0.38, 0.94, 0.41), box(0.06, 1.16, 0.05, 0.02, m.trim, 0.38, 0.94, 0.41), box(0.82, 0.08, 0.05, 0.02, m.trim, 0, 1.48, 0.41));
  // Two doors that swing into the hall
  const doors = [1, -1].map((side) => {
    const door = new Group();
    door.add(box(0.345, 1.08, 0.05, 0.015, m.door, side * 0.175, 0.9, 0), box(0.025, 0.2, 0.03, 0.01, m.gold, side * 0.3, 0.86, 0.035));
    door.position.set(side * -0.35, 0, 0.425);
    branch.add(door);
    return door;
  });
  [-1.42, -0.52, 0.52, 1.42].forEach((x) => {
    branch.add(tube(0.115, 0.135, 1.34, m.column, x, 1.09, 0.68, 24));
    branch.add(box(0.34, 0.08, 0.34, 0.02, m.column, x, 0.4, 0.68), box(0.34, 0.09, 0.34, 0.02, m.column, x, 1.79, 0.68));
  });
  // Roof
  branch.add(box(3.42, 0.3, 1.86, 0.03, m.column, 0, 1.98, 0.06));
  const gable = new Shape();
  gable.moveTo(-1.78, 0);
  gable.lineTo(1.78, 0);
  gable.lineTo(0, 0.86);
  gable.closePath();
  const roof = new Mesh(new ExtrudeGeometry(gable, { depth: 1.94, bevelEnabled: false }), m.roof);
  roof.position.set(0, 2.13, -0.92);
  const face = new Mesh(new ExtrudeGeometry(gable, { depth: 0.04, bevelEnabled: false }), m.column);
  face.scale.set(0.84, 0.84, 1);
  face.position.set(0, 2.18, 1.01);
  branch.add(roof, face);

  const name = board(512, 72, plate(font, 52));
  name.write('BANK', '#1d4ed8', '#ffffff');
  branch.add(picture(1.7, 0.24, name.texture, 0, 1.98, 1));

  // The clock shows how the day passes
  const clock = new Group();
  const dial = new Mesh(new CylinderGeometry(0.25, 0.25, 0.05, 40).rotateX(Math.PI / 2), m.dial);
  const ring = new Mesh(new CylinderGeometry(0.29, 0.29, 0.04, 40).rotateX(Math.PI / 2), m.gold);
  clock.add(ring, dial);
  for (let i = 0; i < 12; i += 1) {
    const angle = (i * Math.PI) / 6;
    clock.add(ball(i % 3 ? 0.011 : 0.02, m.navy, Math.sin(angle) * 0.205, Math.cos(angle) * 0.205, 0.028));
  }
  const hand = (length, width, z) => {
    const pin = new Group();
    pin.add(box(width, length, 0.012, 0.004, m.navy, 0, length / 2, z));
    clock.add(pin);
    return pin;
  };
  const hours = hand(0.12, 0.034, 0.036);
  const minutes = hand(0.18, 0.022, 0.048);
  clock.position.set(0, 2.47, 1.07);
  branch.add(clock);

  const notice = board(200, 80, plate(font, 40));
  branch.add(picture(0.4, 0.16, notice.texture, 0, 1.61, 0.44));
  return { branch, doors, hours, minutes, notice };
}

function buildAtm(m, font) {
  const atm = new Group();
  atm.add(box(0.98, 0.08, 0.9, 0.03, m.stone, 0, 0.04, 0.05));
  atm.add(box(0.8, 1.42, 0.5, 0.06, m.blue, 0, 0.78, -0.1), box(0.62, 0.72, 0.05, 0.03, m.trim, 0, 0.78, 0.15));
  atm.add(box(0.44, 0.06, 0.2, 0.02, m.steel, 0, 0.56, 0.24), box(0.34, 0.03, 0.03, 0.01, m.navy, 0, 0.47, 0.18));
  atm.add(box(1.02, 0.09, 0.86, 0.03, m.navyBlue, 0, 1.54, 0.04));
  const screen = board(256, 192, plate(font, 44));
  atm.add(picture(0.42, 0.31, screen.texture, 0, 0.88, 0.18));
  const name = board(256, 88, plate(font, 62));
  name.write('ATM', '#fbbf24', '#1e3a8a');
  atm.add(picture(0.62, 0.21, name.texture, 0, 1.31, 0.16));
  const note = box(0.26, 0.012, 0.16, 0.004, m.note, 0, 0.47, 0.2);
  atm.add(note);
  return { atm, screen, note };
}

function buildPhone(m, font) {
  const phone = new Group();
  const body = new Group();
  body.add(box(1, 1.86, 0.12, 0.05, m.navyBlue));
  const screen = board(320, 620, (ctx, paid) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(0, 0, 320, 620, 34);
    ctx.fill();
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.roundRect(0, 0, 320, 170, [34, 34, 0, 0]);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 44px ${font}`;
    ctx.fillText('My Bank', 160, 96);
    if (paid) {
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(160, 330, 74, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 17;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(126, 332);
      ctx.lineTo(151, 357);
      ctx.lineTo(196, 306);
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.fillText('Paid', 160, 468);
      return;
    }
    [['Accounts', '#dbeafe'], ['Transfer', '#d1fae5'], ['Pay bills', '#fef3c7']].forEach(([text, back], i) => {
      ctx.fillStyle = back;
      ctx.beginPath();
      ctx.roundRect(28, 204 + i * 130, 264, 106, 22);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = `700 42px ${font}`;
      ctx.fillText(text, 160, 260 + i * 130);
    });
  });
  body.add(picture(0.89, 1.73, screen.texture, 0, 0, 0.065));
  body.position.y = 1.1;
  body.rotation.x = -0.12;
  phone.add(body, box(1.16, 0.16, 0.56, 0.05, m.stone, 0, 0.08, 0));
  return { phone, screen };
}

function buildLamp(m) {
  const lamp = new Group();
  lamp.add(tube(0.03, 0.045, 1.2, m.navyBlue, 0, 0.6, 0, 12), ball(0.12, m.lamp, 0, 1.28, 0), tube(0.02, 0.13, 0.08, m.navyBlue, 0, 1.4, 0, 16));
  return lamp;
}

function buildTree(m, x, z, size) {
  const tree = new Group();
  tree.add(tube(0.045, 0.06, 0.3, m.trunk, 0, 0.15, 0, 10), ball(0.26, m.leaf, 0, 0.52, 0), ball(0.18, m.leaf, 0.1, 0.76, 0.02));
  tree.position.set(x, 0, z);
  tree.scale.setScalar(size);
  return tree;
}

// A person whose legs swing from the hips
function buildWalker(m, look) {
  const figure = person(m, look);
  const legs = figure.children.slice(0, 2).map((leg) => {
    const hip = new Group();
    hip.position.y = 0.28;
    leg.position.y -= 0.28;
    hip.add(leg);
    figure.add(hip);
    return hip;
  });
  return { figure, legs };
}

/** Draws the bank inside `container`. Throws when the browser has no WebGL. Reports 'day' and 'night' through `onEvent`. */
export function createBankBranch(container, { still = false, onEvent } = {}) {
  const font = sceneFont();
  const m = {
    ...createMaterials(),
    ground: standard('#4b9a6d', 0.95),
    path: standard('#e6d9bf', 0.95),
    stone: standard('#b9c2d3', 0.9),
    wall: standard('#e9c98f', 0.9),
    column: standard('#f6ead2', 0.8),
    trim: standard('#ffffff', 0.6),
    roof: standard('#1d56c0', 0.7),
    blue: standard('#2563eb', 0.4),
    navyBlue: standard('#1e40af', 0.45),
    navy: standard('#1e3a8a', 0.5),
    door: standard('#8a5a2b', 0.6),
    gold: standard('#fbbf24', 0.35),
    trunk: standard('#92602f', 0.8),
    note: standard('#34d399', 0.6),
    inside: bright('#ffe3a6'),
    window: bright('#a5d3f5'),
    lamp: bright('#e2e8f0'),
    dial: bright('#ffffff'),
    sun: bright('#fbbf24'),
    moon: bright('#fef9e7'),
    crater: bright('#ece3c8'),
  };
  const glass = { day: new Color('#a5d3f5'), night: new Color('#ffd36b') };
  const bulb = { day: new Color('#e2e8f0'), night: new Color('#ffe08a') };

  const town = new Group();
  town.add(box(16, 0.24, 9, 0.1, m.ground, 0, -0.12, 2), box(16, 0.03, 0.9, 0.01, m.path, 0, 0.005, 2.1), box(1.5, 0.03, 0.8, 0.01, m.path, 0, 0.004, 1.35));

  const { branch, doors, hours, minutes, notice } = buildBranch(m, font);
  branch.position.z = -0.45;
  const { atm, screen: atmScreen, note } = buildAtm(m, font);
  atm.position.set(ATM[0], 0, ATM[1]);
  atm.rotation.y = ATM_TURN;
  const { phone, screen: phoneScreen } = buildPhone(m, font);
  phone.position.set(PHONE[0], 0, PHONE[1]);
  phone.rotation.y = 0.22;

  const visitor = buildWalker(m, { skin: 1, shirt: m.shirts[0] });
  const night = buildWalker(m, { skin: 0, shirt: m.shirts[2] });
  const lamps = [-1.35, 1.35].map((x) => {
    const lamp = buildLamp(m);
    lamp.position.set(x, 0, 1.32);
    return lamp;
  });
  const trees = [[-2.85, -0.75, 1.1], [2.85, -0.75, 1], [-2.25, -1.2, 0.8], [2.2, -1.2, 0.85]].map((spot) => buildTree(m, ...spot));
  town.add(branch, atm, phone, visitor.figure, night.figure, ...lamps, ...trees);

  const labels = { branch: bubble(font, '#059669'), atm: bubble(font, '#2563eb'), phone: bubble(font, '#2563eb') };
  labels.branch.sprite.position.set(0, 3.42, 0.6);
  labels.atm.sprite.position.set(ATM[0] - 0.25, 2, ATM[1]);
  labels.phone.sprite.position.set(PHONE[0] + 0.25, 2.42, PHONE[1]);
  labels.atm.write('Cash at night');
  labels.phone.write('Bill paid at night');
  Object.values(labels).forEach(({ sprite }) => town.add(sprite));

  const bake = createBaker({ blend: true });
  [hours, minutes, ...doors, ...visitor.legs, ...night.legs].forEach((item) => bake(item));
  [visitor, night].forEach(({ figure, legs }) => bake(figure, legs));
  bake(branch, [hours, minutes, ...doors]);
  bake(atm, [note]);
  bake(phone);
  bake(town, [branch, atm, phone, visitor.figure, night.figure]);

  // Sun and moon travel on one big circle behind the bank
  const sky = new Group();
  const sun = ball(0.42, m.sun);
  const moon = new Group();
  moon.add(ball(0.36, m.moon), ball(0.08, m.crater, 0.12, 0.1, 0.3), ball(0.055, m.crater, -0.12, -0.05, 0.32), ball(0.045, m.crater, 0.05, -0.17, 0.3));
  sky.add(sun, moon);

  let labelSize = 1;
  let sway = 0;
  let dark = null;
  let lights = [];

  const show = ({ sprite }, amount) => {
    sprite.visible = amount > 0.02;
    sprite.material.opacity = amount;
    const size = (0.7 + 0.3 * amount) * labelSize;
    sprite.scale.set(2.05 * size, 0.473 * size, 1);
  };
  // Walks along a route; the figure turns with the way it goes
  const walk = ({ figure, legs }, route, progress) => {
    const length = lengthOf(route);
    const distance = progress * length;
    const [x, z] = pointOn(route, distance);
    const [backX, backZ] = pointOn(route, distance - 0.2);
    const [nextX, nextZ] = pointOn(route, distance + 0.2);
    const moving = progress > 0 && progress < 1;
    const stride = moving ? Math.sin(distance * 7.5) : 0;
    figure.position.set(x, 0.02 + floorAt(z) + Math.abs(stride) * 0.025, z);
    figure.rotation.y = Math.atan2(nextX - backX, nextZ - backZ);
    legs[0].rotation.x = stride * 0.6;
    legs[1].rotation.x = -stride * 0.6;
  };

  const update = (dt, time) => {
    const at = still ? START : (time + START) % ROUND;
    const hour = (OPENS + at / HOUR) % 24;
    const open = at < CLOSED_AT;
    const shade = smooth(part(at, DUSK)) * (1 - smooth(part(at, DAWN)));

    if (shade > 0.5 !== dark) {
      dark = shade > 0.5;
      onEvent?.(dark ? 'night' : 'day');
    }
    lights.forEach(({ light, full }) => { light.intensity = full * (1 - shade * 0.5); });
    stage.scene.environmentIntensity = 0.75 - shade * 0.3;
    m.window.color.lerpColors(glass.day, glass.night, shade);
    m.lamp.color.lerpColors(bulb.day, bulb.night, shade);

    // Noon is the top of the circle
    const turn = ((hour - 12) / 24) * Math.PI * 2;
    sun.position.set(Math.sin(turn) * 2.9, Math.cos(turn) * 3.6 + 1.05, -3);
    moon.position.set(-Math.sin(turn) * 2.9, -Math.cos(turn) * 3.6 + 1.05, -3);
    sun.visible = sun.position.y > -0.6;
    moon.visible = moon.position.y > -0.6;

    hours.rotation.z = -((hour % 12) / 12) * Math.PI * 2;
    minutes.rotation.z = -(hour % 1) * Math.PI * 2;
    notice.write(open ? 'OPEN' : 'CLOSED', open ? '#059669' : '#e11d48', '#ffffff');
    labels.branch.write(open ? 'Branch open' : 'Branch closed', open ? '#059669' : '#e11d48');
    show(labels.branch, 1);

    // Daytime: a customer walks in through the doors, and later comes out and goes on
    const day = at > ROUND + VISIT.come[0] ? at - ROUND : at;
    const leaving = day > DOORS[1][0];
    walk(visitor, leaving ? ROUTES.goOut : ROUTES.goIn, part(day, leaving ? VISIT.leave : VISIT.come));
    // Out of sight only while the doors are closed
    visitor.figure.visible = day < DOORS[0][3] || (leaving && day < VISIT.leave[1]);
    const swing = Math.max(...DOORS.map(([from, opened, closing, closed]) => smooth(part(day, [from, opened])) * (1 - smooth(part(day, [closing, closed])))));
    doors[0].rotation.y = swing * 1.4;
    doors[1].rotation.y = -swing * 1.4;

    // Night: another customer takes cash from the ATM, turns round and goes on
    const go = part(at, CASH.leave);
    walk(night, go > 0 ? ROUTES.fromAtm : ROUTES.toAtm, go > 0 ? go : part(at, CASH.come));
    if (go === 0) night.figure.rotation.y -= smooth(part(at, [CASH.leave[0] - 0.45, CASH.leave[0]])) * Math.PI;
    night.figure.visible = at > CASH.come[0] && at < CASH.leave[1];
    const cash = smooth(part(at, [CASH.done, CASH.done + 0.5]));
    note.visible = cash > 0 && go === 0;
    note.position.z = 0.12 + cash * 0.16;
    atmScreen.write(cash > 0 && go === 0 ? 'Take cash' : 'Welcome', cash > 0 && go === 0 ? '#d1fae5' : '#dbeafe', '#1e3a8a');
    show(labels.atm, Math.min(part(at, [CASH.done, CASH.done + 0.4]), 1 - part(at, [12.4, 12.8])));

    // Night: a payment on the phone
    const paid = at > PAID[0] && at < PAID[1];
    phoneScreen.write(paid);
    show(labels.phone, Math.min(part(at, [PAID[0], PAID[0] + 0.4]), 1 - part(at, [PAID[1] - 0.4, PAID[1]])));
    phone.position.y = Math.sin(part(at, [PAID[0], PAID[0] + 0.45]) * Math.PI) * 0.12;

    sway = ease(sway, stage.pointer.seen ? stage.pointer.x * 0.13 : Math.sin(time * 0.4) * 0.05, 4, dt);
    town.rotation.y = still ? 0 : sway;
  };

  const stage = createStage(container, {
    still,
    view: { fov: 24, distance: 15, height: 5, lookY: 2 },
    update,
    onRest() {
      still = true;
    },
    resize({ width, half }) {
      const size = Math.min(half / 3.55, 1);
      town.scale.setScalar(size);
      // Labels keep a readable size on small screens
      labelSize = MathUtils.clamp(430 / width, 1, 1.25);
    },
  });
  lights = stage.scene.children.filter((item) => item.isLight).map((light) => ({ light, full: light.intensity }));
  stage.scene.add(sky, town);
  // Everything in place before the first picture is drawn
  update(0, 0);
  stage.open();

  return { setRunning: stage.setRunning, dispose: stage.dispose };
}
