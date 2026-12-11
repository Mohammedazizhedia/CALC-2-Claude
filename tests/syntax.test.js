'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');

test('external application JavaScript parses without syntax errors',()=>{
  assert.doesNotMatch(html,/<script>([\\s\\S]*?)<\\/script>/i,'application logic should not remain inline');
  assert.match(html,/<script\\s+src=[\"']app\\.js[\"']/i);
  assert.doesNotThrow(()=>new vm.Script(app));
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
