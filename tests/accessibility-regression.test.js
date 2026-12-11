'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');

test('converter value and unit controls expose bilingual accessible names',()=>{
  for(const id of ['vA','uA','vB','uB']) assert.match(html,new RegExp('id=["']+${id}["']'));
  for(const key of ['sourceValue','sourceUnit','convertedValue','targetUnit']){
    assert.match(app,new RegExp(key+':'));
    assert.match(app,new RegExp("setAttribute\\('aria-label',t\\('"+key+"'\\)\\)"));
  }
  assert.match(app,/sourceValue:'القيمة المراد تحويلها'/);
  assert.match(app,/sourceValue:'Value to convert'/);
});

test('graph inputs retain explicit associated labels',()=>{
  for(const id of ['graphExpr','graphXMin','graphXMax','graphYMin','graphYMax']){
    assert.match(html,new RegExp('<label[^>]+for=["']+${id}["']'));
  }
});

test('keyboard focus, reduced motion, and safe-area styles remain available',()=>{
  assert.match(css,/:focus-visible|:focus\\b/);
  assert.match(css,/prefers-reduced-motion/);
  assert.match(css,/safe-area-inset/);
});
