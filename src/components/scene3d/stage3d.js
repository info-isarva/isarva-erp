import {
  BufferAttribute,
  CanvasTexture,
  CapsuleGeometry,
  DirectionalLight,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { pointerAim } from './pointerAim';

// Shared base of the 3D scenes: light, camera, drawing loop and clean-up.
// Only import this from files that are loaded on demand: three.js must stay out of the first page load.

// What a scene drawn in the background cannot read from the page itself (see scene.worker.js).
let host = null;
export const setHost = (next) => { host = next; };
export const sceneFont = () => host?.font || getComputedStyle(document.body).fontFamily;

export const v = (x, y, z) => new Vector3(x, y, z);

// Frame-rate independent easing towards a target.
export const ease = (from, to, speed, dt) => MathUtils.lerp(from, to, 1 - Math.exp(-speed * dt));

export function limb(from, to, radius, material) {
  const direction = to.clone().sub(from);
  const mesh = new Mesh(new CapsuleGeometry(radius, direction.length(), 8, 20), material);
  mesh.position.copy(from).addScaledVector(direction, 0.5);
  mesh.quaternion.setFromUnitVectors(v(0, 1, 0), direction.normalize());
  return mesh;
}

export function ball(radius, material, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(new SphereGeometry(radius, 24, 16), material);
  mesh.position.set(x, y, z);
  return mesh;
}

// A texture painted with the 2D canvas; call `paint` again to change it.
export function paintedTexture(width, height, draw) {
  const canvas = host ? new OffscreenCanvas(width, height) : document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  const paint = (...args) => {
    ctx.clearRect(0, 0, width, height);
    draw(ctx, ...args);
    texture.needsUpdate = true;
  };
  return { texture, paint };
}

/**
 * Joins the parts of a group that never move against each other into a few meshes: far fewer draw calls per frame.
 * Plain colours are stored per corner, so differently coloured parts share one mesh.
 * `blend` also rounds the shine to two levels, for scenes made of many small parts.
 * Returns bake(root, moving): everything inside `moving` is left alone.
 */
export function createBaker({ blend = false } = {}) {
  const shared = new Map();

  const plainMaterial = ({ roughness, metalness }) => {
    const shine = blend && !metalness ? (roughness > 0.5 ? 0.8 : 0.38) : roughness;
    const id = `${shine}|${metalness}`;
    if (!shared.has(id)) shared.set(id, new MeshStandardMaterial({ vertexColors: true, roughness: shine, metalness }));
    return shared.get(id);
  };

  return function bake(root, moving = []) {
    root.updateMatrixWorld(true);
    const toRoot = root.matrixWorld.clone().invert();
    const sets = new Map();
    const collect = (item) => {
      if (moving.includes(item)) return;
      if (item.isMesh && !item.material.transparent) {
        const plain = item.material.isMeshStandardMaterial && !item.material.map && !item.material.emissive.getHex();
        const material = plain ? plainMaterial(item.material) : item.material;
        if (!sets.has(material)) sets.set(material, []);
        sets.get(material).push({ item, plain });
      }
      item.children.forEach(collect);
    };
    collect(root);

    sets.forEach((members, material) => {
      const pieces = members.map(({ item, plain }) => {
        const piece = item.geometry.index ? item.geometry.toNonIndexed() : item.geometry.clone();
        piece.applyMatrix4(toRoot.clone().multiply(item.matrixWorld));
        if (plain) {
          const { r, g, b } = item.material.color;
          const colors = new Float32Array(piece.attributes.position.count * 3);
          for (let i = 0; i < colors.length; i += 3) colors.set([r, g, b], i);
          piece.setAttribute('color', new BufferAttribute(colors, 3));
        }
        return piece;
      });
      const joined = new Mesh(mergeGeometries(pieces), material);
      pieces.forEach((piece) => piece.dispose());
      members.forEach(({ item }) => {
        item.removeFromParent();
        item.geometry.dispose();
      });
      root.add(joined);
    });
  };
}

export function softShadow() {
  const { texture, paint } = paintedTexture(128, 128, (ctx) => {
    const gradient = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(30, 64, 175, 0.42)');
    gradient.addColorStop(0.55, 'rgba(30, 64, 175, 0.14)');
    gradient.addColorStop(1, 'rgba(30, 64, 175, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
  });
  paint();
  return texture;
}

export function loadMark(onReady) {
  if (host) {
    if (host.mark) onReady(host.mark);
    return;
  }
  const image = new Image();
  image.onload = () => onReady(image);
  image.src = '/images/isarva-mark.svg';
}

/**
 * Sets up the scene inside `container`. Throws when the browser has no WebGL.
 * In the background `container` is a stand-in with its own `canvas`, which passes size and mouse on to `handlers`.
 * `view`: { fov, distance, height, lookY }. `update(dt, time)` moves things, `resize(size)` places them.
 * `fps` limits the drawings per second and `pixels` ([least, most] per screen pixel) the sharpness, for large scenes.
 * `onRest` is called when the device is too slow for motion: from then on `update` must draw the still picture.
 */
export function createStage(container, { still = false, view, fps = 0, pixels = [1.5, 2], update, resize, onRest }) {
  const inPage = !container.canvas;
  const renderer = new WebGLRenderer({ canvas: container.canvas || undefined, antialias: true, alpha: true, powerPreference: 'low-power' });
  // Drawn a little larger than the screen needs, so small writing stays sharp
  const pixelRatio = MathUtils.clamp((inPage ? window.devicePixelRatio : container.pixelRatio) || 1, ...pixels);
  renderer.setPixelRatio(pixelRatio);
  renderer.toneMapping = NeutralToneMapping;
  if (inPage) {
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
  }

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.75;
  room.dispose();
  pmrem.dispose();

  const key = new DirectionalLight('#ffffff', 1.6);
  key.position.set(-3, 5, 6);
  const rim = new DirectionalLight('#60a5fa', 2.4);
  rim.position.set(5, 2, -3);
  scene.add(new HemisphereLight('#ffffff', '#bfdbfe', 0.7), key, rim);

  const camera = new PerspectiveCamera(view.fov, 1, 0.1, 50);
  camera.position.set(0, view.height, view.distance);
  camera.lookAt(0, view.lookY, 0);

  const pointer = { x: 0, y: 0, seen: false };
  let running = false;
  let disposed = false;
  let frame = 0;
  let time = 0;
  let last = 0;
  // Computers without a graphics card get less detail, then every second frame only.
  let detail = 0;
  let slow = 0;
  let skip = false;
  let lag = 0;

  const draw = () => renderer.render(scene, camera);

  const step = (dt) => {
    time += dt;
    update(dt, time);
  };

  // Too slow even with the least detail: a clean still picture beats jerky motion.
  const rest = () => {
    still = true;
    running = false;
    cancelAnimationFrame(frame);
    if (inPage) window.removeEventListener('pointermove', handlePointer);
    onRest?.();
    step(1);
    draw();
  };

  const tick = (now) => {
    if (!running) return;
    frame = requestAnimationFrame(tick);
    // A few milliseconds early still counts: screens do not refresh at exact times
    if (fps && now - last < 1000 / fps - 5) return;
    if (detail === 2) {
      skip = !skip;
      if (skip) return;
    }
    const gap = Math.max(now - last, 0);
    last = now;
    step(Math.min(gap / 1000, 0.12));
    draw();
    // Very long gaps come from the browser pausing a background tab, not from a slow device
    if (gap > 900) return;
    if (detail < 2) {
      slow = gap > (fps ? 1500 / fps : 34) ? slow + 1 : Math.max(slow - 1, 0);
      if (slow > 12) {
        detail += 1;
        slow = 0;
        if (detail === 1) renderer.setPixelRatio(Math.max(pixelRatio * 0.6, 1));
      }
    } else {
      // Below about five frames a second
      lag = gap > 200 ? lag + 1 : Math.max(lag - 1, 0);
      if (lag > 20) rest();
    }
  };

  const fit = () => {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height, inPage);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const half = Math.tan(MathUtils.degToRad(view.fov / 2)) * view.distance * camera.aspect;
    resize?.({ width, height, half });
    // Resizing clears the picture, so draw it again before the browser shows it
    draw();
  };

  const point = ({ x, y }) => {
    pointer.seen = true;
    pointer.x = x;
    pointer.y = y;
  };
  const handlePointer = (event) => {
    if (event.pointerType !== 'touch') point(pointerAim(container, event));
  };

  const observer = inPage ? new ResizeObserver(fit) : null;

  return {
    scene,
    pointer,
    // Call once everything is in the scene.
    open() {
      if (still) step(1);
      // Prepare everything now, also what appears later, so nothing has to load in the middle of scrolling
      renderer.compile(scene, camera);
      scene.traverse(({ material }) => material?.map && renderer.initTexture(material.map));
      if (inPage) observer.observe(container);
      else container.handlers = { fit, point };
      fit();
      if (inPage && !still) window.addEventListener('pointermove', handlePointer, { passive: true });
    },
    // For changes that arrive later, such as the logo.
    refresh() {
      if (!disposed && !running) draw();
    },
    setRunning(next) {
      if (still || disposed || next === running) return;
      running = next;
      if (running) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
      }
    },
    dispose() {
      disposed = true;
      running = false;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      if (inPage) window.removeEventListener('pointermove', handlePointer);
      scene.traverse((item) => {
        item.geometry?.dispose();
        [item.material].flat().forEach((material) => {
          material?.map?.dispose();
          material?.dispose();
        });
      });
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (inPage) renderer.domElement.remove();
    },
  };
}
