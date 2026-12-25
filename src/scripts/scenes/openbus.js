import { ROUTE } from './route.js';
import { box, camera, ease, isTall, move, pointer, press, scaleAt, seg, slice } from './tools.js';

// The sprite sheet holds 16 headings of the bus in a 4×4 grid.
const FRAME_W = 240;
const FRAME_H = 225;
const STREET = 'M-120 742H330Q380 742 400 700L470 560Q490 520 540 520H1600';

const bus = (tag) => `<g class="bus"><ellipse rx="24" ry="7" fill="#000" opacity=".18"/><svg class="frame" x="-48" y="-66" width="96" height="90" preserveAspectRatio="none"><use href="#img-buses"/></svg>${tag ? `<rect x="30" y="-42" width="52" height="24" rx="8" fill="#fff"/><text x="56" y="-25" text-anchor="middle" font-size="15" font-weight="700" fill="#14181f">${tag}</text>` : ''}</g>`;

const streets = [
  ...Array.from({ length: 24 }, (_, i) => `M${(i - 6) * 118 - 60}-900L${(i - 6) * 118 + 90} 1300`),
  ...Array.from({ length: 22 }, (_, i) => `M-200 ${(i - 9) * 112 + 30}L1700 ${(i - 9) * 112 - 60}`),
].join('');

const background = `<path class="street" d="${streets}" stroke-width="15"/><path class="river" d="M-100 960C300 900 560 990 900 860S1300 760 1700 800" stroke-width="44"/>
<path class="street main-street" d="${STREET}" stroke-width="24"/><path d="${STREET}" stroke="#d28b24" stroke-width="14" fill="none"/>${bus()}`;

const screen = `<use href="#img-bus"/><g transform="translate(440 0)"><path class="route" d="${ROUTE}" fill="none"/>${bus('4497')}${bus('3477')}</g>
${box(100, 337, 298, 14, '#fff')}${box(340, 318, 50, 38, '#fff')}<path class="line" stroke="#2563eb" stroke-width="5"/>${slice('img-bus', 208, 310, 34, 31)}<g class="icon">${slice('img-bus', 341, 320, 44, 34)}</g>
<g class="chip"><rect x="-44" y="-19" width="88" height="30" rx="15" fill="#14181f"/><text y="2" text-anchor="middle" font-size="16" font-weight="700" fill="#fff"/></g>
${slice('img-bus', 50, 474, 340, 58, 'notify')}${pointer}`;

/** Places a bus on the path and turns it to face where it is going. */
function drive(el, path, length, distance, scale) {
  const at = ((distance % length) + length) % length;
  const before = path.getPointAtLength(Math.max(0, at - 7));
  const after = path.getPointAtLength(Math.min(length, at + 7));
  const point = path.getPointAtLength(at);
  const heading = (Math.atan2(after.x - before.x, before.y - after.y) * 57.3 + 360) % 360;
  const frame = Math.round(heading / 22.5) % 16;
  move(el, point.x, point.y, 0, scale);
  el.querySelector('.frame').setAttribute('viewBox', `${(frame % 4) * FRAME_W} ${Math.floor(frame / 4) * FRAME_H} ${FRAME_W} ${FRAME_H}`);
  return point;
}

/** Buses drive along the real route and one arrives at the stop. */
export default function openBus(root) {
  const $ = (selector) => root.querySelector(selector);
  const map = $('.map');
  const cam = [$('.cam')];
  map.innerHTML = background;
  cam[0].innerHTML = screen;

  const [street, route, tap, notify, icon, line, chip] = ['.main-street', '.route', '.tap', '.notify', '.icon', '.line', '.chip'].map($);
  const [outside, first, second] = root.querySelectorAll('.bus');
  const streetLength = street.getTotalLength();
  const routeLength = route.getTotalLength();
  const { minutes, arrived } = root.dataset;

  return {
    duration: 12,
    resize() {
      map.setAttribute('viewBox', isTall() ? '300 -200 520 1125' : '0 0 1440 900');
    },
    draw(p) {
      const point = drive(first, route, routeLength, routeLength * (0.02 + p * 0.62), 0.8);
      drive(second, route, routeLength, routeLength * (0.7 + p * 0.5), 0.8);
      drive(outside, street, streetLength, 60 + p * (streetLength - 120), 1.7);

      scaleAt(notify, 220, 503, 1 - press(tap, p, 0.6, 0.64, 300, 508) * 0.05);
      const t = ease(seg(p, 0.65, 0.84));
      const x = 363 - t * 108;
      move(icon, x - 363, 0);
      line.setAttribute('d', `M72 344.5H${x - 25}`);
      move(chip, x + 4, 308);
      chip.style.opacity = seg(p, 0.64, 0.66);
      chip.lastChild.textContent = t >= 0.99 ? arrived : `${Math.max(1, Math.ceil((1 - t) * 7))} ${minutes}`;

      camera(cam, 1280, 960, [[0, 640, 480, 1], [0.12, 'focus', 0, 2], [0.48, 'focus', 0, 2], [0.58, 220, 400, 2.1], [0.85, 220, 400, 2.1], [0.95, 640, 480, 1]], p, [point.x + 440, point.y - 20]);
    },
  };
}
