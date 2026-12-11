const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const icon = fs.readFileSync('icon.svg', 'utf8');

test('premium settings expose shape, density, motion and typography controls', () => {
  for (const id of ['sShape', 'sDensity', 'sMotion', 'sFontSize']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  for (const key of ['calcShape', 'calcDensity', 'calcMotion', 'calcFontSize']) {
    assert.ok(html.includes(key), key + ' preference must persist');
  }
});

test('3D depth settings remain available with accessible flat fallback', () => {
  assert.match(html, /id="sDepth"/);
  assert.match(html, /id="sDepthLevel"/);
  assert.match(html, /data-depth="off"/);
  assert.match(html, /prefers-reduced-motion/);
});

test('application icon is a custom vector calculator with dimensional layers', () => {
  assert.match(icon, /<svg/);
  assert.match(icon, /linearGradient/);
  assert.match(icon, /filter id="shadow"/);
  assert.match(icon, /id="display"/);
  assert.match(icon, /id="blueKey"/);
});
