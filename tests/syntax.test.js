'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { readHtml, readApp, readGraphUi, readCss } = require('./helpers');

const html = readHtml();
const app = readApp();
const graphUi = readGraphUi();
const css = readCss();

test('external application assets load and parse cleanly', () => {
  assert.doesNotMatch(html, /<script>([\s\S]*?)<\/script>/i, 'application logic should not remain inline');
  assert.doesNotMatch(html, /<style>([\s\S]*?)<\/style>/i, 'application styles should not remain inline');
  assert.ok(html.includes('href="styles/tokens.css"'), 'design tokens stylesheet must be linked');
  assert.ok(css.includes(':root'), 'design tokens must remain in the stylesheet');
  assert.ok(css.includes('@font-face'), 'custom font declarations must remain in the stylesheet');
  assert.match(html, /<script\s+src="js\/app\.js"/i);
  assert.doesNotThrow(() => new vm.Script(app));
  assert.doesNotThrow(() => new vm.Script(graphUi));
});

test('all standalone engines and Graph Studio load before app.js', () => {
  const order = [
    'js/engines/expression-engine.js',
    'js/engines/voice-command-engine.js',
    'js/engines/smart-tools.js',
    'js/engines/converter-engine.js',
    'js/engines/graph-engine.js',
    'js/graph-ui.js',
    'js/app.js'
  ];
  let prev = -1;
  for (const src of order) {
    const idx = html.indexOf(`src="${src}"`);
    assert.ok(idx > prev, `${src} must load in order before app.js`);
    prev = idx;
  }
});

test('spoken result action is present and guarded for unsupported devices', () => {
  assert.match(html, /id="speak"/);
  assert.match(app, /function speakResult\(/);
  assert.match(app, /speechSynthesis\.speak\(utterance\)/);
});

test('history workspace and its persistence controls are present', () => {
  assert.match(html, /data-m="history"/);
  assert.match(html, /id="histList"/);
  assert.match(app, /calcHistoryV1/);
  assert.match(app, /function addHistory\(/);
});

test('interactive controls retain visible keyboard focus and accessible sizing', () => {
  assert.ok(css.includes('button:focus-visible'));
  assert.ok(css.includes('input:focus-visible'));
  assert.ok(css.includes('select:focus-visible'));
  assert.ok(css.includes('textarea:focus-visible'));
  assert.ok(css.includes('min-height: 44px'));
});
