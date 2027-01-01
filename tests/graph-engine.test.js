'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Expression = require('../src/js/engines/expression-engine.js');
global.CalcExpressionEngine = Expression;
const Graph = require('../src/js/engines/graph-engine.js');

test('graph engine safely samples repeated x expressions that previously failed', () => {
  for (const expr of ['x*x', 'x+x', 'x-x', 'x/x', 'x^x', 'x(x+1)', '(x+1)(x-1)', '2x+x', 'xsin(x)', 'ex', 'e^x', '√x', '|x|', 'exp(-x^2)']) {
    const res = Graph.sample(expr, { xMin: -2, xMax: 2, points: 200 });
    assert.ok(res.validCount > 0, `Expected valid samples for ${expr}`);
  }
});

test('graph engine strips optional y= and f(x)= assignments', () => {
  const s1 = Graph.sample('y = x^2 - 4', { xMin: -3, xMax: 3, points: 100 });
  assert.equal(s1.expression, 'x^2 - 4');
  const s2 = Graph.sample('f(x) = sin(x)', { xMin: -180, xMax: 180, points: 100 });
  assert.equal(s2.expression, 'sin(x)');
});

test('graph engine respects angle mode and isolates undefined samples', () => {
  const degrees = Graph.sample('sin(x)', { xMin: 0, xMax: 180, points: 180, degrees: true });
  const radians = Graph.sample('sin(x)', { xMin: 0, xMax: Math.PI, points: 180, degrees: false });
  assert.ok(Math.abs(degrees.points[90].y - 1) < 1e-9);
  assert.ok(Math.abs(radians.points[90].y - 1) < 1e-9);
  const tangent = Graph.sample('tan(x)', { xMin: 80, xMax: 100, points: 200, degrees: true });
  assert.ok(tangent.points.some(p => p === null));
});

test('graph engine plots multiple functions together and isolates partial errors', () => {
  const plots = Graph.sampleMany('x^2\nsin(x)\n2x+1', { xMin: -2, xMax: 2, points: 100 });
  assert.equal(plots.length, 3);
  assert.deepEqual(plots.map(p => p.expression), ['x^2', 'sin(x)', '2x+1']);
  assert.throws(() => Graph.sampleMany('x\nx^2\nsin(x)\ncos(x)\ntan(x)\n2x'));
  assert.throws(() => Graph.sampleMany('x^2; sin(1)'));

  const detailed = Graph.sampleManyDetailed('x^2\nbadfunc(x)\n2x+1', { xMin: -2, xMax: 2, points: 100 });
  assert.equal(detailed.series.length, 2);
  assert.equal(detailed.errors.length, 1);
  assert.equal(detailed.errors[0].expression, 'badfunc(x)');
});

test('graph engine rejects unsafe, malformed, blank, and unbounded requests', () => {
  assert.throws(() => Graph.sample('x;alert(1)'));
  assert.throws(() => Graph.sample('sin(1)'));
  assert.throws(() => Graph.sample('x^2', { xMin: '', xMax: 5 }));
  assert.throws(() => Graph.sample('x^2', { xMin: 5, xMax: 5 }));
  assert.throws(() => Graph.sample('x^2', { xMin: -1e12, xMax: 1e12 }));
  const constant = Graph.sample('3', { xMin: -5, xMax: 5, points: 100, allowConstant: true });
  assert.equal(constant.validCount, 101);
});

test('graph engine computes nice axis ticks and robust auto Y ranges', () => {
  const ticks = Graph.niceTicks(-10, 10, 6);
  assert.ok(ticks.includes(0));
  assert.ok(ticks.length >= 4 && ticks.length <= 12);

  const inv = Graph.sample('1/x', { xMin: -5, xMax: 5, points: 500 });
  const range = Graph.computeAutoYRange([inv]);
  assert.ok(range.yMin < 0 && range.yMax > 0);
  assert.ok(range.yMax - range.yMin < 100, 'asymptote spikes must not blow up auto Y range');

  const constant = Graph.sample('5', { xMin: -2, xMax: 2, points: 100, allowConstant: true });
  const cRange = Graph.computeAutoYRange([constant]);
  assert.ok(cRange.yMin < 5 && cRange.yMax > 5);
});

test('graph engine finds real roots and rejects poles/discontinuities', () => {
  const polynomial = Graph.findRoots('x^2-4', { xMin: -3, xMax: 3, points: 600 });
  assert.equal(polynomial.roots.length, 2);
  assert.ok(Math.abs(polynomial.roots[0].x + 2) < 1e-6);
  assert.ok(Math.abs(polynomial.roots[1].x - 2) < 1e-6);

  const sine = Graph.findRoots('sin(x)', { xMin: 0, xMax: 360, points: 720, degrees: true });
  assert.equal(sine.roots.length, 3);
  assert.ok(Math.abs(sine.roots[1].x - 180) < 1e-6);

  assert.equal(Graph.findRoots('tan(x)', { xMin: 80, xMax: 100, points: 800, degrees: true }).roots.length, 0);
  assert.equal(Graph.findRoots('1/x', { xMin: -2, xMax: 2, points: 401 }).roots.length, 0);
  assert.equal(Graph.findRoots('1/(x-0.3)', { xMin: -2, xMax: 2, points: 400 }).roots.length, 0);

  assert.throws(() => Graph.findRoots('x^2', { xMin: 2, xMax: 2 }));
  assert.throws(() => Graph.findRoots('x^2', { tolerance: 0 }));
});

test('graph engine computes accurate numerical derivatives and Simpson definite integrals', () => {
  const fn = Graph.compileFunction('x^2').at;
  assert.ok(Math.abs(Graph.derivativeAt(fn, 3) - 6) < 1e-4);
  assert.ok(Math.abs(Graph.derivativeAt(fn, -2) + 4) < 1e-4);

  const area = Graph.integrate('x^2', { xMin: 0, xMax: 3, steps: 200 });
  assert.ok(Math.abs(area - 9) < 1e-4);

  const sinArea = Graph.integrate('sin(x)', { xMin: 0, xMax: Math.PI, degrees: false, steps: 200 });
  assert.ok(Math.abs(sinArea - 2) < 1e-4);
});
