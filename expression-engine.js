(function(root){
  'use strict';
  function fail(message){throw new Error(message||'Invalid expression')}
  function tokenize(source){
    var s=String(source).replace(/\s+/g,'').replace(/[−]/g,'-').replace(/[×]/g,'*').replace(/[÷]/g,'/');
    var re=/\d+(?:\.\d*)?|\.\d+|asin|acos|atan|sin|cos|tan|ln|log|√|π|e|[+\-*/^()!%]/gy;
    var out=[],m;
    while(re.lastIndex<s.length){
      m=re.exec(s);if(!m)fail('Invalid character in expression');
      out.push(m[0]);
    }
    for(var i=1;i<out.length;i++){
      if(/^(?:\d|\.)/.test(out[i-1])&&/^(?:\d|\.)/.test(out[i]))fail('Malformed number');
    }
    return out;
  }
  function evaluate(source,options){
    options=options||{};
    var degrees=options.degrees!==false,tokens=tokenize(source),p=0;
    if(!tokens.length)fail('Expression is empty');
    function peek(){return tokens[p]}
    function take(expected){if(peek()!==expected)fail('Expected '+expected);p++;return expected}
    function rad(x){return degrees?x*Math.PI/180:x}
    function deg(x){return degrees?x*180/Math.PI:x}
    function factorial(n){
      if(!Number.isInteger(n)||n<0||n>170)fail('Factorial requires an integer from 0 to 170');
      var r=1;for(var i=2;i<=n;i++)r*=i;return r;
    }
    function fn(name,x){
      switch(name){
        case 'sin':return Math.sin(rad(x));
        case 'cos':return Math.cos(rad(x));
        case 'tan':if(Math.abs(Math.cos(rad(x)))<1e-12)fail('Undefined tangent');return Math.tan(rad(x));
        case 'asin':if(Math.abs(x)>1)fail('Inverse sine domain error');return deg(Math.asin(x));
        case 'acos':if(Math.abs(x)>1)fail('Inverse cosine domain error');return deg(Math.acos(x));
        case 'atan':return deg(Math.atan(x));
        case 'ln':if(x<=0)fail('Natural logarithm requires a positive value');return Math.log(x);
        case 'log':if(x<=0)fail('Logarithm requires a positive value');return Math.log10(x);
        case '√':if(x<0)fail('Square root requires a non-negative value');return Math.sqrt(x);
      }
      fail('Unknown function');
    }
    function startsValue(k){return k!==undefined&&(/^(?:\d|\.)/.test(k)||k==='π'||k==='e'||k==='('||/^(asin|acos|atan|sin|cos|tan|ln|log|√)$/.test(k))}
    function prefix(){
      var k=peek();if(k===undefined)fail('Missing value');
      if(k==='+'||k==='-'){p++;var signed=parse(4).value;return{value:k==='-'?-signed:signed,percent:false}}
      if(/^(?:\d|\.)/.test(k)){p++;var n=Number(k);if(!Number.isFinite(n))fail('Invalid number');return{value:n,percent:false}}
      if(k==='π'){p++;return{value:Math.PI,percent:false}}
      if(k==='e'){p++;return{value:Math.E,percent:false}}
      if(k==='('){p++;var inside=parse(0);take(')');return inside}
      if(/^(asin|acos|atan|sin|cos|tan|ln|log|√)$/.test(k)){
        p++;take('(');var arg=parse(0);take(')');return{value:fn(k,arg.value),percent:false};
      }
      fail('Unexpected token '+k);
    }
    function parse(min){
      var left=prefix();
      while(true){
        var k=peek();
        if(k==='!'){if(6<min)break;p++;left={value:factorial(left.value),percent:false};continue}
        if(k==='%'){if(6<min)break;p++;left={value:left.value/100,percent:true};continue}
        var op=k,implicit=false,prec;
        if(k==='+'||k==='-')prec=1;
        else if(k==='*'||k==='/')prec=2;
        else if(k==='^')prec=4;
        else if(startsValue(k)){op='*';prec=2;implicit=true}
        else break;
        if(prec<min)break;
        if(!implicit)p++;
        var right=parse(op==='^'?prec:prec+1),a=left.value,b=right.value,v;
        if(op==='+')v=a+(right.percent?a*b:b);
        else if(op==='-')v=a-(right.percent?a*b:b);
        else if(op==='*')v=a*b;
        else if(op==='/'){if(b===0)fail('Division by zero');v=a/b}
        else if(op==='^')v=Math.pow(a,b);
        if(!Number.isFinite(v))fail('Result is outside the supported range');
        left={value:v,percent:false};
      }
      return left;
    }
    var result=parse(0);
    if(p!==tokens.length)fail('Unexpected token '+peek());
    if(!Number.isFinite(result.value))fail('Invalid result');
    return Math.abs(result.value)<1e-12?0:result.value;
  }
  var api={evaluate:evaluate};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.CalcExpressionEngine=api;
})(typeof window!=='undefined'?window:globalThis);
