// Where the mouse is, seen from a scene: -1 to 1 on both sides of its middle.
const clamp = (value) => Math.min(Math.max(value, -1), 1);

export function pointerAim(element, event) {
  const box = element.getBoundingClientRect();
  return {
    x: clamp((event.clientX - (box.left + box.width * 0.4)) / (window.innerWidth * 0.5)),
    y: clamp((event.clientY - (box.top + box.height * 0.4)) / (window.innerHeight * 0.5)),
  };
}
