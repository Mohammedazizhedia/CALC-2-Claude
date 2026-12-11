const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');
const source=html+'\n'+css+'\n'+app;
const icon = fs.readFileSync('icon.svg', 'utf8');

test('premium settings expose shape, density, motion and typography controls', () => {
  for (const id of ['sShape', 'sDensity', 'sMotion', 'sFontSize']) {
    assert.match(source, new RegExp('id="' + id + '"'));
  }
  for (const key of ['calcShape', 'calcDensity', 'calcMotion', 'calcFontSize']) {
    assert.ok(source.includes(key), key + ' preference must persist');
  }
});

test('the calculator uses a flat, readable visual baseline without 3D depth controls', () => {
  assert.doesNotMatch(source, /id="sDepth"/);
  assert.doesNotMatch(source, /Depth & 3D effects|التأثيرات ثلاثية الأبعاد/);
  assert.match(source, /font-size:clamp\(1\.85rem/);
  assert.match(source, /voiceStatus/);
  assert.match(source, /prefers-reduced-motion/);
});

test('the existing vector launcher artwork remains preserved pending user reference confirmation', () => {
  assert.match(icon, /<svg/);
  assert.match(icon, /id="display"/);
  assert.match(icon, /id="blueKey"/);
});
