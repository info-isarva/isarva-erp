import { pointerAim } from './pointerAim';

const MARK = { width: 256, height: 262 };

// One scene is prepared at a time, so the first one is ready as soon as possible.
let queue = Promise.resolve();

const supported = () =>
  typeof Worker !== 'undefined' &&
  typeof OffscreenCanvas !== 'undefined' &&
  typeof HTMLCanvasElement.prototype.transferControlToOffscreen === 'function';

// The page's own font file, so writing inside the scene looks the same
function pageFont() {
  const family = getComputedStyle(document.body).fontFamily.split(',')[0].replace(/["']/g, '').trim();
  for (const sheet of document.styleSheets) {
    let rules = [];
    try {
      rules = sheet.cssRules;
    } catch {
      // A style sheet from another site: not ours
    }
    for (const rule of rules) {
      if (rule instanceof CSSFontFaceRule && rule.style.getPropertyValue('font-family').replace(/["']/g, '') === family) {
        const file = rule.style.getPropertyValue('src').match(/url\(["']?([^"')]+)/)?.[1];
        if (file) return { url: new URL(file, sheet.href || document.baseURI).href, weight: rule.style.getPropertyValue('font-weight') || 'normal' };
      }
    }
  }
  return null;
}

// Workers cannot read SVG files, so the logo is drawn here
function pageMark() {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      Object.assign(canvas, MARK);
      canvas.getContext('2d').drawImage(image, 0, 0, MARK.width, MARK.height);
      createImageBitmap(canvas).then(resolve, () => resolve(null));
    };
    image.onerror = () => resolve(null);
    image.src = '/images/isarva-mark.svg';
  });
}

/**
 * A `load` for Scene3D that draws the scene `name` (see scene.worker.js) in the background.
 * `loadInPage` draws it in the page instead, for browsers that cannot do this.
 */
export function workerScene(name, sceneOptions, loadInPage) {
  const inPage = () => loadInPage().then((create) => (holder, options) => create(holder, { ...options, ...sceneOptions }));

  const create = (holder, { still, onEvent, onFail }) => {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%';
    holder.appendChild(canvas);
    const worker = new Worker(new URL('./scene.worker.js', import.meta.url), { type: 'module' });
    let running = false;
    let mood = null;
    let disposed = false;
    let backup = null;
    let done;
    const ready = new Promise((resolve) => { done = resolve; });

    const size = () => ({ width: holder.clientWidth, height: holder.clientHeight });
    const observer = new ResizeObserver(() => worker.postMessage({ type: 'size', ...size() }));
    const handlePointer = (event) => {
      if (running && event.pointerType !== 'touch') worker.postMessage({ type: 'point', ...pointerAim(holder, event) });
    };
    const stop = () => {
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointer);
      worker.terminate();
      canvas.remove();
    };
    const useBackup = () => {
      if (disposed || backup) return;
      stop();
      backup = inPage()
        .then((createInPage) => {
          if (disposed) return null;
          const scene = createInPage(holder, { still, onEvent });
          if (mood) scene.setMood?.(mood);
          scene.setRunning(running);
          done();
          return scene;
        })
        .catch(() => {
          if (!disposed) onFail?.();
          done();
          return null;
        });
    };

    worker.onerror = useBackup;
    worker.onmessage = ({ data }) => {
      if (data.type === 'event') onEvent?.(data.event);
      else if (data.type === 'failed') useBackup();
      else if (data.type === 'ready') {
        done();
        observer.observe(holder);
        if (!still) window.addEventListener('pointermove', handlePointer, { passive: true });
      }
    };
    const previous = queue;
    queue = ready;
    Promise.all([pageMark(), previous]).then(([mark]) => {
      if (disposed || backup) return;
      const offscreen = canvas.transferControlToOffscreen();
      worker.postMessage(
        { type: 'start', name, canvas: offscreen, size: size(), pixelRatio: window.devicePixelRatio, options: { ...sceneOptions, still }, mark, font: pageFont() },
        [offscreen, ...(mark ? [mark] : [])],
      );
    });

    return {
      ready,
      setRunning(next) {
        running = next;
        if (backup) backup.then((scene) => scene?.setRunning(next));
        else worker.postMessage({ type: 'run', running: next });
      },
      setMood(next) {
        mood = next;
        if (backup) backup.then((scene) => scene?.setMood?.(next));
        else worker.postMessage({ type: 'mood', mood: next });
      },
      dispose() {
        disposed = true;
        done();
        if (backup) backup.then((scene) => scene?.dispose());
        else stop();
      },
    };
  };

  return () => (supported() ? Promise.resolve(create) : inPage());
}
