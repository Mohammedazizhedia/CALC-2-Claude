'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const C = require('../src/js/engines/converter-engine.js');

test('all converter categories and unit pairs round-trip',()=>{
  C.categories.forEach((category,ci)=>{
    const units=category[1];
    units.forEach((from,fi)=>{
      units.forEach((to,ti)=>{
        const input=17.25;
        const output=C.convert(input,ci,fi,ti);
        const back=C.convert(output,ci,ti,fi);
        assert.ok(Math.abs(back-input)<=Math.max(1,Math.abs(input))*1e-9,
          category[0]+' '+from[0]+' -> '+to[0]);
      });
    });
  });
});
test('temperature affine offsets are correct',()=>{
  assert.ok(Math.abs(C.convert(32,2,1,0))<1e-10);
  assert.ok(Math.abs(C.convert(0,2,0,2)-273.15)<1e-10);
  assert.ok(Math.abs(C.convert(100,2,0,1)-212)<1e-10);
});
test('important metric and local area factors are correct',()=>{
  assert.equal(C.convert(1000,0,0,1),1);
  assert.equal(C.convert(1,0,4,0),1609.344);
  assert.equal(C.convert(1,4,3,0),4200.833);
  assert.equal(C.convert(1,4,4,0),4046.8564224);
});
test('data and time conversions preserve expected units',()=>{
  assert.equal(C.convert(1,7,4,1),1073741824);
  assert.equal(C.convert(2,6,2,0),7200);
});
test('Arabic numerals and Arabic separators are normalized',()=>{
  assert.equal(C.convert('١٬٠٠٠٫٥',0,0,1),1.0005);
  assert.equal(C.convert('۱۰۰۰',0,0,1),1);
});
test('invalid values and unit indexes are rejected',()=>{
  assert.throws(()=>C.convert('',0,0,1),TypeError);
  assert.throws(()=>C.convert('not a number',0,0,1),TypeError);
  assert.throws(()=>C.convert(1,99,0,1),RangeError);
  assert.throws(()=>C.convert(1,0,99,1),RangeError);
});
