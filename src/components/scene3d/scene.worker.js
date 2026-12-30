import { setHost } from './stage3d';

// Draws a 3D scene in the background, so preparing it never freezes the page.
// The page side is workerScene.js.
const SCENES = {
  town: () => import('./businessTown').then((scene) => scene.createBusinessTown),
  counter: () => import('../billsoft/billing/billingCounter').then((scene) => scene.createBillingCounter),
  robot: () => import('../billsoft/billing/assistantRobot').then((scene) => scene.createAssistantRobot),
  bank: () => import('../banking/bankBranch').then((scene) => scene.createBankBranch),
  restaurant: () => import('../restaurant/scene/restaurantScene').then((scene) => scene.createRestaurant),
};

const container = { canvas: null, clientWidth: 0, clientHeight: 0, pixelRatio: 1, handlers: null };
let scene = null;
let running = false;
let mood = null;

const resize = ({ width, height }) => {
  container.clientWidth = width;
  container.clientHeight = height;
  container.handlers?.fit();
};

async function start({ name, canvas, size, pixelRatio, options, mark, font }) {
  container.canvas = canvas;
  container.pixelRatio = pixelRatio;
  resize(size);
  const loadFont = async () => {
    if (!font) return 'sans-serif';
    const face = new FontFace('SceneFont', `url(${font.url})`, { weight: font.weight });
    self.fonts.add(await face.load());
    return 'SceneFont, sans-serif';
  };
  const [create, family] = await Promise.all([SCENES[name](), loadFont().catch(() => 'sans-serif')]);
  setHost({ font: family, mark });
  scene = create(container, { ...options, onEvent: (event) => self.postMessage({ type: 'event', event }) });
  if (mood) scene.setMood?.(mood);
  scene.setRunning(running);
  // Two frames later the picture is really on the screen
  requestAnimationFrame(() => requestAnimationFrame(() => self.postMessage({ type: 'ready' })));
}

self.onmessage = ({ data }) => {
  if (data.type === 'start') start(data).catch(() => self.postMessage({ type: 'failed' }));
  else if (data.type === 'size') resize(data);
  else if (data.type === 'point') container.handlers?.point(data);
  else if (data.type === 'mood') {
    mood = data.mood;
    scene?.setMood?.(mood);
  } else if (data.type === 'run') {
    running = data.running;
    scene?.setRunning(running);
  }
};
