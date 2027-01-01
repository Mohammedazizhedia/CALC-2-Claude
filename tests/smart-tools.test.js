'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const T = require('../src/js/engines/smart-tools.js');

test('percentage calculations',()=>{
  assert.equal(T.percentageOf(200,10).amount,20);
  assert.equal(T.adjustByPercent(200,10,'increase').result,220);
  assert.equal(T.adjustByPercent(200,10,'decrease').result,180);
});
test('Arabic-Indic digits and Arabic decimal separators are accepted',()=>{
  assert.equal(T.percentageOf('١٬٠٠٠٫٥','١٠').amount,100.05);
  assert.equal(T.tax('۱۰۰۰','۱۴').gross,1140);
});
test('discount and tax are explicit',()=>{
  assert.deepEqual([T.discount(1000,15).discount,T.discount(1000,15).final],[150,850]);
  assert.deepEqual([T.tax(1000,14).tax,T.tax(1000,14).gross],[140,1140]);
});
test('markup and margin are not conflated',()=>{
  const p=T.profit(80,100);
  assert.equal(p.markupPercent,25);
  assert.equal(p.marginPercent,20);
  assert.equal(T.priceFromMargin(80,20).sellingPrice,100);
});
test('installment at zero interest',()=>{
  const r=T.installment({principal:12000,downPayment:2000,annualRate:0,months:10});
  assert.equal(r.monthlyPayment,1000);
  assert.equal(r.totalPaid,12000);
  assert.equal(r.financingCost,0);
});
test('installment with reducing-balance interest',()=>{
  const r=T.installment({principal:12000,downPayment:0,annualRate:12,months:12});
  assert.equal(r.monthlyPayment,1066.19);
  assert.ok(r.totalPaid>12000);
});
test('empty numeric fields are rejected instead of treated as zero',()=>{
  assert.throws(()=>T.percentageOf('',10),TypeError);
  assert.throws(()=>T.tax(1000,''),TypeError);
});
test('invalid finance inputs are rejected',()=>{
  assert.throws(()=>T.installment({principal:100,downPayment:100,months:2}),RangeError);
  assert.throws(()=>T.priceFromMargin(100,100),RangeError);
  assert.throws(()=>T.discount(-1,10),RangeError);
  assert.throws(()=>T.discount(100,101),RangeError);
});
test('date differences handle leap days and reverse order',()=>{
  const r=T.durationBetween('2024-02-28','2024-03-01');
  assert.equal(r.totalDays,2);
  assert.equal(T.durationBetween('2024-03-01','2024-02-28').sign,-1);
});
test('date arithmetic clamps end-of-month safely',()=>{
  assert.equal(T.addMonths('2024-01-31',1),'2024-02-29');
  assert.equal(T.addDays('2024-02-28',2),'2024-03-01');
});
test('calendar duration clamps leap-day anniversaries and month ends',()=>{
  const leap=T.durationBetween('2024-02-29','2025-02-28');
  assert.deepEqual([leap.years,leap.months,leap.days,leap.totalDays],[1,0,0,365]);
  const monthEnd=T.durationBetween('2024-01-31','2024-03-30');
  assert.deepEqual([monthEnd.years,monthEnd.months,monthEnd.days],[0,1,30]);
  const reverse=T.durationBetween('2025-02-28','2024-02-29');
  assert.deepEqual([reverse.sign,reverse.years,reverse.months,reverse.days],[-1,1,0,0]);
});
test('invalid calendar dates are rejected',()=>{
  assert.throws(()=>T.parseDate('2025-02-29'),RangeError);
});

test('compound interest calculates balance with and without interest',()=>{
  const zero=T.compoundInterest({principal:1000,monthlyContribution:100,annualRate:0,years:1});
  assert.equal(zero.totalContributed,2200);
  assert.equal(zero.interestEarned,0);
  assert.equal(zero.finalBalance,2200);
  const comp=T.compoundInterest({principal:10000,monthlyContribution:500,annualRate:12,years:2});
  assert.equal(comp.totalContributed,22000);
  assert.ok(comp.interestEarned>0);
  assert.ok(Math.abs(comp.finalBalance-(comp.totalContributed+comp.interestEarned))<0.02);
  assert.throws(()=>T.compoundInterest({principal:0,monthlyContribution:0,annualRate:5,years:1}));
});

test('split bill includes tip and divides per person',()=>{
  const res=T.splitBill({total:500,tipPercent:10,people:5});
  assert.equal(res.tipAmount,50);
  assert.equal(res.grandTotal,550);
  assert.equal(res.perPerson,110);
  assert.throws(()=>T.splitBill({total:100,tipPercent:10,people:0}));
});

test('quadratic solver handles real, repeated, complex, and linear equations',()=>{
  const two=T.quadratic(1,-5,6);
  assert.equal(two.discriminant,1);
  assert.equal(two.root1,3);
  assert.equal(two.root2,2);
  const one=T.quadratic(1,-2,1);
  assert.equal(one.discriminant,0);
  assert.equal(one.root1,1);
  const complex=T.quadratic(1,0,1);
  assert.equal(complex.rootType,'Complex roots');
  assert.match(complex.root1,/i/);
  const linear=T.quadratic(0,2,-8);
  assert.equal(linear.rootType,'Linear');
  assert.equal(linear.root1,4);
  assert.throws(()=>T.quadratic(0,0,5));
});

test('unit price comparator identifies better offer and savings',()=>{
  const cmp=T.unitPriceCompare({priceA:45,qtyA:500,priceB:82,qtyB:1000});
  assert.equal(cmp.betterOffer,'Option B');
  assert.ok(cmp.savingsPercent>8);
  assert.equal(T.unitPriceCompare({priceA:10,qtyA:100,priceB:20,qtyB:200}).betterOffer,'Equal');
  assert.throws(()=>T.unitPriceCompare({priceA:10,qtyA:0,priceB:20,qtyB:100}));
});

test('tile and paint estimators calculate quantities accurately',()=>{
  const tiles=T.tileEstimate({roomLength:4,roomWidth:5,tileLengthCm:50,tileWidthCm:50,wastePercent:10,tilesPerBox:4});
  assert.equal(tiles.areaSqm,20);
  assert.equal(tiles.tilesExact,80);
  assert.equal(tiles.tilesWithWaste,88);
  assert.equal(tiles.boxesNeeded,22);

  const paint=T.paintEstimate({area:60,coats:2,coveragePerLiter:12});
  assert.equal(paint.totalPaintArea,120);
  assert.equal(paint.litersNeeded,10);
});

test('2x2 linear solver handles unique, infinite, and no-solution systems',()=>{
  const unique=T.solveLinear2x2({a1:2,b1:1,c1:5,a2:1,b2:-1,c2:1});
  assert.equal(unique.solutionType,'Unique solution');
  assert.equal(unique.xValue,2);
  assert.equal(unique.yValue,1);

  assert.equal(T.solveLinear2x2({a1:1,b1:1,c1:2,a2:2,b2:2,c2:4}).solutionType,'Infinite solutions');
  assert.equal(T.solveLinear2x2({a1:1,b1:1,c1:2,a2:2,b2:2,c2:5}).solutionType,'No solution');
});

test('programmer base converter converts DEC/HEX/BIN/OCT and computes bitwise ops',()=>{
  const dec=T.baseConvert('255',10);
  assert.equal(dec.hex,'FF');
  assert.equal(dec.binary,'11111111');
  assert.equal(dec.octal,'377');

  const andOp=T.baseConvert('F0',16,'0F','and');
  assert.equal(andOp.decimal,'0');
  const orOp=T.baseConvert('F0',16,'0F','or');
  assert.equal(orOp.hex,'FF');
  const xorOp=T.baseConvert('1010',2,'1100','xor');
  assert.equal(xorOp.binary,'110');
  assert.throws(()=>T.baseConvert('102',2));
});
