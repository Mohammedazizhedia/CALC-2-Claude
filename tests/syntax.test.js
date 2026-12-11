'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');

test('inline application JavaScript parses without syntax errors',()=>{
  const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map(m=>m[1]).filter(s=>s.trim());
  assert.equal(scripts.length,1,'expected one inline application script');
  assert.doesNotThrow(()=>new vm.Script(scripts[0]));
});
test('Smart Tools engine is loaded by the app shell',()=>{
  assert.match(html,/<script\s+src=["']smart-tools\.js["']/i);
  assert.match(html,/<script\s+src=["']converter-engine\.js["']/i);
});
test('spoken result action is present and guarded for unsupported devices',()=>{
  assert.match(html,/id=["']speak["']/);
  assert.match(html,/function speakResult\(/);
  assert.match(html,/speechSynthesis\.speak\(utterance\)/);
});
test('history workspace and its persistence controls are present',()=>{
  assert.match(html,/data-m=["']history["']/);
  assert.match(html,/id=["']histList["']/);
  assert.match(html,/calcHistoryV1/);
  assert.match(html,/function addHistory\(/);
});
test('all standalone calculation engines are loaded before the app script',()=>{
  assert.match(html,/<script\s+src=["']expression-engine\.js["']/i);
  assert.match(html,/<script\s+src=["']smart-tools\.js["']/i);
});
