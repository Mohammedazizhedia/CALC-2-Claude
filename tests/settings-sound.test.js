'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readHtml, readApp } = require('./helpers');

const html = readHtml();
const app = readApp();

test('sound feedback has an accessible settings control', () => {
  assert.match(html, /<b data-i="sound"><\/b><div class="seg" id="sSound"><\/div>/);
  assert.match(app, /sound: 'أصوات التفاعل'/);
  assert.match(app, /sound: 'Key sounds'/);
});

test('sound feedback is opt-in and persisted locally', () => {
  assert.match(app, /sound: ls\('calcSound'\) === 'on'/);
  assert.match(app, /ls\('calcSound', v \? 'on' : 'off'\)/);
});

test('key sounds use Web Audio only when enabled and degrade safely', () => {
  assert.match(app, /if \(!S\.sound\) return/);
  assert.match(app, /window\.AudioContext \|\| window\.webkitAudioContext/);
  assert.match(app, /playSound\(v === 'eq'/);
});
