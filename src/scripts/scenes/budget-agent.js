import { coin } from './art.js';
import { box, camera, ease, easeOut, isTall, move, pointer, press, scaleAt, seg, slice } from './tools.js';

const DARK = '#111219';
// Pieces of the screenshot as [x, y, width, height].
const DAYS = [[340, 226, 760, 226], [340, 461, 760, 138], [340, 611, 760, 222], [340, 846, 760, 222], [340, 1081, 760, 119]];
const MESSAGE = [1196, 345, 316, 56];
const QUESTION = [1174, 406, 338, 56];
const DRAFT = [1174, 463, 338, 503];
// Once registered, the draft gives way to one line and the chat moves down.
const SHIFT = 437;

const chat = [slice('img-ba', ...MESSAGE, 'message'), slice('img-ba', ...QUESTION, 'question'), slice('img-ba', ...DRAFT, 'draft')].join('');
const screen = `<use href="#img-ba"/>${box(336, 224, 766, 976, DARK)}${box(1172, 344, 344, 626, DARK)}
${DAYS.map((day) => slice('img-ba', ...day, 'day')).join('')}${chat}
<g class="confirmed"><use href="#img-ba-confirmed"/></g>
<g class="dots" fill="#8f94a8"><circle r="7"/><circle cx="24" r="7"/><circle cx="48" r="7"/></g>
<g class="register-button">${box(1196, 851, 298, 52, DARK)}${slice('img-ba', 1200, 851, 290, 52)}</g>${pointer}`;

/** The assistant drafts an expense and saves it only after "Registrar" is tapped. */
export default function budgetAgent(root) {
  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  const cam = [$('.cam')];
  cam[0].innerHTML = screen;
  $('.rain').innerHTML = `<g class="coin">${coin}</g>`.repeat(14);

  const days = $$('.day');
  const coins = $$('.coin');
  const [message, question, draft, confirmed, dots, button, tap] = ['.message', '.question', '.draft', '.confirmed', '.dots', '.register-button', '.tap'].map($);

  return {
    duration: 12,
    draw(p) {
      days.forEach((day, i) => {
        const t = easeOut(seg(p, 0.05 + i * 0.05, 0.11 + i * 0.05));
        day.style.opacity = t;
        move(day, 0, (1 - t) * 90);
      });

      const sent = easeOut(seg(p, 0.36, 0.4));
      const asked = easeOut(seg(p, 0.47, 0.5));
      const drafted = easeOut(seg(p, 0.5, 0.55));
      const saved = ease(seg(p, 0.78, 0.83));
      const y = saved * SHIFT;
      message.style.opacity = sent;
      message.setAttribute('transform', `translate(1512 ${401 + y}) scale(${0.6 + 0.4 * sent}) translate(-1512 -401)`);
      question.style.opacity = asked;
      move(question, 0, y);
      draft.style.opacity = drafted * (1 - seg(p, 0.78, 0.8));
      move(draft, 0, (1 - drafted) * 40);
      confirmed.style.opacity = seg(p, 0.8, 0.83);

      const thinking = p > 0.405 && p < 0.47;
      dots.style.opacity = thinking ? 1 : 0;
      if (thinking) {
        move(dots, 1196, 436);
        [...dots.children].forEach((dot, i) => dot.setAttribute('cy', -7 * Math.max(0, Math.sin(p * 160 - i))));
      }

      button.style.opacity = p > 0.66 && p < 0.775 ? 1 : 0;
      scaleAt(button.lastChild, 1345, 877, 1 - press(tap, p, 0.72, 0.76, 1345, 882) * 0.07);

      const tall = isTall();
      coins.forEach((el, i) => {
        const speed = 0.8 + ((i * 37) % 10) / 12;
        const fall = ((((i * 197) % 1100) + p * 1500 * speed) % 1100) - 200;
        // On tall screens the text sits above the device, so the rain starts below it.
        el.style.opacity = tall && fall < 330 ? 0 : 1;
        move(el, tall ? 330 + ((i * 127) % 340) : 390 + ((i * 271) % 640), fall, Math.sin(p * 9 + i) * 35, (tall ? 0.3 : 0.45) + (i % 4) * (tall ? 0.08 : 0.14));
      });

      camera(cam, 1600, 1200, [[0, 800, 600, 1], [0.06, 720, 480, 1.45], [0.14, 720, 480, 1.45], [0.26, 720, 800, 1.45], [0.35, 1345, 600, 1.8], [0.55, 1345, 620, 1.8], [0.63, 1345, 760, 1.8], [0.88, 1345, 800, 1.8], [0.97, 800, 600, 1]], p);
    },
  };
}
