import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const raw = await readFile(
  new URL('../src/design/tokens.json', import.meta.url),
);
const spec = JSON.parse(raw);
const source = JSON.parse(
  await readFile(new URL('../src/design/source.json', import.meta.url), 'utf8'),
);
assert.equal(createHash('sha256').update(raw).digest('hex'), source.sha256);
assert.equal(spec.version, source.version);
const luminance = (hex) => {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return c.reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
};
for (const mode of ['light', 'dark'])
  for (const pair of spec.contrastPairs) {
    if (pair.modes && !pair.modes.includes(mode)) continue;
    const [a, b] = [pair.foreground, pair.background].map((k) =>
      luminance(spec.tokens[k][mode]),
    );
    assert.ok(
      (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= pair.minimum,
      `${mode}: ${pair.foreground}/${pair.background}`,
    );
  }
const aliases = {
  bg: 'backgroundPrimary',
  surface: 'surfacePrimary',
  'surface-secondary': 'backgroundSecondary',
  elevated: 'surfaceElevated',
  text: 'textPrimary',
  muted: 'textSecondary',
  tertiary: 'textTertiary',
  accent: 'signatureAccent',
  'brand-ink': 'textLink',
  line: 'borderSubtle',
  'control-border': 'borderStrong',
  'accent-soft': 'backgroundSecondary',
  selection: 'accentSubtle',
  navy: 'backgroundTertiary',
  mark: 'backgroundTertiary',
  positive: 'positive',
  negative: 'negative',
  neutral: 'neutralData',
  disclosure: 'newDisclosure',
  pending: 'pendingEvent',
  error: 'error',
  warning: 'warning',
  information: 'information',
  'on-accent': 'onAccent',
  'bg-canvas': 'backgroundPrimary',
  'bg-card': 'surfacePrimary',
  'bg-secondary': 'backgroundSecondary',
  'bg-elevated': 'surfaceElevated',
  'border-hairline': 'borderSubtle',
  'border-control': 'borderStrong',
  'text-primary': 'textPrimary',
  'text-secondary': 'textSecondary',
  'text-muted': 'textTertiary',
  'text-link': 'textLink',
  'text-on-primary': 'textOnPrimary',
  'text-orange': 'textOrange',
  'fill-primary': 'fillPrimary',
  'fill-primary-hover': 'fillPrimaryHover',
  'brand-outline': 'brandOutline',
  'accent-orange': 'accentOrange',
  'accent-peach': 'accentPeach',
  'tint-orange': 'tintOrange',
  'tint-green': 'tintGreen',
  'band-bg': 'bandBackground',
  'band-card': 'bandCard',
  'band-text': 'bandText',
  'band-muted': 'bandMuted',
  'band-accent': 'bandAccent',
};
const extras = (mode) =>
  mode === 'light'
    ? `  --card-shadow: 0 1px 2px rgba(22, 35, 28, 0.04);\n  --device-bezel: #16231c;\n  --device-ring: rgba(22, 35, 28, 0.12);\n  --device-shadow: 0 24px 60px rgba(22, 35, 28, 0.14), 0 4px 14px rgba(22, 35, 28, 0.06);\n  --band-border: rgba(252, 250, 247, 0.16);\n  --band-phone: #0e1511;\n`
    : `  --card-shadow: none;\n  --device-bezel: #0c0f0d;\n  --device-ring: #41443e;\n  --device-shadow: none;\n  --band-border: #3a5a49;\n  --band-phone: #0e1511;\n`;
const block = (mode) =>
  `  color-scheme: ${mode};\n${Object.entries(aliases)
    .map(([name, key]) => {
      if (name === 'brand-outline' && mode === 'light')
        return '  --brand-outline: transparent;';
      return `  --${name}: ${spec.tokens[key][mode].toLowerCase()};`;
    })
    .join(
      '\n',
    )}\n${extras(mode)}  --icon-light-display: ${mode === 'light' ? 'block' : 'none'};\n  --icon-dark-display: ${mode === 'dark' ? 'block' : 'none'};\n`;
const css = `/* Generated editorial ${spec.version}. Source and SHA-256: src/design/source.json. */\n:root {\n${block('light')}}\n@media (prefers-color-scheme: dark) {\n  :root:not(:has(#theme-light:checked)) {\n${block('dark')}  }\n}\n:root:has(#theme-dark:checked) {\n${block('dark')}}\n`;
const target = new URL('../src/styles/tokens.css', import.meta.url);
const normalize = (value) => value.replace(/\s/g, '');
if (process.argv.includes('--check'))
  assert.equal(
    normalize(await readFile(target, 'utf8')),
    normalize(css),
    'Token CSS drift: run node scripts/c2-tokens.mjs',
  );
else await writeFile(target, css);
console.log(
  `Editorial ${spec.version}: pinned source, ${spec.contrastPairs.length * 2} contrast pairs and generated CSS verified.`,
);
