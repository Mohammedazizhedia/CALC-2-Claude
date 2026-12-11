'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('../expression-engine.js');
const calc=(s,deg=true)=>E.evaluate(s,{degrees:deg});

test('operator precedence and right-associative powers',()=>{
  assert.equal(calc('1+2×3'),7);
  assert.equal(calc('2^3^2'),512);
  assert.equal(calc('-2^2'),-4);
  assert.equal(calc('(-2)^2'),4);
});
test('percentages support standalone and relative addition/subtraction',()=>{
  assert.equal(calc('50%'),0.5);
  assert.equal(calc('200+10%'),220);
  assert.equal(calc('200-10%'),180);
  assert.equal(calc('200×10%'),20);
});
test('implicit multiplication and constants',()=>{
  assert.equal(calc('2(3+4)'),14);
  assert.equal(calc('2π'),2*Math.PI);
});
test('scientific functions respect angle mode and domains',()=>{
  assert.ok(Math.abs(calc('sin(30)')-0.5)<1e-12);
  assert.ok(Math.abs(calc('sin(π/6)',false)-0.5)<1e-12);
  assert.equal(calc('5!'),120);
  assert.equal(calc('√(9)'),3);
  assert.throws(()=>calc('√(-1)'));
  assert.throws(()=>calc('asin(2)'));
});
test('malformed expressions are rejected',()=>{
  for(const s of ['1..2','(1+2','1+2)','sin(30','1+','()','5.5!','1/0'])assert.throws(()=>calc(s),s);
});
test('inverse trigonometry and logarithms',()=>{
  assert.ok(Math.abs(calc('asin(0.5)')-30)<1e-12);
  assert.equal(calc('log(100)'),2);
  assert.equal(calc('ln(e)'),1);
});
