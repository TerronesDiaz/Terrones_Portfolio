import { drill, bits, paint, roller, cable, tape, gloves, screws, bulb, sack } from './art.js';
import { box, camera, clamp, counter, easeOut, isTall, mix, money, move, pointer, press, scaleAt, seg, slice } from './tools.js';

// The ten lines of the screenshot: [total, pieces, drawing].
const ITEMS = [
  [1000, 1, drill], [400, 2, bits], [1500, 3, paint], [200, 4, roller], [800, 1, cable],
  [500, 5, tape], [200, 10, gloves], [180, 6, screws], [80, 8, bulb], [400, 4, sack],
];
const scannedAt = (i) => 0.09 + i * 0.052;
const rowY = (i) => 235 + i * 66.2;
const SPEED = 3500;
const SCANNER = 560;

const screen = `<use href="#img-sfm"/>${box(382, 236, 1275, 668, '#fff')}
${ITEMS.map((_, i) => `<g class="row">${box(382, rowY(i), 1275, 65, '#ffe9a8')}<g style="mix-blend-mode:multiply">${slice('img-sfm', 382, rowY(i), 1275, 66.4)}</g></g>`).join('')}
<g class="totals">${box(1680, 876, 300, 36, '#fff')}${box(1840, 924, 140, 90, '#fff')}${box(1866, 1030, 114, 46, '#fff')}${box(1876, 1104, 102, 44, '#2c4a7d')}${box(214, 1208, 90, 28, '#2e4a7b')}
<g fill="#33373f" font-size="18"><text class="count" x="1684" y="899"/><text class="net" x="1976" y="945" text-anchor="end"/><text x="1976" y="975" text-anchor="end">-$0.00</text><text class="tax" x="1976" y="1005" text-anchor="end"/></g>
<g class="condensed" text-anchor="end"><text class="total" x="1976" y="1062" font-size="32" fill="#14181f"/><text class="total" x="1970" y="1134" font-size="27" fill="#fff"/></g></g>
<g class="code">${box(445, 116, 560, 42, '#fff')}<text x="448" y="144" font-size="21" font-weight="600" fill="#14181f"/></g>
${slice('img-sfm', 1670, 1092, 321, 66, 'pay')}${pointer}`;

const belt = `<rect x="-3000" y="520" width="7000" height="34" fill="#1f1206"/>
<path class="belt" d="M-3000 537H4000" stroke="#7a5a3b" stroke-width="6" stroke-dasharray="34 26"/>
<rect class="belt-body" x="-3000" y="554" width="7000" height="400"/>
${Array.from({ length: 30 }, (_, i) => `<g transform="translate(${-1000 + i * 110} 582)"><circle r="20" fill="#1f1206"/><path class="roll" d="M-12 0h24" stroke="#ff8a3c" stroke-width="5"/></g>`).join('')}`;

const front = `<defs><clipPath id="ticket-slot"><rect x="80" y="-400" width="240" height="826"/></clipPath></defs>
<path class="beam" d="M560 386L505 520H615z" fill="#ff2c1f"/>
${ITEMS.map((item) => `<g class="item">${item[2]}</g>`).join('')}
<path d="M478 520V392q0-22 22-22h120q22 0 22 22v128" fill="none" stroke="#1f1206" stroke-width="18"/><rect x="528" y="364" width="64" height="26" rx="8" fill="#1f1206"/><circle class="led" cx="560" cy="377" r="6" fill="#ff2c1f"/>
<g clip-path="url(#ticket-slot)"><g class="ticket"><path d="M110 0${'l8-10 8 10'.repeat(11)}v330H110z" fill="#fff"/>
<g fill="#1f1206" font-size="14"><text x="126" y="34" font-size="18" font-weight="700">Venta</text><text x="126" y="64">Productos</text><text x="270" y="64" text-anchor="end">10</text><text x="126" y="88">Piezas</text><text x="270" y="88" text-anchor="end">44</text><path d="M126 102h144" stroke="#1f1206" stroke-width="2" stroke-dasharray="5 4"/><text x="126" y="130" font-weight="700" font-size="17">Total</text><text x="270" y="130" font-weight="700" font-size="17" text-anchor="end">$5,260</text></g></g></g>
<rect x="84" y="418" width="224" height="104" rx="16" fill="#1f1206"/><rect x="100" y="415" width="190" height="12" rx="6" fill="#5c4632"/><circle cx="280" cy="462" r="7" fill="#58e08c"/>`;

/** Every product that passes the scanner enters the real screen. */
export default function multiBranchPos(root) {
  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  const cam = $$('.cam');
  const [back, over] = $$('.act');
  cam[0].innerHTML = screen;
  back.innerHTML = belt;
  over.innerHTML = front;

  const items = $$('.item');
  const rows = $$('.row');
  const rolls = $$('.roll');
  const totals = $$('.total');
  const [tap, pay, beam, led, beltLine, ticket, live, code] = ['.tap', '.pay', '.beam', '.led', '.belt', '.ticket', '.totals', '.code'].map($);
  const count = counter(root);

  return {
    duration: 11,
    resize() {
      [back, over].forEach((svg) => svg.setAttribute('viewBox', isTall() ? '60 330 620 370' : '0 0 1000 700'));
    },
    draw(p, first) {
      let total = 0;
      let pieces = 0;
      let lines = 0;
      let near = 0;
      let current = -1;
      ITEMS.forEach(([price, quantity], i) => {
        const since = p - scannedAt(i);
        const x = SCANNER + since * SPEED;
        move(items[i], x, 521, 0, 1.05);
        items[i].style.visibility = x > -900 && x < 1500 ? 'visible' : 'hidden';
        near = Math.max(near, 1 - clamp(Math.abs(x - SCANNER) / 60));
        const shown = seg(since, 0, 0.018);
        move(rows[i], 0, (1 - easeOut(shown)) * 34);
        rows[i].style.opacity = shown;
        rows[i].firstChild.style.opacity = 1 - seg(since, 0.03, 0.08);
        if (since >= 0) {
          total += price;
          pieces += quantity;
          lines++;
        }
        if (since > -0.02 && since < 0.03) current = i;
      });

      beam.style.opacity = 0.1 + near * 0.75;
      led.setAttribute('fill', near > 0.3 ? '#58e08c' : '#ff2c1f');
      beltLine.setAttribute('stroke-dashoffset', -p * SPEED);
      rolls.forEach((roll) => roll.setAttribute('transform', `rotate(${((p * SPEED) / 20) * 57.3})`));

      // Once complete, the figures of the screenshot itself show.
      live.style.display = lines === ITEMS.length ? 'none' : '';
      $('.count').textContent = `${lines} productos · ${pieces} piezas`;
      $('.net').textContent = money(total / 1.16);
      $('.tax').textContent = money(total - total / 1.16);
      totals.forEach((el) => (el.textContent = money(total)));
      code.style.display = current < 0 ? 'none' : '';
      code.lastChild.textContent = `PROD-${1001 + current}`;

      scaleAt(pay, 1830, 1125, 1 - press(tap, p, 0.72, 0.76, 1840, 1128) * 0.07);
      camera(cam, 2000, 1250, [[0, 1000, 625, 1], [0.08, 1020, 430, 1.5], [0.3, 1020, 430, 1.5], [0.56, 1020, 640, 1.5], [0.66, 1700, 980, 2], [0.77, 1700, 980, 2], [0.9, 1000, 625, 1]], p);
      move(ticket, 0, mix(436, 268, easeOut(seg(p, 0.77, 0.92))));
      count(seg(p, 0.05, 0.6), first);
    },
  };
}
