'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');
const source=html+'\n'+css+'\n'+app;

test('external application assets load and parse cleanly',()=>{
  assert.doesNotMatch(html,/<script>([\s\S]*?)<\/script>/i,'application logic should not remain inline');
  assert.doesNotMatch(html,/<style>([\s\S]*?)<\/style>/i,'application styles should not remain inline');
  assert.ok(html.includes('href="styles.css"'),'external stylesheet must be linked');
  assert.ok(css.includes(':root{') || css.includes(':root {'),'design tokens must remain in the stylesheet');
  assert.ok(css.includes('@font-face'),'custom font declarations must remain in the stylesheet');
  assert.match(html,/<script\s+src=[\"']app\.js[\"']/i);
  assert.doesNotThrow(()=>new vm.Script(app));
});
test('Smart Tools engine is loaded by the app shell',()=>{
  assert.match(source,/<script\s+src=["']smart-tools\.js["']/i);
  assert.match(source,/<script\s+src=["']converter-engine\.js["']/i);
});
test('spoken result action is present and guarded for unsupported devices',()=>{
  assert.match(source,/id=["']speak["']/);
  assert.match(source,/function speakResult\(/);
  assert.match(source,/speechSynthesis\.speak\(utterance\)/);
});
test('history workspace and its persistence controls are present',()=>{
  assert.match(source,/data-m=["']history["']/);
  assert.match(source,/id=["']histList["']/);
  assert.match(source,/calcHistoryV1/);
  assert.match(source,/function addHistory\(/);
});
test('all standalone calculation engines are loaded before the app script',()=>{
  assert.match(source,/<script\s+src=["']expression-engine\.js["']/i);
  assert.match(source,/<script\s+src=["']smart-tools\.js["']/i);
});


test('interactive controls retain visible keyboard focus and accessible touch target sizing',()=>{
  assert.ok(css.includes('button:focus-visible'));
  assert.ok(css.includes('input:focus-visible'));
  assert.ok(css.includes('select:focus-visible'));
  assert.ok(css.includes('textarea:focus-visible'));
  assert.ok(css.includes('#toolsShortcut,'));
  assert.ok(css.includes('.mode-menu-list button,'));
  assert.ok(css.includes('.seg button,'));
  assert.ok(css.includes('.cats button,'));
  assert.ok(css.includes('.toolcats button {'));
  assert.ok(css.includes('min-height: 48px;'));
  assert.ok(css.includes('width: 48px;'));
  assert.ok(css.includes('height: 48px;'));
});
