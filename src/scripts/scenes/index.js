import multiBranchPos from './multi-branch-pos.js';
import terronesPos from './terrones-pos.js';
import openBus from './openbus.js';
import budgetAgent from './budget-agent.js';
import { clamp, easeOut, move, seg } from './tools.js';

const BUILDERS = { sfm: multiBranchPos, tpos: terronesPos, bus: openBus, ba: budgetAgent };
// Seconds a finished scene stays still, and fades, before starting over.
const HOLD = 2.4;
const FADE = 0.45;
const STORAGE_KEY = 'portfolio-motion';

const button = document.querySelector('[data-motion-toggle]');
const heroBus = document.querySelector('[data-hero-bus]');
let playing = localStorage.getItem(STORAGE_KEY) !== 'paused';

const scenes = [...document.querySelectorAll('[data-scene]')].map((el) => {
  const scene = BUILDERS[el.dataset.scene](el);
  return { el, ...scene, layers: el.querySelectorAll('.device, .front'), time: playing ? 0 : scene.duration, visible: false, first: true };
});

function render(scene) {
  const end = scene.duration + HOLD;
  scene.draw(clamp(scene.time / scene.duration), scene.first);
  const opacity = scene.time > end ? 1 - seg(scene.time, end, end + FADE) : scene.first ? 1 : seg(scene.time, 0, FADE);
  scene.layers.forEach((layer) => (layer.style.opacity = opacity));
}

function resize() {
  scenes.forEach((scene) => {
    scene.resize?.();
    render(scene);
  });
}

// The bus of the cover waits, drives off to the right and comes back from the left.
let heroTime = 0;
function driveHeroBus(dt) {
  heroTime = (heroTime + dt) % 11;
  const t = heroTime - 4;
  const x = t < 0 ? 0 : t < 3.2 ? t * t * 110 : -(1 - easeOut((t - 3.2) / 3.8)) * 1200;
  move(heroBus, -8 + x, 0);
}

function watch(rootMargin, onChange) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => onChange(scenes.find((scene) => scene.el === entry.target), entry.isIntersecting)),
    { rootMargin },
  );
  scenes.forEach((scene) => observer.observe(scene.el));
}

// A scene runs only while it is in view, and starts over once it has left the screen.
watch('-30% 0px -30% 0px', (scene, visible) => (scene.visible = visible));
watch('-2% 0px -2% 0px', (scene, visible) => {
  if (visible || !playing) return;
  scene.time = 0;
  scene.first = true;
  render(scene);
});

function showState() {
  button.querySelector('path').setAttribute('d', playing ? 'M4 2h4v16H4zM12 2h4v16h-4z' : 'M4 1l14 9-14 9z');
  button.querySelector('span').textContent = playing ? button.dataset.pause : button.dataset.play;
}

button.addEventListener('click', () => {
  playing = !playing;
  localStorage.setItem(STORAGE_KEY, playing ? 'playing' : 'paused');
  if (playing) scenes.forEach((scene) => scene.time >= scene.duration && (scene.time = 0));
  showState();
});

let last = 0;
function loop(now) {
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
  last = now;
  if (playing) {
    driveHeroBus(dt);
    scenes.forEach((scene) => {
      if (!scene.visible) return;
      scene.time += dt;
      if (scene.time > scene.duration + HOLD + FADE) {
        scene.time = 0;
        scene.first = false;
      }
      render(scene);
    });
  }
  requestAnimationFrame(loop);
}

showState();
button.hidden = false;
resize();
addEventListener('resize', resize);
requestAnimationFrame(loop);
