const test=require('node:test');
const assert=require('node:assert/strict');
const Expression=require('../expression-engine');
global.CalcExpressionEngine=Expression;
const Graph=require('../graph-engine');

test('graph engine safely samples polynomial and implicit multiplication functions',()=>{
  const square=Graph.sample('x^2',{xMin:-2,xMax:2,points:100});
  assert.equal(square.points.length,101);
  assert.ok(square.points.some(p=>p&&Math.abs(p.x)<1e-10&&Math.abs(p.y)<1e-10));
  const linear=Graph.sample('2x+1',{xMin:-1,xMax:1,points:100});
  assert.ok(linear.points.some(p=>p&&Math.abs(p.x)<1e-10&&Math.abs(p.y-1)<1e-10));
});
test('graph engine respects angle mode and isolates undefined samples',()=>{
  const degrees=Graph.sample('sin(x)',{xMin:0,xMax:180,points:180,degrees:true});
  const radians=Graph.sample('sin(x)',{xMin:0,xMax:Math.PI,points:180,degrees:false});
  assert.ok(Math.abs(degrees.points[90].y-1)<1e-9);
  assert.ok(Math.abs(radians.points[90].y-1)<1e-9);
  const tangent=Graph.sample('tan(x)',{xMin:80,xMax:100,points:200,degrees:true});
  assert.ok(tangent.points.some(p=>p===null));
});
test('graph engine plots multiple functions together and limits plot count',()=>{
  const plots=Graph.sampleMany('x^2\nsin(x)\n2x+1',{xMin:-2,xMax:2,points:100});
  assert.equal(plots.length,3);
  assert.deepEqual(plots.map(p=>p.expression),['x^2','sin(x)','2x+1']);
  assert.throws(()=>Graph.sampleMany('x\nx^2\nsin(x)\ncos(x)\ntan(x)\n2x'));
  assert.throws(()=>Graph.sampleMany('x^2; sin(1)'));
});
test('graph engine rejects unsafe, malformed and unbounded requests',()=>{
  assert.throws(()=>Graph.sample('x;alert(1)'));
  assert.throws(()=>Graph.sample('sin(1)'));
  assert.throws(()=>Graph.sample('x^2',{xMin:5,xMax:5}));
  assert.throws(()=>Graph.sample('x^2',{xMin:-1e12,xMax:1e12}));
});
