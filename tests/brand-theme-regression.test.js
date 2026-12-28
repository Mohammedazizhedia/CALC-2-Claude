'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readHtml, readApp, readGraphUi, readCss, readIcon, readWorkflow } = require('./helpers');

const html = readHtml();
const app = readApp();
const graphUi = readGraphUi();
const css = readCss();
const workflow = readWorkflow();

test('product identity is CALC with BFB.Ai signature in Settings Studio', () => {
  assert.match(html, /<title>CALC<\/title>/);
  assert.match(html, /data-brand="CALC"/);
  assert.match(html, /<strong class="bfb-signature">BFB\.Ai<\/strong>/);
  assert.match(html, /<span class="bfb-tagline">Built For Benefits<\/span>/);
  assert.match(workflow, /npx cap init CALC com\.mohammed\.calculator/);
});

test('dark and light brand icons share the precision graphite and optical teal identity', () => {
  const dark = readIcon('dark');
  const light = readIcon('light');
  for (const svg of [dark, light]) {
    assert.match(svg, /<svg width="1024" height="1024"/);
    assert.match(svg, /<linearGradient/);
    assert.match(svg, /clipPath/);
    assert.match(svg, /#14B8A6|#0D9488|#2DD4BF/);
  }
  assert.match(html, /class="brand-icon brand-icon-dark" src="assets\/icons\/icon\.svg"/);
  assert.match(html, /class="brand-icon brand-icon-light" src="assets\/icons\/icon-light\.svg"/);
  assert.match(css, /\.brand-icon-light\s*\{\s*display:\s*none;\s*\}/);
});

test('black and white remain accent palettes independent from light/dark appearance', () => {
  assert.match(app, /black:\s*\{\s*l:\s*\['#000000', '#FFFFFF'/);
  assert.match(app, /white:\s*\{\s*l:\s*\['#FFFFFF', '#0A0A0A'/);
  assert.match(css, /body\[data-t="black"\]/);
  assert.match(css, /body\[data-t="white"\]/);
});

test('normal, matte and glossy finishes plus iPhone/Samsung skins stay independently configurable', () => {
  assert.match(html, /id="sFinish"/);
  assert.match(html, /id="sSkin"/);
  assert.match(css, /body\[data-finish="matte"\]/);
  assert.match(css, /body\[data-finish="gloss"\]/);
  assert.match(css, /body\[data-skin="iphone"\]/);
  assert.match(css, /body\[data-skin="samsung"\]/);
});

test('Graph Studio canvas forces LTR direction so Arabic RTL never flips negative axis labels', () => {
  assert.match(graphUi, /ctx\.direction = 'ltr'/);
  assert.match(graphUi, /ResizeObserver/);
  assert.match(graphUi, /engine\.niceTicks/);
  assert.match(graphUi, /engine\.isDiscontinuityJump/);
  assert.match(graphUi, /engine\.findRoots/);
});

test('Smart Tools passes result labels through toolLabel so raw pipe strings never leak', () => {
  assert.match(app, /label\.textContent = toolLabel\(RESULT_LABELS\[k\] \|\| k\)/);
});

test('landscape keypad grid is scoped strictly to std and sci modes without !important', () => {
  assert.match(css, /body\[data-mode="std"\] #calc,\s*body\[data-mode="sci"\] #calc\s*\{\s*display:\s*grid;/);
  assert.doesNotMatch(css, /#calc\s*\{\s*display:\s*grid\s*!important/);
});

test('CI delegates build, audit, and Android prep to scripts/*.mjs', () => {
  assert.match(workflow, /npm run verify/);
  assert.match(workflow, /node scripts\/verify-audit\.mjs/);
  assert.match(workflow, /node scripts\/prepare-android\.mjs/);
});
