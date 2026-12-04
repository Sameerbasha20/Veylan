// Generates client/src/styles/palettes.css (hex + rgb channel vars per palette) and checks contrast.
import { writeFileSync } from 'node:fs';

const palettes = {
  // Default: Veylan navy with a muted, print-like blue (no electric blue or neon cyan).
  original: {
    'navy-950': '#0b1220', 'navy-900': '#101a2e', 'navy-800': '#16233d', 'navy-700': '#1f3152', 'navy-600': '#2c4268',
    blue: '#2b5797', 'blue-600': '#22487e', 'blue-soft': '#a9bfdf', cyan: '#c4d5ec', 'blue-tint': '#edf1f7', tint: '#e3e9f2',
    ink: '#121826', slate: '#4a5263', muted: '#737b8a', line: '#e3e6eb', mist: '#f5f6f8',
  },
  // Deep ink navy with a brass accent: established, financial-firm feel.
  harbor: {
    'navy-950': '#070d16', 'navy-900': '#0c1624', 'navy-800': '#13233a', 'navy-700': '#1c3150', 'navy-600': '#2a4366',
    blue: '#9a6820', 'blue-600': '#7f5418', 'blue-soft': '#e3c48f', cyan: '#dcc08f', 'blue-tint': '#f7f0e4', tint: '#efe6d6',
    ink: '#141a24', slate: '#4a5260', muted: '#727a86', line: '#e7e3dc', mist: '#f7f5f1',
  },
  // Forest green with a sage accent: calm, trustworthy, not "tech blue".
  evergreen: {
    'navy-950': '#04120e', 'navy-900': '#081c16', 'navy-800': '#0e2b22', 'navy-700': '#163a2f', 'navy-600': '#224d3f',
    blue: '#1f7a5c', 'blue-600': '#17644b', 'blue-soft': '#9fd6bf', cyan: '#b8dccb', 'blue-tint': '#e8f4ee', tint: '#dcefe5',
    ink: '#0f1d18', slate: '#435249', muted: '#6c7a72', line: '#e1e8e4', mist: '#f3f7f5',
  },
  // Charcoal with a signal-orange accent: bold, engineering-led.
  graphite: {
    'navy-950': '#0b0c0e', 'navy-900': '#121417', 'navy-800': '#1b1e22', 'navy-700': '#262a30', 'navy-600': '#363b43',
    blue: '#c4461a', 'blue-600': '#a63a14', 'blue-soft': '#f5b08f', cyan: '#e8b590', 'blue-tint': '#fbeee7', tint: '#f4e3d9',
    ink: '#16181b', slate: '#4b4f56', muted: '#73777e', line: '#e6e4e1', mist: '#f6f5f3',
  },
  // Slate blue-grey with a teal accent: modern but understated.
  tidewater: {
    'navy-950': '#081419', 'navy-900': '#0d1d24', 'navy-800': '#142b35', 'navy-700': '#1d3a46', 'navy-600': '#2a4d5b',
    blue: '#0f7c80', 'blue-600': '#0b6669', 'blue-soft': '#93d3d1', cyan: '#a9d6d2', 'blue-tint': '#e6f4f4', tint: '#d8eeee',
    ink: '#0f1c21', slate: '#44545a', muted: '#6d7b80', line: '#e0e7e9', mist: '#f3f7f8',
  },
  // Navy with a deep burgundy accent: traditional, law-firm calm.
  oxford: {
    'navy-950': '#0a1120', 'navy-900': '#0f192d', 'navy-800': '#16233c', 'navy-700': '#203250', 'navy-600': '#2d4366',
    blue: '#9b2f3e', 'blue-600': '#822634', 'blue-soft': '#e6b3ba', cyan: '#dfb9be', 'blue-tint': '#f8edef', tint: '#f1e2e4',
    ink: '#131a26', slate: '#4b5262', muted: '#747b89', line: '#e7e3e4', mist: '#f7f5f5',
  },
  // Navy with a copper accent: warmer than brass, a little more modern.
  copper: {
    'navy-950': '#0a111d', 'navy-900': '#0f1a2a', 'navy-800': '#16253a', 'navy-700': '#20334d', 'navy-600': '#2d4565',
    blue: '#a4512b', 'blue-600': '#8a4322', 'blue-soft': '#eebb9f', cyan: '#e3bfa8', 'blue-tint': '#faefe8', tint: '#f3e4da',
    ink: '#141a24', slate: '#4b5260', muted: '#747a86', line: '#e8e3df', mist: '#f8f5f2',
  },
  // Navy with a quiet steel blue: the closest to Veylan navy, softer and greyer.
  steel: {
    'navy-950': '#0b1119', 'navy-900': '#111a26', 'navy-800': '#192535', 'navy-700': '#233347', 'navy-600': '#31465e',
    blue: '#3a6383', 'blue-600': '#2f526e', 'blue-soft': '#b2c6d6', cyan: '#c3d2de', 'blue-tint': '#edf2f6', tint: '#e2e9ef',
    ink: '#121923', slate: '#4a5361', muted: '#737b88', line: '#e2e6ea', mist: '#f5f7f8',
  },
  // Navy with a muted sage green: fresh, calm and still corporate.
  sage: {
    'navy-950': '#0a121c', 'navy-900': '#0f1a27', 'navy-800': '#162637', 'navy-700': '#20344a', 'navy-600': '#2d4762',
    blue: '#3f6e55', 'blue-600': '#335b46', 'blue-soft': '#b4d3c1', cyan: '#c2d9cb', 'blue-tint': '#edf4f0', tint: '#e1ece6',
    ink: '#131a22', slate: '#4a535e', muted: '#737b86', line: '#e2e7e4', mist: '#f5f7f6',
  },
  // Deep plum base with an antique gold accent: premium, boutique.
  plum: {
    'navy-950': '#140a16', 'navy-900': '#1d1020', 'navy-800': '#2a172e', 'navy-700': '#3a213f', 'navy-600': '#4f2f55',
    blue: '#8a5a12', 'blue-600': '#734a0e', 'blue-soft': '#e8c98f', cyan: '#e2c59a', 'blue-tint': '#f8f1e6', tint: '#f0e6dc',
    ink: '#1c141e', slate: '#544a57', muted: '#7d7380', line: '#e9e3e8', mist: '#f8f5f7',
  },
  // Indigo base with a coral accent: friendly and current, still serious.
  indigo: {
    'navy-950': '#0d0c24', 'navy-900': '#141235', 'navy-800': '#1d1a47', 'navy-700': '#29255c', 'navy-600': '#3a3577',
    blue: '#c2413a', 'blue-600': '#a5352f', 'blue-soft': '#f5b3ad', cyan: '#f0bdb5', 'blue-tint': '#fcefed', tint: '#f6e2df',
    ink: '#16152a', slate: '#4c4b62', muted: '#75748a', line: '#e5e4ec', mist: '#f6f6f9',
  },
  // Deep teal base with an amber accent: confident, a little unexpected.
  ocean: {
    'navy-950': '#03181a', 'navy-900': '#062226', 'navy-800': '#0b3036', 'navy-700': '#123f46', 'navy-600': '#1d535c',
    blue: '#a85d00', 'blue-600': '#8d4e00', 'blue-soft': '#f3c88a', cyan: '#ecc995', 'blue-tint': '#fbf1e4', tint: '#f3e6d4',
    ink: '#0e1d20', slate: '#43555a', muted: '#6c7d81', line: '#dfe8e8', mist: '#f3f7f7',
  },
  // Espresso brown base with a burnt orange accent: warm, grounded, very un-"tech".
  espresso: {
    'navy-950': '#140e0a', 'navy-900': '#1d1510', 'navy-800': '#2a1f18', 'navy-700': '#3a2c22', 'navy-600': '#503e31',
    blue: '#b4501d', 'blue-600': '#984318', 'blue-soft': '#f2b993', cyan: '#e9c3a6', 'blue-tint': '#fbf0e9', tint: '#f3e5da',
    ink: '#1d1612', slate: '#564b43', muted: '#80756c', line: '#ebe4de', mist: '#f9f6f3',
  },
  // Royal blue base with a bright sky accent: brighter, energetic corporate blue.
  royal: {
    'navy-950': '#06123a', 'navy-900': '#0a1a4d', 'navy-800': '#10245f', 'navy-700': '#183275', 'navy-600': '#24448f',
    blue: '#1a5fd0', 'blue-600': '#144fb0', 'blue-soft': '#9cc2ff', cyan: '#b3d1ff', 'blue-tint': '#eaf2ff', tint: '#dde9fb',
    ink: '#0f1630', slate: '#46506a', muted: '#707a92', line: '#e1e6ef', mist: '#f4f7fc',
  },
  // Near-black base with a crimson accent: bold and high-contrast.
  onyx: {
    'navy-950': '#08080a', 'navy-900': '#0f0f12', 'navy-800': '#18181c', 'navy-700': '#232328', 'navy-600': '#323238',
    blue: '#c8102e', 'blue-600': '#a80d26', 'blue-soft': '#f5a3b0', cyan: '#f0b3bc', 'blue-tint': '#fdecef', tint: '#f6e0e4',
    ink: '#131316', slate: '#4b4b52', muted: '#75757c', line: '#e6e6e8', mist: '#f6f6f7',
  },
};
export const names = Object.keys(palettes);

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => {
  const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };

const withRgb = ['navy-950', 'navy-900', 'navy-800', 'navy-700', 'navy-600', 'blue', 'blue-600', 'blue-soft', 'cyan', 'blue-tint', 'tint'];
const block = (p) => Object.entries(p).map(([k, v]) => `  --${k}: ${v};${withRgb.includes(k) ? ` --${k}-rgb: ${rgb(v).join(', ')};` : ''}`).join('\n');

let css = `/* Colour palettes. Generated by scripts/build-palettes.mjs (node scripts/build-palettes.mjs src/styles/palettes.css), do not edit by hand.\n   Preview any palette with ?palette=<name>; ?palette=off clears the preview. */\n`;
for (const [name, p] of Object.entries(palettes)) {
  css += `\n${name === 'original' ? ':root' : `:root[data-palette='${name}']`} {\n${block(p)}\n}\n`;
  console.log(name.padEnd(10), 'white on accent', ratio('#ffffff', p.blue), '| accent on white', ratio(p.blue, '#ffffff'),
    '| cyan on navy-900', ratio(p.cyan, p['navy-900']), '| white on navy-800', ratio('#ffffff', p['navy-800']));
}
writeFileSync(process.argv[2], css);
