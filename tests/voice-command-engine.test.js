const test=require('node:test');
const assert=require('node:assert/strict');
const Voice = require('../src/js/engines/voice-command-engine.js');

test('recognizes English spoken arithmetic independent of UI language',()=>{
  assert.equal(Voice.parse('two plus two').expression,'2+2');
  assert.equal(Voice.parse('what is twenty five times four').expression,'25×4');
});
test('recognizes Egyptian Arabic spoken arithmetic',()=>{
  assert.equal(Voice.parse('اتنين جمع اتنين').expression,'2+2');
  assert.equal(Voice.parse('اتنين زائد اتنين').expression,'2+2');
  assert.equal(Voice.parse('خمسة في ثلاثة').expression,'5×3');
});
test('normalizes Arabic and Western digit forms and decimals',()=>{
  assert.equal(Voice.parse('٢ زائد ٢').expression,'2+2');
  assert.equal(Voice.parse('one point five plus two').expression,'1.5+2');
});
test('supports common scientific voice phrases',()=>{
  assert.equal(Voice.parse('square root of nine').expression,'√(9)');
  assert.equal(Voice.parse('five squared').expression,'5^2');
  assert.equal(Voice.parse('sin thirty').expression,'sin(30)');
  assert.equal(Voice.parse('cos sixty').expression,'cos(60)');
  assert.equal(Voice.parse('جتا ستين').expression,'cos(60)');
});
test('keeps explicit clear and undo commands',()=>{
  assert.deepEqual(Voice.parse('clear all'),{action:'clear'});
  assert.deepEqual(Voice.parse('تراجع'),{action:'back'});
});
test('does not accept unrelated speech as a calculation',()=>{
  assert.equal(Voice.parse('hello how are you'),null);
});

test('voice commands navigate app sections in Arabic and English',()=>{
  assert.deepEqual(Voice.parse('افتح الحاسبه العلميه'),{action:'mode',value:'sci'});
  assert.deepEqual(Voice.parse('open converter'),{action:'mode',value:'conv'});
  assert.deepEqual(Voice.parse('افتح الادوات'),{action:'mode',value:'tools'});
  assert.deepEqual(Voice.parse('open history'),{action:'mode',value:'history'});
  assert.deepEqual(Voice.parse('open calculator'),{action:'mode',value:'std'});
});
test('voice commands include spoken-result playback',()=>{
  assert.deepEqual(Voice.parse('read result'),{action:'speak'});
});

test('spoken trigonometric commands produce expressions accepted by the calculator engine',()=>{
  const Engine = require('../src/js/engines/expression-engine.js');
  assert.ok(Math.abs(Engine.evaluate(Voice.parse('sin thirty').expression)-0.5)<1e-12);
  assert.ok(Math.abs(Engine.evaluate(Voice.parse('cos sixty').expression)-0.5)<1e-12);
});
