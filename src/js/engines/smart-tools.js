(function(root){
  'use strict';
  function number(v,name){
    if(v==null||String(v).trim()==='')throw new TypeError((name||'Value')+' is required');
    var raw=String(v).trim().replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/٬/g,'').replace(/٫/g,'.').replace(/,/g,'');
    var n=typeof v==='number'?v:Number(raw);
    if(!Number.isFinite(n))throw new TypeError((name||'Value')+' must be a finite number');
    return n;
  }
  function rate(v,name){
    var n=number(v,name);
    if(n<0||n>10000)throw new RangeError((name||'Rate')+' is outside the supported range');
    return n;
  }
  function round(v,dp){
    var p=Math.pow(10,dp==null?2:dp);
    return Math.round((v+Number.EPSILON)*p)/p;
  }
  function percentageOf(value,percent){
    var v=number(value,'Value'),p=rate(percent,'Percentage');
    return {base:v,percent:p,amount:round(v*p/100),formula:'value × percentage ÷ 100'};
  }
  function adjustByPercent(value,percent,direction){
    var v=number(value,'Value'),p=rate(percent,'Percentage'),d=direction==='decrease'?-1:direction==='increase'?1:null;
    if(d===null)throw new TypeError('Direction must be increase or decrease');
    var delta=v*p/100;
    return {base:v,percent:p,change:round(delta),result:round(v+d*delta),direction:direction,formula:'value × (1 ± percentage ÷ 100)'};
  }
  function discount(price,percent){
    var v=number(price,'Price'),p=rate(percent,'Discount');
    if(v<0)throw new RangeError('Price cannot be negative');
    if(p>100)throw new RangeError('Discount cannot exceed 100%');
    var amount=v*p/100;
    return {original:round(v),percent:p,discount:round(amount),final:round(v-amount),formula:'price − (price × discount percentage ÷ 100)'};
  }
  function tax(net,percent){
    var v=number(net,'Net amount'),p=rate(percent,'Tax rate');
    if(v<0)throw new RangeError('Amount cannot be negative');
    var amount=v*p/100;
    return {net:round(v),rate:p,tax:round(amount),gross:round(v+amount),formula:'net + (net × tax rate ÷ 100)'};
  }
  function profit(cost,sellingPrice){
    var c=number(cost,'Cost'),s=number(sellingPrice,'Selling price');
    if(c<0||s<0)throw new RangeError('Cost and selling price cannot be negative');
    var p=s-c;
    return {cost:round(c),sellingPrice:round(s),profit:round(p),markupPercent:c===0?null:round(p/c*100),marginPercent:s===0?null:round(p/s*100),formula:'profit = selling price − cost'};
  }
  function priceFromMargin(cost,targetMargin){
    var c=number(cost,'Cost'),m=rate(targetMargin,'Target margin');
    if(c<0)throw new RangeError('Cost cannot be negative');
    if(m>=100)throw new RangeError('Target margin must be less than 100%');
    var price=c/(1-m/100);
    return {cost:round(c),targetMargin:m,sellingPrice:round(price),profit:round(price-c),formula:'cost ÷ (1 − target margin ÷ 100)'};
  }
  function installment(opts){
    opts=opts||{};
    var principal=number(opts.principal,'Principal');
    var down=number(opts.downPayment==null?0:opts.downPayment,'Down payment');
    var annual=rate(opts.annualRate==null?0:opts.annualRate,'Annual rate');
    var months=number(opts.months,'Number of months');
    if(principal<=0)throw new RangeError('Principal must be greater than zero');
    if(down<0||down>=principal)throw new RangeError('Down payment must be non-negative and less than principal');
    if(!Number.isInteger(months)||months<1||months>600)throw new RangeError('Months must be an integer from 1 to 600');
    var financed=principal-down,monthly=annual/1200,payment;
    if(monthly===0)payment=financed/months;
    else payment=financed*monthly/(1-Math.pow(1+monthly,-months));
    var total=payment*months+down;
    return {principal:round(principal),downPayment:round(down),financedAmount:round(financed),annualRate:annual,months:months,monthlyPayment:round(payment),totalPaid:round(total),financingCost:round(total-principal),method:'monthly reducing balance; fixed monthly rate; excludes fees and insurance',formula:monthly===0?'financed amount ÷ months':'P × r ÷ (1 − (1 + r)^−n)'};
  }
  function compoundInterest(opts){
    opts=opts||{};
    var initial=number(opts.principal==null?0:opts.principal,'Principal');
    var monthlyContribution=number(opts.monthlyContribution==null?0:opts.monthlyContribution,'Monthly contribution');
    var annual=rate(opts.annualRate==null?0:opts.annualRate,'Annual rate');
    var years=number(opts.years,'Years');
    if(initial<0||monthlyContribution<0)throw new RangeError('Amounts cannot be negative');
    if(initial===0&&monthlyContribution===0)throw new RangeError('Enter a principal or monthly contribution');
    if(years<=0||years>100)throw new RangeError('Years must be between 0 and 100');
    var months=Math.round(years*12);
    var r=annual/1200;
    var balance;
    if(r===0)balance=initial+monthlyContribution*months;
    else balance=initial*Math.pow(1+r,months)+monthlyContribution*((Math.pow(1+r,months)-1)/r);
    var totalContributed=initial+monthlyContribution*months;
    return {
      totalContributed:round(totalContributed),
      interestEarned:round(balance-totalContributed),
      finalBalance:round(balance),
      months:months,
      annualRate:annual,
      formula:'P(1+r)ⁿ + PMT × ((1+r)ⁿ − 1) ÷ r'
    };
  }
  function splitBill(opts){
    opts=opts||{};
    var total=number(opts.total,'Bill total');
    var tipPercent=rate(opts.tipPercent==null?0:opts.tipPercent,'Tip %');
    var people=number(opts.people,'People');
    if(total<0)throw new RangeError('Bill total cannot be negative');
    if(!Number.isInteger(people)||people<1||people>500)throw new RangeError('People must be an integer from 1 to 500');
    var tipAmount=total*tipPercent/100;
    var grandTotal=total+tipAmount;
    return {
      original:round(total),
      tipAmount:round(tipAmount),
      grandTotal:round(grandTotal),
      perPerson:round(grandTotal/people),
      formula:'(total + tip) ÷ people'
    };
  }
  function quadratic(aVal,bVal,cVal){
    var a=number(aVal,'a'),b=number(bVal,'b'),c=number(cVal,'c');
    if(a===0){
      if(b===0)throw new RangeError('Coefficient a or b must be non-zero');
      return {discriminant:null,root1:round(-c/b,6),rootType:'Linear',formula:'bx + c = 0'};
    }
    var d=b*b-4*a*c;
    if(d>1e-12){
      var s=Math.sqrt(d);
      return {discriminant:round(d,6),root1:round((-b+s)/(2*a),6),root2:round((-b-s)/(2*a),6),rootType:'Two real roots',formula:'x = (−b ± √(b² − 4ac)) ÷ 2a'};
    }
    if(Math.abs(d)<=1e-12){
      return {discriminant:0,root1:round(-b/(2*a),6),rootType:'One repeated root',formula:'x = −b ÷ 2a'};
    }
    var real=round(-b/(2*a),6);
    var imag=round(Math.sqrt(-d)/(2*a),6);
    return {discriminant:round(d,6),root1:real+' + '+imag+'i',root2:real+' − '+imag+'i',rootType:'Complex roots',formula:'x = (−b ± √(b² − 4ac)) ÷ 2a'};
  }
  function parseDate(value,name){
    if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))throw new TypeError((name||'Date')+' must use YYYY-MM-DD');
    var a=value.split('-').map(Number),d=new Date(Date.UTC(a[0],a[1]-1,a[2]));
    if(d.getUTCFullYear()!==a[0]||d.getUTCMonth()!==a[1]-1||d.getUTCDate()!==a[2])throw new RangeError((name||'Date')+' is not a valid calendar date');
    return d;
  }
  function iso(d){return d.toISOString().slice(0,10)}
  function shiftMonth(d,n){
    var day=d.getUTCDate(),target=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1));
    var last=new Date(Date.UTC(target.getUTCFullYear(),target.getUTCMonth()+1,0)).getUTCDate();
    target.setUTCDate(Math.min(day,last));return target;
  }
  function durationBetween(start,end){
    var a=parseDate(start,'Start date'),b=parseDate(end,'End date'),sign=b<a?-1:1;
    if(sign<0){var tmp=a;a=b;b=tmp}
    var years=b.getUTCFullYear()-a.getUTCFullYear(),cursor=shiftMonth(a,years*12);
    if(cursor>b){years--;cursor=shiftMonth(a,years*12)}
    var months=(b.getUTCFullYear()-cursor.getUTCFullYear())*12+b.getUTCMonth()-cursor.getUTCMonth();
    var monthCursor=shiftMonth(cursor,months);
    if(monthCursor>b){months--;monthCursor=shiftMonth(cursor,months)}
    var days=Math.round((b-monthCursor)/86400000),totalDays=Math.round((b-a)/86400000);
    return {start:start,end:end,sign:sign,years:years,months:months,days:days,totalDays:totalDays,weeks:round(totalDays/7,2)};
  }
  function addDays(value,days){
    var d=parseDate(value),n=number(days,'Days');
    if(!Number.isInteger(n))throw new RangeError('Days must be an integer');
    d.setUTCDate(d.getUTCDate()+n);return iso(d);
  }
  function addMonths(value,months){
    var d=parseDate(value),n=number(months,'Months');
    if(!Number.isInteger(n))throw new RangeError('Months must be an integer');
    return iso(shiftMonth(d,n));
  }
  function unitPriceCompare(opts){
    opts=opts||{};
    var pA=number(opts.priceA,'Price A'),qA=number(opts.qtyA,'Quantity A');
    var pB=number(opts.priceB,'Price B'),qB=number(opts.qtyB,'Quantity B');
    if(pA<0||pB<0)throw new RangeError('Prices cannot be negative');
    if(qA<=0||qB<=0)throw new RangeError('Quantities must be greater than zero');
    var uA=pA/qA,uB=pB/qB;
    var best=Math.abs(uA-uB)<1e-12?'Equal':(uA<uB?'Option A':'Option B');
    var savingsPercent=best==='Equal'?0:round(Math.abs(uA-uB)/Math.max(uA,uB)*100,2);
    return {
      unitPriceA:round(uA,4),
      unitPriceB:round(uB,4),
      betterOffer:best,
      savingsPercent:savingsPercent,
      formula:'unit price = price ÷ quantity'
    };
  }
  function tileEstimate(opts){
    opts=opts||{};
    var roomL=number(opts.roomLength,'Room length'),roomW=number(opts.roomWidth,'Room width');
    var tileL=number(opts.tileLengthCm,'Tile length (cm)'),tileW=number(opts.tileWidthCm,'Tile width (cm)');
    var waste=rate(opts.wastePercent==null?10:opts.wastePercent,'Waste %');
    var perBox=number(opts.tilesPerBox==null?1:opts.tilesPerBox,'Tiles per box');
    if(roomL<=0||roomW<=0||tileL<=0||tileW<=0)throw new RangeError('Dimensions must be greater than zero');
    if(perBox<=0||!Number.isInteger(perBox))throw new RangeError('Tiles per box must be a positive integer');
    var roomArea=roomL*roomW;
    var tileArea=(tileL/100)*(tileW/100);
    var rawTiles=roomArea/tileArea;
    var neededTiles=Math.ceil(rawTiles*(1+waste/100));
    var boxesNeeded=Math.ceil(neededTiles/perBox);
    return {
      areaSqm:round(roomArea,2),
      tilesExact:round(rawTiles,1),
      tilesWithWaste:neededTiles,
      boxesNeeded:boxesNeeded,
      formula:'(room area ÷ tile area) × (1 + waste%)'
    };
  }
  function paintEstimate(opts){
    opts=opts||{};
    var area=number(opts.area,'Wall area (m²)');
    var coats=number(opts.coats==null?2:opts.coats,'Coats');
    var coverage=number(opts.coveragePerLiter==null?10:opts.coveragePerLiter,'Coverage (m²/L)');
    if(area<=0||coverage<=0)throw new RangeError('Area and coverage must be greater than zero');
    if(!Number.isInteger(coats)||coats<1||coats>10)throw new RangeError('Coats must be an integer from 1 to 10');
    var totalArea=area*coats;
    var liters=totalArea/coverage;
    return {
      totalPaintArea:round(totalArea,2),
      litersNeeded:round(liters,2),
      gallonsApprox:round(liters/3.785411784,2),
      formula:'(area × coats) ÷ coverage per liter'
    };
  }
  function solveLinear2x2(opts){
    opts=opts||{};
    var a1=number(opts.a1,'a₁'),b1=number(opts.b1,'b₁'),c1=number(opts.c1,'c₁');
    var a2=number(opts.a2,'a₂'),b2=number(opts.b2,'b₂'),c2=number(opts.c2,'c₂');
    var det=a1*b2-a2*b1;
    var detX=c1*b2-c2*b1;
    var detY=a1*c2-a2*c1;
    if(Math.abs(det)<1e-12){
      var same=(Math.abs(detX)<1e-12&&Math.abs(detY)<1e-12);
      return {determinant:0,solutionType:same?'Infinite solutions':'No solution',formula:'Cramer’s rule (a₁x + b₁y = c₁, a₂x + b₂y = c₂)'};
    }
    return {
      determinant:round(det,6),
      xValue:round(detX/det,6),
      yValue:round(detY/det,6),
      solutionType:'Unique solution',
      formula:'x = Δx ÷ Δ, y = Δy ÷ Δ'
    };
  }
  function baseConvert(rawValue,fromBase,rawSecond,op){
    var radix=Number(fromBase||10);
    if([2,8,10,16].indexOf(radix)<0)throw new RangeError('Base must be 2, 8, 10, or 16');
    var clean=String(rawValue==null?'':rawValue).trim().replace(/\s+/g,'');
    if(!clean)throw new TypeError('Enter a value to convert');
    var patterns={2:/^-?[01]+$/,8:/^-?[0-7]+$/,10:/^-?\d+$/,16:/^-?[0-9a-f]+$/i};
    if(!patterns[radix].test(clean))throw new TypeError('Invalid integer for base '+radix);
    var val=parseInt(clean,radix);
    if(!Number.isSafeInteger(val))throw new RangeError('Integer outside safe range');
    var secondClean=String(rawSecond==null?'':rawSecond).trim().replace(/\s+/g,'');
    var bitwise=null;
    if(secondClean&&op&&op!=='none'){
      if(!patterns[radix].test(secondClean))throw new TypeError('Invalid second operand for base '+radix);
      var b=parseInt(secondClean,radix);
      if(!Number.isSafeInteger(b))throw new RangeError('Second operand outside safe range');
      if(op==='and')bitwise=(val&b)>>>0;
      else if(op==='or')bitwise=(val|b)>>>0;
      else if(op==='xor')bitwise=(val^b)>>>0;
      if(bitwise!==null)val=bitwise;
    }
    return {
      decimal:val.toString(10),
      hex:val.toString(16).toUpperCase(),
      binary:val.toString(2),
      octal:val.toString(8),
      formula:'DEC / HEX / BIN / OCT'
    };
  }
  var api={round:round,percentageOf:percentageOf,adjustByPercent:adjustByPercent,discount:discount,tax:tax,profit:profit,priceFromMargin:priceFromMargin,installment:installment,compoundInterest:compoundInterest,splitBill:splitBill,quadratic:quadratic,unitPriceCompare:unitPriceCompare,tileEstimate:tileEstimate,paintEstimate:paintEstimate,solveLinear2x2:solveLinear2x2,baseConvert:baseConvert,parseDate:parseDate,durationBetween:durationBetween,addDays:addDays,addMonths:addMonths};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.CalcSmartTools=api;
})(typeof window!=='undefined'?window:globalThis);
