// Illustrations for the December decorations (see season-christmas.js), as
// inline SVG.

const C = {
  red: '#d42a2a',
  redDark: '#8e1515',
  gold: '#f5c542',
  goldDark: '#c8901a',
  green: '#1f7a3a',
  greenDark: '#145226',
  greenLight: '#2f9a4c',
  blue: '#2f6fd6',
  pink: '#e8559c',
  white: '#fffdf8',
  fur: '#f4f1ea',
  skin: '#f6c9a4',
  brown: '#7a4a24',
  tan: '#c99a62',
};

const BULB_COLORS = [C.red, C.gold, C.green, C.blue, C.pink];

// A five-pointed star centred on (cx, cy).
function starPoints(cx, cy, outer, inner) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    points.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return points.join(' ');
}

// A wrapped present with a bow on top.
function present(x, y, w, h, box, ribbon) {
  const mid = x + w / 2;
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${box}"/>
    <rect x="${mid - 3}" y="${y}" width="6" height="${h}" fill="${ribbon}"/>
    <rect x="${x}" y="${y + h / 2 - 3}" width="${w}" height="6" fill="${ribbon}"/>
    <ellipse cx="${mid - 7}" cy="${y - 4}" rx="8" ry="5" fill="${ribbon}" transform="rotate(-20 ${mid - 7} ${y - 4})"/>
    <ellipse cx="${mid + 7}" cy="${y - 4}" rx="8" ry="5" fill="${ribbon}" transform="rotate(20 ${mid + 7} ${y - 4})"/>
    <circle cx="${mid}" cy="${y - 2}" r="4" fill="${ribbon}"/>`;
}

// Baubles and fairy lights on the tree: [x, y, colour].
const BAUBLES = [
  [100, 72, C.red], [76, 98, C.gold], [124, 100, C.blue], [62, 140, C.pink],
  [100, 128, C.gold], [140, 146, C.red], [48, 196, C.blue], [86, 186, C.red],
  [122, 200, C.pink], [158, 190, C.gold], [100, 214, C.blue],
];
const LIGHTS = [
  [88, 60], [114, 84], [62, 118], [90, 112], [150, 122], [110, 158], [70, 166],
  [34, 214], [140, 172], [168, 216], [60, 222], [132, 226],
];

export function tree() {
  const baubles = BAUBLES.map(([x, y, fill]) => `
    <circle cx="${x}" cy="${y}" r="8" fill="${fill}"/>
    <circle cx="${x - 3}" cy="${y - 3}" r="2.5" fill="${C.white}" opacity=".7"/>`).join('');
  const lights = LIGHTS.map(([x, y], i) =>
    `<circle cx="${x}" cy="${y}" r="3.5" fill="${BULB_COLORS[i % BULB_COLORS.length]}"/>`).join('');

  return `
  <svg class="xmas-tree" viewBox="0 0 260 262" aria-hidden="true">
    <g transform="translate(30 0)">
      <rect x="86" y="226" width="28" height="30" fill="${C.brown}"/>
      <polygon points="100,120 10,232 190,232" fill="${C.greenDark}"/>
      <polygon points="100,120 20,226 180,226" fill="${C.green}"/>
      <polygon points="100,70 22,172 178,172" fill="${C.greenDark}"/>
      <polygon points="100,70 30,166 170,166" fill="${C.greenLight}"/>
      <polygon points="100,30 34,112 166,112" fill="${C.greenDark}"/>
      <polygon points="100,30 42,106 158,106" fill="${C.green}"/>
      <g fill="none" stroke="${C.gold}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 7">
        <path d="M52,96 Q100,124 150,90"/>
        <path d="M38,152 Q100,186 164,146"/>
        <path d="M24,210 Q100,246 178,204"/>
      </g>
      ${baubles}
      ${lights}
      <g class="xmas-glow">
        <polygon points="${starPoints(100, 28, 24, 10)}" fill="${C.gold}" stroke="${C.goldDark}" stroke-width="2"/>
      </g>
    </g>
    ${present(2, 218, 46, 40, C.red, C.gold)}
    ${present(44, 236, 32, 22, C.blue, C.white)}
    ${present(206, 222, 50, 36, C.gold, C.red)}
    ${present(190, 242, 24, 16, C.pink, C.green)}
  </svg>`;
}

export function angel() {
  return `
  <svg class="xmas-angel-art" viewBox="0 0 124 104" aria-hidden="true">
    <g>
      <path d="M54,44 C36,6 4,10 8,30 C10,46 32,54 54,50 Z" fill="${C.white}" stroke="#b9d4f0" stroke-width="2"/>
      <path d="M50,46 C36,40 22,36 14,28 M50,48 C36,46 24,46 16,40" fill="none" stroke="#b9d4f0" stroke-width="1.5"/>
    </g>
    <path d="M56,40 Q72,36 78,46 L92,90 Q66,100 40,90 Z" fill="${C.white}" stroke="${C.gold}" stroke-width="2"/>
    <path d="M42,88 Q66,98 91,88" fill="none" stroke="${C.gold}" stroke-width="4"/>
    <circle cx="66" cy="28" r="11" fill="${C.skin}"/>
    <circle cx="58" cy="22" r="5" fill="${C.gold}"/>
    <circle cx="62" cy="18" r="5" fill="${C.gold}"/>
    <circle cx="69" cy="17" r="5" fill="${C.gold}"/>
    <circle cx="56" cy="29" r="5" fill="${C.gold}"/>
    <circle cx="70" cy="27" r="1.4" fill="#333"/>
    <circle cx="72" cy="32" r="2.5" fill="${C.pink}" opacity=".5"/>
    <ellipse class="xmas-glow" cx="66" cy="8" rx="12" ry="3.5" fill="none" stroke="${C.gold}" stroke-width="3"/>
    <path d="M66,48 L84,40" stroke="${C.skin}" stroke-width="5" stroke-linecap="round"/>
    <path d="M76,40 L106,30 L116,20 L118,38 L106,34 L78,44 Z" fill="${C.gold}" stroke="${C.goldDark}" stroke-width="1.5"/>
    <g fill="${C.goldDark}" font-size="14" font-family="serif">
      <text x="110" y="14">♪</text>
      <text x="100" y="6">♫</text>
    </g>
  </svg>`;
}

// A reindeer facing right, with its body centred on (x, y).
function reindeer(x, y, lead) {
  const nose = lead ? `<circle class="xmas-glow" cx="49" cy="-20" r="4.5" fill="${C.red}"/>` : '<circle cx="49" cy="-20" r="3.5" fill="#2a1a10"/>';
  return `
  <g transform="translate(${x} ${y})">
    <g>
      <g stroke="${C.brown}" stroke-width="5" stroke-linecap="round">
        <line x1="-18" y1="6" x2="-26" y2="28"/>
        <line x1="-12" y1="6" x2="-6" y2="28"/>
        <line x1="14" y1="6" x2="22" y2="28"/>
        <line x1="20" y1="6" x2="30" y2="26"/>
      </g>
      <ellipse cx="0" cy="0" rx="27" ry="12" fill="${C.brown}"/>
      <ellipse cx="2" cy="5" rx="18" ry="6" fill="${C.tan}"/>
      <ellipse cx="-27" cy="-6" rx="5" ry="3" fill="${C.tan}"/>
      <path d="M14,-6 L30,-26 L38,-20 L26,4 Z" fill="${C.brown}"/>
      <path d="M34,-30 L30,-46 L24,-52 M30,-46 L34,-55 M31,-40 L24,-42 M38,-31 L41,-48 L37,-57 M41,-48 L47,-54 M40,-41 L46,-43" fill="none" stroke="${C.tan}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="41" cy="-24" rx="10" ry="7" fill="${C.brown}" transform="rotate(20 41 -24)"/>
      <ellipse cx="33" cy="-29" rx="5" ry="2.5" fill="${C.tan}" transform="rotate(-30 33 -29)"/>
      <circle cx="41" cy="-27" r="1.6" fill="#111"/>
      ${nose}
      <path d="M-4,-12 L-4,12" stroke="${C.red}" stroke-width="6"/>
      <circle cx="-4" cy="13" r="3.5" fill="${C.gold}"/>
      <path d="M22,-12 Q28,-8 30,-16" fill="none" stroke="${C.red}" stroke-width="4"/>
      <circle cx="28" cy="-10" r="2.5" fill="${C.gold}"/>
    </g>
  </g>`;
}

export function sleigh() {
  const herd = [[214, 74], [304, 66], [394, 74], [484, 66]];
  const reins = [[127, 60], ...herd.map(([x, y]) => [x - 4, y - 4])].map((p) => p.join(',')).join(' ');
  const sparkles = Array.from({ length: 9 }, (_, i) =>
    `<polygon points="${starPoints(-12 - i * 9, 100 - (i % 3) * 14 + i * 2, 6 - i * 0.4, 2.2)}" fill="${C.gold}"/>`).join('');

  return `
  <svg class="xmas-sleigh-art" viewBox="-100 -10 630 150" aria-hidden="true">
    ${sparkles}
    <ellipse cx="45" cy="56" rx="30" ry="24" fill="${C.redDark}"/>
    ${present(28, 32, 18, 16, C.green, C.gold)}
    ${present(50, 28, 14, 18, C.blue, C.white)}
    <path d="M70,74 Q70,40 94,40 Q116,40 114,74 Z" fill="${C.red}"/>
    <rect x="72" y="60" width="42" height="6" fill="#222"/>
    <rect x="89" y="59" width="9" height="8" fill="none" stroke="${C.gold}" stroke-width="2"/>
    <circle cx="96" cy="32" r="11" fill="${C.skin}"/>
    <path d="M84,32 Q86,54 97,56 Q108,54 109,32 Q97,42 84,32 Z" fill="${C.fur}"/>
    <circle cx="103" cy="32" r="2.6" fill="#e88"/>
    <circle cx="100" cy="27" r="1.3" fill="#222"/>
    <path d="M85,24 Q90,6 108,10 L122,22 Q112,16 106,22 Z" fill="${C.red}"/>
    <rect x="83" y="20" width="27" height="7" rx="3.5" fill="${C.fur}"/>
    <circle cx="122" cy="23" r="5" fill="${C.fur}"/>
    <path d="M102,50 L124,58" stroke="${C.red}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="127" cy="60" r="5" fill="${C.greenDark}"/>
    <polyline points="${reins}" fill="none" stroke="${C.gold}" stroke-width="2"/>
    <path d="M20,64 L138,64 Q150,64 148,80 L136,102 L34,102 Q14,100 18,80 Z" fill="${C.red}" stroke="${C.redDark}" stroke-width="2"/>
    <path d="M24,72 L144,72" stroke="${C.gold}" stroke-width="3"/>
    <path d="M136,64 Q166,56 160,40 Q155,30 147,38" fill="none" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    <path d="M46,102 L46,120 M122,102 L122,120" stroke="${C.goldDark}" stroke-width="4"/>
    <path d="M0,120 L150,120 Q172,120 170,102" fill="none" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    ${herd.map(([x, y], i) => reindeer(x, y, i === herd.length - 1)).join('')}
  </svg>`;
}

// A holly leaf, pointing along the x axis from the origin.
const HOLLY_LEAF = 'M0,0 L5,-4 L8,-2 L12,-7 L15,-4 L19,-8 L21,-4 L28,0 L21,4 L19,8 L15,4 L12,7 L8,2 L5,4 Z';

function hollyLeaf(x, y, angle, fill) {
  return `
    <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(0)})">
      <path d="${HOLLY_LEAF}" fill="${fill}" stroke="${C.greenDark}" stroke-width="1" stroke-linejoin="round"/>
      <path d="M2,0 L24,0" stroke="${C.greenLight}" stroke-width="1"/>
    </g>`;
}

function berries(x, y) {
  return [[0, 0], [5, -3], [5, 3]].map(([dx, dy]) => `
    <circle cx="${x + dx}" cy="${y + dy}" r="3.5" fill="${C.red}" stroke="${C.redDark}" stroke-width="1"/>
    <circle cx="${x + dx - 1}" cy="${y + dy - 1}" r="1" fill="${C.white}" opacity=".7"/>`).join('');
}

// A red bow, tied at (x, y).
function bow(x, y) {
  return `
    <g transform="translate(${x} ${y})">
      <path d="M-2,4 L-12,30 L-7,27 L-4,32 Z M2,4 L12,30 L7,27 L4,32 Z" fill="${C.redDark}"/>
      <path d="M0,0 C-8,-12 -24,-10 -22,0 C-20,8 -8,6 0,0 Z M0,0 C8,-12 24,-10 22,0 C20,8 8,6 0,0 Z" fill="${C.red}" stroke="${C.redDark}" stroke-width="1.5"/>
      <rect x="-5" y="-5" width="10" height="10" rx="3" fill="${C.redDark}"/>
    </g>`;
}

// A garland of holly, `count` swags wide, with a red bow where it's hung up.
export function garland(count, spacing) {
  const top = 8;
  const dip = 44;
  let rope = `M0,${top}`;
  let holly = '';
  let bows = '';
  for (let i = 0; i < count; i++) {
    const x0 = i * spacing;
    const x1 = x0 + spacing / 2;
    rope += ` Q${x1},${dip} ${x0 + spacing},${top}`;
    // Leaves along the swag, alternately above and below it.
    for (let t = 0.06, j = 0; t < 1; t += 0.08, j++) {
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t ** 2 * (x0 + spacing);
      const y = (1 - t) ** 2 * top + 2 * (1 - t) * t * dip + t ** 2 * top;
      const tangent = Math.atan2(2 * (1 - t) * (dip - top) + 2 * t * (top - dip), spacing) * 180 / Math.PI;
      holly += hollyLeaf(x, y, tangent + (j % 2 ? 40 : -40) + (j % 3 ? 0 : 180), j % 4 ? C.green : C.greenLight);
      if (j % 3 === 1) {
        holly += berries(Math.round(x), Math.round(y));
      }
    }
    bows += bow(x0, top);
  }
  bows += bow(count * spacing, top);
  return `
  <svg class="xmas-garland" width="${count * spacing}" height="64" aria-hidden="true">
    <path d="${rope}" fill="none" stroke="${C.greenDark}" stroke-width="5"/>
    ${holly}
    ${bows}
  </svg>`;
}

// Snow drifted against the bottom of the window.
export function drift() {
  return `
  <svg class="xmas-drift" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0,30 Q80,6 170,26 T340,22 T520,28 T700,18 T880,30 T1050,20 T1200,26 L1200,60 L0,60 Z" fill="${C.white}" stroke="#cfe0f2" stroke-width="3"/>
  </svg>`;
}

// A Santa hat, used as a CSS background on the avatars and the logo.
export const SANTA_HAT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 72">
  <path d="M12,54 C18,24 40,6 64,9 C82,11 92,24 92,40 L82,44 C78,32 72,28 66,32 L86,54 Z" fill="${C.red}"/>
  <path d="M64,9 C82,11 92,24 92,40 L82,44 C80,28 74,16 64,9 Z" fill="${C.redDark}"/>
  <rect x="4" y="48" width="90" height="18" rx="9" fill="${C.fur}"/>
  <circle cx="89" cy="42" r="10" fill="${C.fur}"/>
</svg>`;

// A Santa beard and moustache, for the employee of the week's moustache.
export const SANTA_BEARD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 90">
  <path d="M8,10 C4,40 18,70 36,80 C42,88 58,88 64,80 C82,70 96,40 92,10 C84,26 70,32 60,30 C56,40 44,40 40,30 C30,32 16,26 8,10 Z" fill="${C.fur}" stroke="#d8d2c4" stroke-width="2"/>
  <path d="M26,40 Q38,46 50,58 Q62,46 74,40 M34,62 Q50,74 66,62" fill="none" stroke="#d8d2c4" stroke-width="2" stroke-linecap="round"/>
  <path d="M50,22 C40,12 22,14 14,26 C26,24 38,30 50,32 C62,30 74,24 86,26 C78,14 60,12 50,22 Z" fill="${C.white}" stroke="#d8d2c4" stroke-width="2"/>
</svg>`;

// Reindeer antlers with a sprig of holly, for everyone else.
export const ANTLERS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60">
  <g fill="none" stroke="${C.tan}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M38,58 C30,40 26,26 14,8 M28,32 L8,26 M33,44 L18,46 M22,20 L28,4"/>
    <path d="M82,58 C90,40 94,26 106,8 M92,32 L112,26 M87,44 L102,46 M98,20 L92,4"/>
  </g>
  <path d="M44,52 Q52,40 60,50 Q50,52 44,52 Z" fill="${C.green}"/>
  <path d="M76,52 Q68,40 60,50 Q70,52 76,52 Z" fill="${C.green}"/>
  <circle cx="57" cy="51" r="4" fill="${C.red}"/>
  <circle cx="64" cy="52" r="4" fill="${C.red}"/>
  <circle cx="60" cy="46" r="4" fill="${C.red}"/>
</svg>`;
