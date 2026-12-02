import { ANTLERS, SANTA_BEARD, SANTA_HAT, angel, drift, garland, sleigh, tree } from './season-christmas-art.js';

const SNOWFLAKES = 70;
const SNOW_GLYPHS = ['❄', '❅', '❆', '•', '•', '✦'];
const SWAG_WIDTH = 160;

const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const random = (min, max) => min + Math.random() * (max - min);

// Snow and gold glitter, falling slowly behind the page. Negative delays
// start each flake part way down.
function snow() {
  let flakes = '';
  for (let i = 0; i < SNOWFLAKES; i++) {
    const glyph = SNOW_GLYPHS[i % SNOW_GLYPHS.length];
    const duration = random(40, 80);
    const style = [
      `--x: ${random(0, 100).toFixed(1)}vw`,
      `--size: ${random(0.6, 1.8).toFixed(2)}em`,
      `--sway: ${random(-4, 4).toFixed(1)}vw`,
      `--duration: ${duration.toFixed(0)}s`,
      `--delay: ${(-random(0, duration)).toFixed(0)}s`,
    ].join('; ');
    flakes += `<span class="xmas-flake${glyph === '✦' ? ' xmas-glitter' : ''}" style="${style}">${glyph}</span>`;
  }
  return flakes;
}

// Deck the halls all of December. Santa's hat and beard replace the employee
// of the week's top hat and moustache, and everyone else gets antlers.
export const christmas = {
  name: 'christmas',

  active: (date) => date.getMonth() === 11,

  // The decorations let clicks through. The garland and the sleigh are at
  // the top of the page, the snow falls behind it, and the rest stay put in
  // the window.
  decorate() {
    const root = document.documentElement;
    root.style.setProperty('--santa-hat', svgUrl(SANTA_HAT));
    root.style.setProperty('--santa-beard', svgUrl(SANTA_BEARD));
    root.style.setProperty('--antlers', svgUrl(ANTLERS));

    // Enough swags for the widest the window can get on this screen.
    const swags = Math.ceil(Math.max(window.screen.width, window.innerWidth) / SWAG_WIDTH) + 1;

    const sky = document.createElement('div');
    sky.className = 'xmas-sky';
    sky.setAttribute('aria-hidden', 'true');
    sky.innerHTML = `
      <div class="xmas-sleigh">${sleigh()}</div>
      ${garland(swags, SWAG_WIDTH)}`;

    const fixed = document.createElement('div');
    fixed.className = 'xmas-fixed';
    fixed.setAttribute('aria-hidden', 'true');
    fixed.innerHTML = `
      ${drift()}
      <div class="xmas-angel xmas-angel-left">${angel()}</div>
      <div class="xmas-angel xmas-angel-right">${angel()}</div>
      <div class="xmas-trees">${tree()}${tree()}</div>`;

    const snowfall = document.createElement('div');
    snowfall.className = 'xmas-snow';
    snowfall.setAttribute('aria-hidden', 'true');
    snowfall.innerHTML = snow();

    document.body.prepend(snowfall);
    document.body.append(sky, fixed);
  },
};
