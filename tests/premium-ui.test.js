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

test('the calculator uses a flat, readable visual baseline without 3D depth controls', () => {
  assert.doesNotMatch(html, /id="sDepth"/);
  assert.doesNotMatch(html, /Depth & 3D effects|التأثيرات ثلاثية الأبعاد/);
  assert.match(html, /font-size:clamp\(1\.85rem/);
  assert.match(html, /voiceStatus/);
  assert.match(html, /prefers-reduced-motion/);
});

test('the existing vector launcher artwork remains preserved pending user reference confirmation', () => {
  assert.match(icon, /<svg/);
  assert.match(icon, /id="display"/);
  assert.match(icon, /id="blueKey"/);
});
