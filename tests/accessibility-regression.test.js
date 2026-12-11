'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');

test('converter value and unit controls expose bilingual accessible names',()=>{
  for(const id of ['vA','uA','vB','uB']) assert.ok(html.includes('id="'+id+'"'));
  for(const key of ['sourceValue','sourceUnit','convertedValue','targetUnit']){
    assert.ok(app.includes(key+':'));
    assert.ok(app.includes("setAttribute('aria-label',t('"+key+"'))"));
  }
  assert.ok(app.includes("sourceValue:'القيمة المراد تحويلها'"));
  assert.ok(app.includes("sourceValue:'Value to convert'"));
});

test('graph inputs retain explicit associated labels',()=>{
  for(const id of ['graphExpr','graphXMin','graphXMax','graphYMin','graphYMax']){
    assert.ok(html.includes('for="'+id+'"'));
  }
});

test('keyboard focus, reduced motion, and safe-area styles remain available',()=>{
  assert.match(css,/:focus-visible|:focus/);
  assert.match(css,/prefers-reduced-motion/);
  assert.match(css,/safe-area-inset/);
});
