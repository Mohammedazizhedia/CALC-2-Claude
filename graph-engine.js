(function(root){
  'use strict';
  function fail(message){throw new Error(message||'Invalid graph request')}
  function numberLiteral(value){
    if(!Number.isFinite(value))fail('Invalid X coordinate');
    if(Math.abs(value)<1e-12)return '0';
    return value.toFixed(12).replace(/\.?0+$/,'');
  }
  function sample(expression,options){
    options=options||{};
    var source=String(expression||'').trim();
    if(!source)fail('Expression is empty');
    if(source.length>180)fail('Expression is too long');
    if(!/(^|[^A-Za-z])x([^A-Za-z]|$)/i.test(source))fail('Function must contain x');
    var xMin=Number(options.xMin===undefined?-10:options.xMin),xMax=Number(options.xMax===undefined?10:options.xMax);
    if(!Number.isFinite(xMin)||!Number.isFinite(xMax)||xMin>=xMax)fail('Invalid X range');
    if(xMax-xMin>1e9)fail('X range is too wide');
    var count=Math.max(100,Math.min(1000,Math.floor(Number(options.points)||600)));
    var evaluator=root.CalcExpressionEngine;
    if(!evaluator||typeof evaluator.evaluate!=='function')fail('Expression engine unavailable');
    var points=[],validCount=0;
    for(var i=0;i<=count;i++){
      var x=xMin+(xMax-xMin)*i/count,y=null;
      try{
        var literal=numberLiteral(x);
        var expressionAtX=source.replace(/(^|[^A-Za-z])x([^A-Za-z]|$)/gi,function(_,before,after){return before+'('+literal+')'+after});
        var value=evaluator.evaluate(expressionAtX,{degrees:options.degrees!==false});
        if(Number.isFinite(value)&&Math.abs(value)<1e100){y=value;validCount++}
      }catch(error){}
      points.push(y===null?null:{x:x,y:y});
    }
    if(!validCount)fail('No valid samples in the selected range');
    return {expression:source,xMin:xMin,xMax:xMax,points:points,validCount:validCount};
  }
  function sampleMany(expressions,options){
    var source=String(expressions||'').split(/[\n;]+/).map(function(x){return x.trim()}).filter(Boolean);
    if(!source.length)fail('Enter at least one function');
    if(source.length>5)fail('A maximum of five functions can be plotted together');
    return source.map(function(expression){return sample(expression,options)});
  }
  var api={sample:sample,sampleMany:sampleMany};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.CalcGraphEngine=api;
})(typeof window!=='undefined'?window:globalThis);
