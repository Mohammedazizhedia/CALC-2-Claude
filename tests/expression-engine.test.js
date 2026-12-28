'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../src/js/engines/expression-engine.js');
const calc = (s, deg = true) => E.evaluate(s, { degrees: deg });

test('operator precedence and right-associative powers', () => {
  assert.equal(calc('1+2×3'), 7);
  assert.equal(calc('2^3^2'), 512);
  assert.equal(calc('-2^2'), -4);
  assert.equal(calc('(-2)^2'), 4);
  assert.equal(calc('2**4'), 16);
});

test('scientific notation parses accurately instead of multiplying by Euler e', () => {
  assert.ok(Math.abs(calc('1e-3') - 0.001) < 1e-12);
  assert.equal(calc('2.5E+3'), 2500);
  assert.ok(Math.abs(calc('1.5e-2+0.005') - 0.02) < 1e-12);
  assert.ok(Math.abs(calc('2e') - 2 * Math.E) < 1e-12);
});

test('percentages support standalone and relative addition/subtraction', () => {
  assert.equal(calc('50%'), 0.5);
  assert.equal(calc('200+10%'), 220);
  assert.equal(calc('200-10%'), 180);
  assert.equal(calc('200×10%'), 20);
});

test('implicit multiplication, constants, Arabic digits, and absolute value bars', () => {
  assert.equal(calc('2(3+4)'), 14);
  assert.equal(calc('2π'), 2 * Math.PI);
  assert.equal(calc('|-5|'), 5);
  assert.equal(calc('2|3-7|'), 8);
  assert.equal(calc('٢×٣+٤'), 10);
  assert.equal(calc('٣٫٥+١٫٥'), 5);
});

test('scientific functions respect angle mode and domains', () => {
  assert.ok(Math.abs(calc('sin(30)') - 0.5) < 1e-12);
  assert.ok(Math.abs(calc('sin(π/6)', false) - 0.5) < 1e-12);
  assert.equal(calc('5!'), 120);
  assert.equal(calc('√(9)'), 3);
  assert.equal(calc('√9'), 3);
  assert.equal(calc('sqrt(16)'), 4);
  assert.equal(calc('cbrt(27)'), 3);
  assert.equal(calc('abs(-42)'), 42);
  assert.ok(Math.abs(calc('exp(1)') - Math.E) < 1e-12);
  assert.throws(() => calc('√(-1)'));
  assert.throws(() => calc('asin(2)'));
});

test('compiled AST evaluator binds variable x safely without regex hacks', () => {
  const fn = E.compile('x*x + x - 2');
  assert.equal(fn.usesX, true);
  assert.equal(fn.evaluate(3), 10);
  assert.equal(fn.evaluate(-2), 0);
  assert.equal(E.evaluate('x(x+1)', { x: 4 }), 20);
});

test('malformed expressions are rejected', () => {
  for (const s of ['1..2', '(1+2', '1+2)', 'sin(30', '1+', '()', '5.5!', '1/0', '|5']) {
    assert.throws(() => calc(s), s);
  }
});

test('inverse trigonometry and logarithms', () => {
  assert.ok(Math.abs(calc('asin(0.5)') - 30) < 1e-12);
  assert.equal(calc('log(100)'), 2);
  assert.equal(calc('ln(e)'), 1);
});
