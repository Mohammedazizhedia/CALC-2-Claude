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

test('the Figma-generated CALC vector launcher icon uses the approved new brand geometry', () => {
  assert.match(icon, /<svg width="1024" height="1024"/);
  assert.match(icon, /#0B1729/);
  assert.match(icon, /#35E4CC/);
  assert.match(icon, /#F2B765/);
  assert.match(icon, /stroke-linecap="round"/);
});

test('the Figma calculator layout exposes brand, mode switch and section navigation', () => {
  for (const id of ['brand-icon', 'standardModeButton', 'scientificModeButton', 'historyShortcut', 'tabs']) {
    assert.ok(html.includes(id), id + ' must be present');
  }
  for (const mode of ['std', 'graph', 'conv', 'tools']) {
    assert.match(html, new RegExp('data-m="' + mode + '"'));
  }
  assert.ok(app.includes("selectMode('history')"));
  assert.ok(app.includes("selectMode('sci')"));
});
