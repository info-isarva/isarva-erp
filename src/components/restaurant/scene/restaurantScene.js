import { Color, Group, MathUtils, PointLight, Vector3 } from 'three';
import { createBaker, createStage, ease, loadMark, paintedTexture, sceneFont } from '../../scene3d/stage3d';
import {
  ball, box, bubble, counter, counterScreen, createMaterials, drinksBar, glow, guests, kitchenScreen, lamp, meals, patch, person, picture, plant, plate, scooter, shelves,
  stove, table, tileFloor, tube, woodFloor,
} from './restaurantParts';

// A small 3D restaurant with the roof off. Every table lives through the same evening, one after another:
// guests sit down, the order goes to the kitchen, the waiter brings the food, the bill is printed, the table is free again.

// Seconds between two tables, and what happens at which second of a table's round
const GAP = 6;
const SEAT = 0;
const ORDER = 1.4;
const COOKED = 3.6;
const CARRY = 5;
const SERVED = 7.2;
const BACK = [7.8, 10];
const BILL = 23;
const PAID = 26.5;
const LEAVE = 27.5;

const FREE = new Color('#34d399');
const DINING = new Color('#fbbf24');
const PAYING = new Color('#fb7185');

const Q = Math.PI / 2;
const TABLES = [
  { at: [-3.2, -1.6], round: true, seats: [-Q, Q], bill: 1 },
  { at: [-1.35, -1.6], round: false, seats: [0, Q, -Q], bill: 1.7 },
  { at: [-3.2, 0.1], round: false, seats: [0, Q, 2 * Q, -Q], bill: 2.3 },
  { at: [-1.35, 0.1], round: true, seats: [0, Q, 2 * Q, -Q], bill: 2.6 },
  { at: [-3.2, 1.8], round: true, seats: [Q, 2 * Q, -Q], bill: 1.9 },
  { at: [-1.35, 1.8], round: false, seats: [Q, -Q], bill: 1.2 },
];
const ROUND = GAP * TABLES.length;
// The order in which the tables are served
const TURN = [0, 3, 4, 1, 5, 2];

// Where the visitor looks from at every stop of the tour
const FLOOR = new Vector3(-2.28, 0.3, 0.1);
const VIEWS = {
  open: { focus: new Vector3(0, 0.3, 0.45), zoom: 1, turn: -0.62 },
  areas: { focus: FLOOR, zoom: 1.55, turn: -0.4 },
  status: { focus: FLOOR, zoom: 1.6, turn: -0.72 },
  lock: { focus: FLOOR, zoom: 1.9, turn: -0.5 },
  stations: { focus: new Vector3(1.75, 0.55, -1.4), zoom: 2.6, turn: -0.3 },
  timers: { focus: new Vector3(1.25, 0.95, -2.2), zoom: 3.7, turn: -0.1 },
  soldout: { focus: new Vector3(1.45, 0.9, -1.9), zoom: 3, turn: -0.24 },
};

// Where the dishes of an order go: [width, depth, x, z] of the coloured floor and the place of the name
const STATIONS = [
  { name: 'Kitchen', color: '#ea580c', floor: [1.62, 0.62, 2.05, -1.72], at: [2.15, 1.72, -2.1] },
  { name: 'Bar', color: '#0d9488', floor: [1.62, 0.44, 2.1, -1.02], at: [2.3, 1.12, -0.7] },
  { name: 'Expo', color: '#7c3aed', floor: [0.62, 2.1, 0.62, -1.5], at: [0.95, 0.95, -1.05] },
];

// The orders on the kitchen screen while the timers are explained: name and minutes since it came in
const TICKETS = [['Table 4', 9], ['Table 1', 3], ['Takeaway', 0], ['Table 6', 0]];
const DISHES = { IN: ['Butter chicken', 'Paneer tikka', 'Naan'], SA: ['Chicken kabsa', 'Chicken mandi', 'Hummus'] };

// What the screen shows `t` seconds into the round of nine: the oldest order turns red, is marked done and leaves
function ticketsAt(t) {
  const gone = t > 7.4;
  return TICKETS.slice(gone ? 1 : 0, gone ? 4 : 3)
    .map(([name, start], i) => {
      const minutes = start + Math.floor(Math.min(t, 6) / 1.2);
      if (!gone && i === 0 && t > 5.4) return [name, minutes, 'Done', 'done'];
      const state = minutes > 11 ? 'late' : minutes > 5 ? 'soon' : 'fresh';
      return [name, name === 'Table 6' ? 0 : minutes, minutes < 2 || name === 'Table 6' ? 'New' : 'Cooking', name === 'Table 6' ? 'fresh' : state];
    })
    .join(';');
}

const AREAS = [
  { name: 'Family', color: '#0d9488', z: -1.6 },
  { name: 'Main Hall', color: '#3b82f6', z: 0.1 },
  { name: 'VIP', color: '#8b5cf6', z: 1.8 },
];

const STATUS = { free: ['Free', '#10b981'], dining: ['Occupied', '#f59e0b'], paying: ['Billing', '#f43f5e'] };

// A colleague tries to open a table that is in use, at these seconds of the table's round
const TRY = [10.2, 15.8];

// Strength of the warm light over the dining room
const GLOW = 9;

const PASS = [0.62, -1.3];
const RIDE = 18;

const MONEY = {
  IN: { unit: 640, app: ['Swiggy order', 'Zomato order'], format: (n) => `₹${n.toLocaleString('en-IN')}` },
  SA: { unit: 72, app: ['HungerStation order', 'Jahez order'], format: (n) => `SAR ${n.toLocaleString('en-US')}` },
};

const part = (value, from, to) => MathUtils.clamp((value - from) / (to - from), 0, 1);
const smooth = (t) => t * t * (3 - 2 * t);
const pop = (t) => (t <= 0 ? 0 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2);
const size = (n) => Math.max(n, 0.001);

// The way from the pass to a table, around the furniture
function wayTo([x, z]) {
  const points = x < -2
    ? [PASS, [-0.35, z > 1 ? 0.95 : -0.75], [-2.28, z > 1 ? 0.95 : -0.75], [-2.28, z]]
    : [PASS, [-0.35, -0.9], [-0.35, z]];
  const steps = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  const length = steps.reduce((a, b) => a + b, 0);
  return (t) => {
    let left = t * length;
    let i = 0;
    while (i < steps.length - 1 && left > steps[i]) {
      left -= steps[i];
      i += 1;
    }
    const share = steps[i] ? Math.min(left / steps[i], 1) : 1;
    const [a, b] = [points[i], points[i + 1]];
    return { x: MathUtils.lerp(a[0], b[0], share), z: MathUtils.lerp(a[1], b[1], share), turn: Math.atan2(b[0] - a[0], b[1] - a[1]) };
  };
}

function buildRoom(m) {
  const room = new Group();
  // Ground, floors and the road in front
  room.add(box(9.1, 0.34, 7.5, 0.12, m.base, 0, -0.19, 0.75));
  room.add(box(9.1, 0.03, 1.15, 0.01, m.road, 0, -0.01, 3.72));
  for (let x = -3.9; x < 4.4; x += 1.1) room.add(box(0.5, 0.01, 0.05, 0.003, m.line, x, 0.01, 3.72));
  // Walls: the front and right sides stay open
  room.add(box(8.6, 1.75, 0.12, 0.02, m.wall, 0, 0.87, -2.62), box(0.12, 1.75, 5.2, 0.02, m.wall, -4.28, 0.87, 0));
  room.add(box(5.1, 0.62, 0.03, 0.01, m.panel, -1.72, 0.32, -2.55), box(0.03, 0.62, 5.1, 0.01, m.panel, -4.21, 0.32, 0));
  room.add(box(5.1, 0.05, 0.05, 0.01, m.skirting, -1.72, 0.65, -2.54), box(0.05, 0.05, 5.1, 0.01, m.skirting, -4.2, 0.65, 0));
  room.add(box(8.72, 0.06, 0.2, 0.02, m.skirting, 0, 1.77, -2.62), box(0.2, 0.06, 5.3, 0.02, m.skirting, -4.28, 1.77, 0));
  // Windows on the left wall
  [-1.3, 0.55, 2].forEach((z) => {
    room.add(box(0.05, 0.72, 0.94, 0.01, m.woodDark, -4.21, 1.18, z), box(0.06, 0.6, 0.82, 0.01, m.glass, -4.2, 1.18, z), box(0.07, 0.6, 0.03, 0.005, m.woodDark, -4.2, 1.18, z));
  });
  // Pass between the dining room and the kitchen, low walls around kitchen and store
  room.add(box(0.3, 0.5, 2.1, 0.03, m.panel, 1.1, 0.25, -1.5), box(0.42, 0.05, 2.2, 0.02, m.steel, 1.1, 0.52, -1.5));
  room.add(box(3.1, 0.42, 0.1, 0.02, m.wall, 2.7, 0.21, -0.32), box(3.14, 0.04, 0.16, 0.01, m.skirting, 2.7, 0.44, -0.32));
  room.add(box(0.08, 0.95, 2.2, 0.02, m.wall, 2.98, 0.47, -1.45), box(0.12, 0.04, 2.24, 0.01, m.skirting, 2.98, 0.96, -1.45));
  room.add(plant(m, 0.72, -2.25, 0.95), plant(m, -3.95, 2.35, 1.05), plant(m, 4.02, 2.3, 1.1), plant(m, 0.35, 2.35, 0.9));
  room.add(box(1.1, 0.02, 0.6, 0.01, m.panel, 3, 0.015, 2.25));
  return room;
}

/** Draws the restaurant inside `container`. Throws when the browser has no WebGL. */
export function createRestaurant(container, { still = false, settled = false, country = 'IN' } = {}) {
  const font = sceneFont();
  const money = MONEY[country] || MONEY.IN;
  const m = createMaterials();
  const world = new Group();
  const bake = createBaker({ blend: true });

  const room = buildRoom(m);
  const wood = woodFloor(5.2, 5.2);
  wood.position.set(-1.6, 0.004, 0);
  const tiles = tileFloor(3.2, 2.3);
  tiles.position.set(2.6, 0.004, -1.45);
  const front = woodFloor(3.2, 2.9);
  front.position.set(2.6, 0.003, 1.15);

  const sets = TABLES.map(({ at: [x, z], round, seats }, i) => {
    const { group, ring, top } = table(m, { round, seats });
    const party = guests(m, seats, i);
    const food = meals(m, seats, top);
    [group, party, food, ring].forEach((item) => {
      item.position.x = x;
      item.position.z = z;
    });
    room.add(group);
    bake(party);
    bake(food);
    // Drawn after the coloured areas, so its own colour stays clear
    ring.renderOrder = 2;
    world.add(ring, party, food);
    return { ring, party, food, way: wayTo([x, z]) };
  });

  // Kitchen, with the screen that shows the orders
  const { group: cooker, flame, pan } = stove(m);
  cooker.position.set(2.05, 0, -2.25);
  const chef = person(m, { skin: 2, shirt: m.white, hat: true, apron: true });
  chef.position.set(2.2, 0, -1.68);
  chef.rotation.y = Math.PI;
  const orders = kitchenScreen(font);
  const board = new Group();
  board.add(box(1, 0.6, 0.05, 0.02, m.dark), picture(0.92, 0.526, orders.texture, 0, 0, 0.028));
  board.position.set(1.12, 1.32, -2.5);
  const bar = drinksBar(m);
  bar.position.set(2.1, 0, -0.58);
  const barista = person(m, { skin: 1, shirt: m.shirts[4], apron: true });
  barista.position.set(2.05, 0, -0.95);
  const rack = shelves(m);
  rack.position.set(3.6, 0, -2.3);
  const ready = plate(m, 0);
  ready.position.set(1.08, 0.55, -1.3);
  const steam = [0, 1, 2].map(() => {
    const puff = ball(0.07, glow('#ffffff', 0.35));
    world.add(puff);
    return puff;
  });

  // Billing counter
  const till = counterScreen(font);
  const { group: desk, monitor, receipt } = counter(m, till.texture);
  desk.position.set(2.25, 0, 1.25);
  desk.rotation.y = 0.35;
  const cashier = person(m, { skin: 0, shirt: m.shirts[4] });
  cashier.position.set(2.08, 0, 0.72);
  cashier.rotation.y = 0.35;

  const waiter = person(m, { skin: 3, shirt: m.dark, apron: true, tray: true });
  const carried = plate(m, 0);
  carried.position.set(0, 0.47, 0.27);
  waiter.add(carried);
  const { group: rider, bag } = scooter(m);
  rider.position.z = 3.66;

  const lamps = TABLES.map(({ at: [x, z] }) => lamp(m, x, z));
  world.add(room, wood, tiles, front, cooker, chef, board, bar, barista, rack, ready, desk, cashier, waiter, rider, ...lamps);

  // The Isarva sign on the back wall
  const plaque = new Group();
  plaque.add(box(0.74, 0.74, 0.06, 0.05, m.white));
  const mark = picture(0.56, 0.573, null, 0, 0, 0.034);
  mark.material.opacity = 0;
  plaque.add(mark);
  plaque.position.set(-2.28, 1.24, -2.52);
  world.add(plaque);

  bake(pan);
  bake(cooker, [flame, pan]);
  bake(monitor);
  bake(receipt);
  bake(desk, [monitor, receipt]);
  bake(carried);
  bake(waiter, [carried]);
  bake(bag);
  bake(rider, [bag]);
  [chef, cashier, board, bar, barista, rack, ready, plaque, room, ...lamps].forEach((item) => bake(item));

  const warm = [[-2.28, 0.95]].map(([x, z]) => {
    const light = new PointLight('#ffd08a', GLOW, 8, 1.4);
    light.position.set(x, 1.9, z);
    world.add(light);
    return light;
  });

  const notes = {
    order: bubble(font, '#f59e0b'),
    bill: bubble(font, '#e11d48'),
    app: bubble(font, '#ea580c'),
  };
  notes.order.sprite.position.set(1.9, 2.15, -1.9);
  notes.bill.sprite.position.set(2.1, 1.75, 1.2);
  Object.values(notes).forEach(({ sprite }) => world.add(sprite));
  let noteSize = 1;
  const show = ({ sprite }, amount) => {
    sprite.visible = amount > 0.02;
    sprite.scale.set((1.9 * noteSize * size(amount)) / Math.sqrt(zoom), (0.438 * noteSize * size(amount)) / Math.sqrt(zoom), 1);
  };

  // Only seen at the floor plan stop
  const areas = AREAS.map(({ name, color, z }) => {
    const ground = patch(3.75, 1.56, color);
    ground.position.x = -2.28;
    ground.position.z = z;
    const note = bubble(font, color);
    note.write(name);
    note.sprite.position.set(-2.28, 1.05, z);
    world.add(ground, note.sprite);
    return { ground, note };
  });
  // Only seen at the kitchen stop
  const stations = STATIONS.map(({ name, color, floor: [width, depth, x, z], at }) => {
    const ground = patch(width, depth, color);
    ground.position.x = x;
    ground.position.z = z;
    const note = bubble(font, color);
    note.write(name);
    note.sprite.position.set(...at);
    world.add(ground, note.sprite);
    return { ground, note, amount: 0 };
  });
  const dishes = DISHES[country] || DISHES.IN;
  const finished = bubble(font, '#be123c');
  finished.write(`${dishes[1]} sold out`);
  finished.sprite.position.set(2.15, 1.3, -1.75);
  world.add(finished.sprite);
  const tags = TABLES.map(({ at: [x, z] }) => {
    const note = bubble(font, '#10b981');
    note.sprite.position.set(x, 1.05, z);
    world.add(note.sprite);
    return note;
  });
  const colleague = person(m, { skin: 1, shirt: m.shirts[4], apron: true });
  colleague.rotation.y = Math.atan2(-0.55, -0.65);
  bake(colleague);
  const locked = bubble(font, '#e11d48');
  world.add(colleague, locked.sprite);

  let mood = 'open';
  // When this view was opened: its demonstration starts from the beginning
  let now = 0;
  let since = 0;
  let turn = VIEWS.open.turn;
  let base = VIEWS.open.turn;
  let zoom = 1;
  let fit = 1;
  const middle = VIEWS.open.focus.clone();
  const aim = new Vector3();
  // How far each stop has faded in, from 0 to 1
  const shown = Object.fromEntries(Object.keys(VIEWS).map((name) => [name, name === 'open' ? 1 : 0]));

  const update = (dt, time) => {
    // The still picture shows every state at once
    const clock = still ? 2.3 : time;
    now = clock;
    const settle = still ? 1 : 1 - Math.exp(-3 * dt);
    Object.keys(shown).forEach((name) => {
      shown[name] = MathUtils.lerp(shown[name], name === mood ? 1 : 0, still ? 1 : 1 - Math.exp(-6 * dt));
    });
    let blocked = null;
    const cooking = [];
    let billing = null;
    let ordering = null;
    let walking = null;
    let waiting = false;

    sets.forEach(({ ring, party, food, way }, i) => {
      const at = (clock + TURN[i] * GAP) % ROUND;
      const here = Math.min(pop(part(at, SEAT, 0.7)), 1.2) * (1 - smooth(part(at, LEAVE, LEAVE + 0.6)));
      party.visible = here > 0.02;
      party.scale.setScalar(size(here));
      food.visible = at > SERVED && at < LEAVE;
      food.scale.setScalar(size(pop(part(at, SERVED, SERVED + 0.35))));
      const state = at > LEAVE + 0.4 ? 'free' : at > BILL ? 'paying' : 'dining';
      const colour = { free: FREE, paying: PAYING, dining: DINING }[state];
      ring.material.color.lerp(colour, still ? 1 : 1 - Math.exp(-6 * dt));
      ring.scale.setScalar(at > BILL && at < LEAVE && !still ? 1 + Math.sin(clock * 5) * 0.035 : 1);

      tags[i].write(`${i + 1} ${STATUS[state][0]}`, STATUS[state][1]);
      show(tags[i], shown.status);
      if (at > TRY[0] && at < TRY[1]) blocked = { index: i, at };

      if (at > ORDER && at < CARRY) cooking.push(i + 1);
      if (at > ORDER && at < ORDER + 2.8) ordering = { number: i + 1, at };
      if (at > COOKED && at < CARRY) waiting = true;
      if (at > BILL && at < LEAVE) billing = { number: i + 1, at, amount: Math.round(TABLES[i].bill * money.unit) };
      if (at >= CARRY && at < BACK[1]) walking = { at, way };
    });

    // The colour of one area after the other lights up
    const lit = Math.floor(clock / 1.8) % AREAS.length;
    areas.forEach(({ ground, note }, i) => {
      ground.material.opacity = ease(ground.material.opacity, shown.areas * (still || i === lit ? 0.6 : 0.3), still ? 60 : 6, dt);
      ground.visible = ground.material.opacity > 0.01;
      show(note, shown.areas);
    });

    // One station after the other. Small pictures only have room for one name at a time
    const station = still ? -1 : Math.floor(clock / 1.8) % STATIONS.length;
    stations.forEach((item, i) => {
      const lit = still || i === station;
      item.amount = ease(item.amount, lit || noteSize < 1.35 ? 1 : 0, still ? 60 : 8, dt);
      item.ground.material.opacity = ease(item.ground.material.opacity, shown.stations * (lit ? 0.65 : 0.28), still ? 60 : 6, dt);
      item.ground.visible = item.ground.material.opacity > 0.01;
      show(item.note, shown.stations * item.amount);
    });
    barista.position.y = Math.abs(Math.sin(clock * 3.4)) * 0.018 * Math.max(shown.stations, shown.open);

    // A second waiter finds the table already open
    const there = blocked ? pop(part(blocked.at, TRY[0], TRY[0] + 0.4)) * (1 - smooth(part(blocked.at, TRY[1] - 0.3, TRY[1]))) * shown.lock : 0;
    colleague.visible = there > 0.02;
    colleague.scale.setScalar(size(there));
    if (blocked) {
      const [x, z] = TABLES[blocked.index].at;
      colleague.position.set(x + 0.55, 0, z + 0.65);
      locked.sprite.position.set(x, 1.15, z);
      locked.write(`Table ${blocked.index + 1} is in use`, '#e11d48', true);
    }
    show(locked, blocked ? pop(part(blocked.at, TRY[0] + 0.7, TRY[0] + 1.1)) * (1 - part(blocked.at, TRY[1] - 0.4, TRY[1] - 0.1)) * shown.lock : 0);

    // The kitchen screen comes forward while it is explained
    const forward = Math.max(shown.timers, shown.soldout);
    board.scale.setScalar(1 + forward * 0.35);
    board.position.set(1.12 - forward * 0.3, 1.32 + forward * 0.14, -2.5 + forward * 0.1);
    const soldAt = still ? 4 : (clock - since) % 7;
    if (mood === 'timers') orders.write('timers', ticketsAt(still ? 4.5 : (clock - since) % 9));
    else if (mood === 'soldout') orders.write('menu', dishes.map((dish, i) => [dish, i === 1 && soldAt > 1.8 ? 0 : 1]).join(';'));
    else orders.write('orders', cooking.join(','));
    show(finished, shown.soldout * pop(part(soldAt, 2.1, 2.5)) * (1 - part(soldAt, 6.4, 6.8)));
    ready.visible = waiting;

    // The waiter brings the food and walks back
    const outward = walking ? smooth(part(walking.at, CARRY, SERVED)) : 0;
    const homeward = walking ? smooth(part(walking.at, ...BACK)) : 0;
    const spot = (walking ? walking.way : sets[0].way)(outward - homeward);
    waiter.position.x = spot.x;
    waiter.position.z = spot.z;
    const moving = walking && ((outward > 0 && outward < 1) || (homeward > 0 && homeward < 1));
    const facing = !walking ? Q : homeward > 0 ? spot.turn + Math.PI : outward < 1 ? spot.turn : -Q;
    const difference = Math.atan2(Math.sin(facing - waiter.rotation.y), Math.cos(facing - waiter.rotation.y));
    waiter.rotation.y += difference * (still ? 1 : 1 - Math.exp(-9 * dt));
    waiter.position.y = moving ? Math.abs(Math.sin(clock * 11)) * 0.035 : 0;
    carried.visible = Boolean(walking) && walking.at < SERVED;

    // Kitchen: flame, pan and steam
    const busy = cooking.length > 0;
    flame.visible = busy;
    flame.scale.setScalar(1 + Math.sin(clock * 21) * 0.08);
    pan.position.y = 0.56 + (busy ? Math.max(Math.sin(clock * 5), 0) * 0.07 : 0);
    pan.rotation.x = busy ? Math.sin(clock * 5) * 0.12 : 0;
    chef.position.y = busy ? Math.abs(Math.sin(clock * 5)) * 0.02 : 0;
    steam.forEach((puff, i) => {
      const rise = (clock * 0.5 + i / 3) % 1;
      puff.position.set(1.76 + Math.sin(rise * 5 + i) * 0.05, 0.72 + rise * 0.5, -2.2);
      puff.scale.setScalar(0.5 + rise);
      puff.material.opacity = 0.34 * (1 - rise);
    });

    // Counter: the bill comes up, the receipt prints
    if (billing) till.write(`Table ${billing.number}`, money.format(billing.amount), 1);
    else till.write('Ready', money.format(0), 0);
    receipt.scale.y = size(billing ? smooth(part(billing.at, BILL + 0.8, BILL + 2.2)) * (1 - part(billing.at, PAID, PAID + 0.4)) : 0);
    receipt.visible = receipt.scale.y > 0.02;
    cashier.position.y = billing ? Math.abs(Math.sin(clock * 4)) * 0.015 : 0;

    // The scooter comes for a delivery order
    const ride = still ? 5.6 : clock % RIDE;
    const trip = still ? 0 : Math.floor(clock / RIDE);
    const arrive = 1 - (1 - part(ride, 0.5, 3.2)) ** 2;
    const leave = part(ride, 7.4, 10.6) ** 2;
    rider.position.x = MathUtils.lerp(MathUtils.lerp(4.2, 2.6, arrive), -4.2, leave);
    rider.scale.setScalar(size(Math.min(part(ride, 0.5, 0.9), 1 - part(ride, 10.3, 10.6)) * 1.08));
    rider.visible = ride > 0.5 && ride < 10.6;
    rider.rotation.z = leave > 0 && leave < 0.25 ? -0.05 : 0;
    bag.scale.setScalar(size(pop(part(ride, 5, 5.4))));
    bag.visible = ride > 5;

    if (ordering) notes.order.write(`Order from table ${ordering.number}`);
    show(notes.order, ordering ? shown.open * pop(part(ordering.at, ORDER, ORDER + 0.35)) * (1 - part(ordering.at, ORDER + 2.5, ORDER + 2.8)) : 0);
    if (billing) notes.bill.write(`Bill ${money.format(billing.amount)}`);
    show(notes.bill, billing ? shown.open * pop(part(billing.at, BILL + 0.8, BILL + 1.2)) * (1 - part(billing.at, PAID, PAID + 0.3)) : 0);
    notes.app.write(money.app[trip % money.app.length]);
    notes.app.sprite.position.set(rider.position.x, 1.5, 3.66);
    show(notes.app, shown.open * pop(part(ride, 3.2, 3.6)) * (1 - part(ride, 7.4, 7.7)));

    warm.forEach((light, i) => {
      light.intensity = GLOW + Math.sin(clock * 1.3 + i * 2) * 0.4;
    });

    // Move to the stop the visitor has reached
    const view = VIEWS[mood];
    aim.copy(view.focus);
    if (mood === 'lock' && blocked) aim.lerp(locked.sprite.position, 0.45).setY(view.focus.y);
    middle.lerp(aim, settle);
    zoom = MathUtils.lerp(zoom, view.zoom, settle);
    base = MathUtils.lerp(base, view.turn, settle);
    turn = still ? base : base + ease(turn - base, stage.pointer.seen ? stage.pointer.x * 0.16 : Math.sin(clock * 0.3) * 0.08, 3, dt);
    const enter = still || settled ? 1 : smooth(part(time, 0, 1));
    world.rotation.y = turn + (enter - 1) * 0.5;
    world.scale.setScalar(fit * zoom * (0.86 + enter * 0.14));
    world.position.copy(middle).multiplyScalar(-world.scale.x).applyAxisAngle(world.up, world.rotation.y);
    world.position.y += 0.4 * fit;
  };

  const stage = createStage(container, {
    still,
    view: { fov: 24, distance: 16.5, height: 11, lookY: 0 },
    fps: 30,
    pixels: [1.25, 1.5],
    update,
    onRest() {
      still = true;
    },
    resize({ width, height, half }) {
      // The whole building always fits, whatever the shape of the picture
      fit = Math.min(half / 5.25, 0.95);
      noteSize = MathUtils.clamp(680 / Math.min(width, height * 1.3), 1, 2);
      if (still) update(1, 1);
    },
  });
  stage.scene.environmentIntensity = 0.62;
  stage.scene.add(world);
  stage.open();

  loadMark((image) => {
    const painted = paintedTexture(256, 262, (ctx) => ctx.drawImage(image, 0, 3, 256, 256));
    painted.paint();
    mark.material.map = painted.texture;
    mark.material.opacity = 1;
    mark.material.needsUpdate = true;
    stage.refresh();
  });

  return {
    setRunning: stage.setRunning,
    setMood(next) {
      if (!VIEWS[next] || next === mood) return;
      mood = next;
      since = now;
      if (!still) return;
      // The first pass settles the camera, the second sizes the notes for it
      update(1, 1);
      update(1, 1);
      stage.refresh();
    },
    dispose: stage.dispose,
  };
}
