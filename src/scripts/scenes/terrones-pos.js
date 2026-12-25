import { box, camera, counter, ease, easeOut, mix, money, move, pointer, press, scaleAt, seg, slice } from './tools.js';

// The four lines of the screenshot: [name, total, x and y where its note starts, tilt].
const NOTES = [
  ['Lápiz adhesivo', 16, 300, -120, -9],
  ['Pedigree pollo', 13, 1050, -150, 8],
  ['Mazapán en polvo', 102, 1330, 560, -11],
  ['Agua 1 L', 18, 560, -140, 6],
];
const rowY = (i) => 310 + i * 49.3;

const screen = `<use href="#img-tpos"/>${box(15, 309, 1474, 204, '#f7f7f7')}
${NOTES.map((_, i) => slice('img-tpos', 15, rowY(i), 1474, i === 3 ? 51 : 49.6, 'row')).join('')}
<g class="totals">${box(1440, 532, 36, 28, '#fff')}${box(1400, 566, 74, 48, '#fff')}${box(1320, 626, 154, 50, '#fff')}
<g text-anchor="end" fill="#14181f" font-weight="700"><text class="count" x="1471" y="552" font-size="17"/><text class="net" x="1471" y="581" font-size="13"/><text class="tax" x="1471" y="608" font-size="13"/><text class="total" x="1471" y="663" font-size="36" font-weight="800"/></g></g>
${slice('img-tpos', 1338, 690, 150, 46, 'pay')}${pointer}`;

const notes = `<g class="cam">${NOTES.map(([name, price], i) => `<g class="note"><path d="M-135-62h270v100l-18 18h-252z" fill="${i % 2 ? '#fff' : '#fff4b0'}"/><path d="M135 38h-18v18z" fill="#d8cf9a"/><path d="M-116-8h230M-116 32h200" stroke="#a7c6da" stroke-width="2.5"/><g class="handwritten" font-size="42" fill="#24408f"><text x="-114" y="-15">${name}</text><text x="-114" y="26">$${price}</text></g></g>`).join('')}</g>`;

const BILLS = ['#8bd3a7', '#f2b8c6', '#f4cf6a', '#9cc4f0'];
const register = `<rect class="counter" x="-3000" y="150" width="7000" height="1500"/><path class="register-neck" d="M430 0h140v60H430z"/>
<g class="drawer"><rect x="230" y="50" width="540" height="70" rx="8" fill="#e9f7ef"/>
${BILLS.map((color, i) => `<rect class="register" x="${248 + i * 128}" y="54" width="116" height="56" rx="4"/><rect x="${257 + i * 128}" y="61" width="98" height="42" rx="4" fill="${color}"/><circle cx="${306 + i * 128}" cy="82" r="13" fill="#fff" opacity=".65"/>`).join('')}
<rect class="register" x="210" y="112" width="580" height="30" rx="8"/><rect x="455" y="122" width="90" height="10" rx="5" fill="#a9e5c3"/></g>
<rect class="register" x="195" y="46" width="610" height="84" rx="16"/>`;

/** Handwritten notes become lines of the real screen. */
export default function terronesPos(root) {
  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  $('.cam').innerHTML = screen;
  $('.over').innerHTML = notes;
  $('.base').innerHTML = register;

  const cam = $$('.cam');
  const noteEls = $$('.note');
  const rows = $$('.row');
  const [tap, pay, drawer, live] = ['.tap', '.pay', '.drawer', '.totals'].map($);
  const count = counter(root);

  return {
    duration: 9,
    draw(p, first) {
      let total = 0;
      let lines = 0;
      NOTES.forEach(([, price, x, y, tilt], i) => {
        const start = 0.06 + i * 0.12;
        const t = ease(seg(p, start, start + 0.15));
        const sway = Math.sin(p * 16 + i) * 6 * (1 - t);
        move(noteEls[i], mix(x, 420, t), mix(y, rowY(i) + 25, t) + sway, mix(tilt, 0, t), mix(1.25, 0.62, t));
        const typed = seg(t, 0.9, 1);
        noteEls[i].style.opacity = 1 - typed;
        rows[i].style.opacity = typed;
        if (typed > 0.5) {
          total += price;
          lines++;
        }
      });

      live.style.display = lines === NOTES.length ? 'none' : '';
      $('.count').textContent = lines;
      $('.net').textContent = money(total * 0.9224);
      $('.tax').textContent = money(total * 0.0776);
      $('.total').textContent = money(total);

      scaleAt(pay, 1413, 713, 1 - press(tap, p, 0.73, 0.77, 1420, 716) * 0.08);
      camera(cam, 1500, 753, [[0, 750, 376, 1], [0.1, 600, 390, 1.2], [0.55, 600, 390, 1.2], [0.66, 1250, 600, 1.9], [0.78, 1250, 600, 1.9], [0.9, 750, 376, 1]], p);
      move(drawer, 0, mix(0, 72, easeOut(seg(p, 0.79, 0.93))));
      count(seg(p, 0.05, 0.58), first);
    },
  };
}
