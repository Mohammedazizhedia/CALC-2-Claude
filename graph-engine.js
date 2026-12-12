(function(root){
  'use strict';
  function fail(message){throw new Error(message||'Invalid graph request')}
  function numberLiteral(value){
    if(!Number.isFinite(value))fail('Invalid X coordinate');
    if(Math.abs(value)<1e-12)return '0';
    return value.toFixed(12).replace(/\.?0+$/,'');
  }
  function evaluatorFor(source,options){
    var evaluator=root.CalcExpressionEngine;
    if(!evaluator||typeof evaluator.evaluate!=='function')fail('Expression engine unavailable');
    return function(x){
      var literal=numberLiteral(x);
      var expressionAtX=source.replace(/(^|[^A-Za-z])x([^A-Za-z]|$)/gi,function(_,before,after){return before+'('+literal+')'+after});
      var value=evaluator.evaluate(expressionAtX,{degrees:options.degrees!==false});
      return Number.isFinite(value)&&Math.abs(value)<1e100?value:null;
    };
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
    var at=evaluatorFor(source,options),points=[],validCount=0;
    for(var i=0;i<=count;i++){
      var x=xMin+(xMax-xMin)*i/count,y=null;
      try{var value=at(x);if(value!==null){y=value;validCount++}}catch(error){}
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
  function findRoots(expression,options){
    options=options||{};
    var source=String(expression||'').trim();
    if(!source||source.length>180||!/(^|[^A-Za-z])x([^A-Za-z]|$)/i.test(source))fail('Invalid function for root search');
    var xMin=Number(options.xMin===undefined?-10:options.xMin),xMax=Number(options.xMax===undefined?10:options.xMax);
    if(!Number.isFinite(xMin)||!Number.isFinite(xMax)||xMin>=xMax||xMax-xMin>1e9)fail('Invalid X range');
    var count=Math.max(100,Math.min(10000,Math.floor(Number(options.points)||1200)));
    var tolerance=Number(options.tolerance===undefined?1e-8:options.tolerance);
    if(!Number.isFinite(tolerance)||tolerance<=0||tolerance>1e-2)fail('Invalid root tolerance');
    var at=evaluatorFor(source,options),roots=[],step=(xMax-xMin)/count;
    function add(x,y){
      if(!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(y)>Math.max(1e-7,tolerance*10))return;
      if(roots.every(function(r){return Math.abs(r.x-x)>Math.max(tolerance*10,step*1e-4)}))roots.push({x:x,y:y});
    }
    var previous=null;
    for(var i=0;i<=count;i++){
      var x=xMin+i*step,y=null;
      try{y=at(x)}catch(error){}
      var current=y===null?null:{x:x,y:y};
      if(current&&Math.abs(y)<=tolerance)add(x,y);
      if(previous&&current&&((previous.y<0&&y>0)||(previous.y>0&&y<0))){
        var lo=previous.x,hi=x,flo=previous.y,fhi=y,mid=0,fmid=null;
        for(var j=0;j<64&&hi-lo>tolerance;j++){
          mid=(lo+hi)/2;
          try{fmid=at(mid)}catch(error){fmid=null}
          if(fmid===null)break;
          if(Math.abs(fmid)<=tolerance)break;
          if((flo<0&&fmid>0)||(flo>0&&fmid<0)){hi=mid;fhi=fmid}else{lo=mid;flo=fmid}
        }
        if(fmid!==null)add(mid,fmid);
      }
      previous=current;
    }
    roots.sort(function(a,b){return a.x-b.x});
    return {expression:source,xMin:xMin,xMax:xMax,roots:roots,scannedIntervals:count,tolerance:tolerance};
  }
  var api={sample:sample,sampleMany:sampleMany,findRoots:findRoots};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.CalcGraphEngine=api;
})(typeof window!=='undefined'?window:globalThis);
