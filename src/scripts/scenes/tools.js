export const clamp = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
/** Progress of p between a and b, from 0 to 1. */
export const seg = (p, a, b) => clamp((p - a) / (b - a));
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const mix = (a, b, t) => a + (b - a) * t;
export const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const isTall = () => innerWidth <= 760 || innerWidth <= innerHeight;

export const move = (el, x, y, rotation = 0, scale = 1) =>
  el.setAttribute('transform', `translate(${x} ${y}) rotate(${rotation}) scale(${scale})`);

/** Scales an element around the point x, y. */
export const scaleAt = (el, x, y, scale) =>
  el.setAttribute('transform', `translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`);

/** A piece of a screenshot, in the place it has in the full image. */
export const slice = (image, x, y, w, h, className = '') =>
  `<g class="${className}"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><use href="#${image}"/></svg></g>`;

export const box = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

export const pointer =
  '<g class="tap"><circle r="34" fill="#ffd047" opacity=".55"/><path d="M0 0l0 44 11-10 8 18 9-4-8-18 15-1z" fill="#14181f" stroke="#fff" stroke-width="3"/></g>';

/** Brings the pointer to x, y and clicks between a and b. Returns how far the button is pressed. */
export function press(tap, p, a, b, x, y) {
  const pressed = Math.sin(seg(p, a, b) * Math.PI);
  const away = 1 - ease(seg(p, a - 0.05, a + 0.02));
  move(tap, x + away * 160, y + away * 120);
  tap.style.opacity = seg(p, a - 0.05, a - 0.03) * (1 - seg(p, b + 0.02, b + 0.05));
  tap.firstChild.setAttribute('r', 10 + pressed * 46);
  return pressed;
}

/**
 * Moves the camera over a W×H screenshot. Keys are [progress, x, y, zoom];
 * an x of 'focus' follows the given point.
 */
export function camera(layers, W, H, keys, p, focus) {
  let from = keys[0];
  let to = keys[keys.length - 1];
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i][0]) {
      from = keys[i - 1];
      to = keys[i];
      break;
    }
  }
  const t = p >= to[0] ? 1 : ease(seg(p, from[0], to[0]));
  const at = (key) => (key[1] === 'focus' ? [focus[0], focus[1], key[3]] : key.slice(1));
  const zoom = (z) => (z > 1 && isTall() ? 1 + (z - 1) * 1.7 : z);
  const a = at(from);
  const b = at(to);
  const z = mix(zoom(a[2]), zoom(b[2]), t);
  const x = clamp(W / 2 - mix(a[0], b[0], t) * z, W - W * z, 0);
  const y = clamp(H / 2 - mix(a[1], b[1], t) * z, H - H * z, 0);
  layers.forEach((layer) => layer.setAttribute('transform', `translate(${x} ${y}) scale(${z})`));
}

/** The large figure of a scene: counts up on the first pass, then stays. */
export function counter(root) {
  const el = root.querySelector('[data-count]');
  const final = el.textContent;
  const total = Number(el.dataset.count);
  return (t, first) => {
    el.textContent = first && t < 1 ? final.replace(/[\d,]+/, Math.round(total * easeOut(t)).toLocaleString('en-US')) : final;
  };
}
