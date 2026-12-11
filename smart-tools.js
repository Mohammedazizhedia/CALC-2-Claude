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
  function parseDate(value,name){
    if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))throw new TypeError((name||'Date')+' must use YYYY-MM-DD');
    var a=value.split('-').map(Number),d=new Date(Date.UTC(a[0],a[1]-1,a[2]));
    if(d.getUTCFullYear()!==a[0]||d.getUTCMonth()!==a[1]-1||d.getUTCDate()!==a[2])throw new RangeError((name||'Date')+' is not a valid calendar date');
    return d;
  }
  function iso(d){return d.toISOString().slice(0,10)}
  function durationBetween(start,end){
    var a=parseDate(start,'Start date'),b=parseDate(end,'End date'),sign=b<a?-1:1;
    if(sign<0){var tmp=a;a=b;b=tmp}
    var years=b.getUTCFullYear()-a.getUTCFullYear();
    var cursor=new Date(Date.UTC(a.getUTCFullYear()+years,a.getUTCMonth(),a.getUTCDate()));
    if(cursor>b){years--;cursor=new Date(Date.UTC(a.getUTCFullYear()+years,a.getUTCMonth(),a.getUTCDate()))}
    var months=(b.getUTCFullYear()-cursor.getUTCFullYear())*12+b.getUTCMonth()-cursor.getUTCMonth();
    var monthCursor=new Date(Date.UTC(cursor.getUTCFullYear(),cursor.getUTCMonth()+months,cursor.getUTCDate()));
    if(monthCursor>b){months--;monthCursor=new Date(Date.UTC(cursor.getUTCFullYear(),cursor.getUTCMonth()+months,cursor.getUTCDate()))}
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
    var day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);
    var last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
    d.setUTCDate(Math.min(day,last));return iso(d);
  }
  var api={round:round,percentageOf:percentageOf,adjustByPercent:adjustByPercent,discount:discount,tax:tax,profit:profit,priceFromMargin:priceFromMargin,installment:installment,parseDate:parseDate,durationBetween:durationBetween,addDays:addDays,addMonths:addMonths};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.CalcSmartTools=api;
})(typeof window!=='undefined'?window:globalThis);
