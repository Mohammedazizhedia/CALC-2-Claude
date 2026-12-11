'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');

test('inline application JavaScript parses without syntax errors',()=>{
  const scripts=[...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)]
    .map(m=>m[1]).filter(s=>s.trim());
  assert.equal(scripts.length,1,'expected one inline application script');
  assert.doesNotThrow(()=>new vm.Script(scripts[0]));
});
test('Smart Tools engine is loaded by the app shell',()=>{
  assert.match(html,/<script\\s+src=["']smart-tools\\.js["']/i);
});
