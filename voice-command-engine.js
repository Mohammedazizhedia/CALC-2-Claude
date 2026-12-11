(function(root){
  'use strict';
  var NUM={
    'صفر':0,'واحد':1,'واحده':1,'واحد':1,'اثنين':2,'اتنين':2,'اثنان':2,'ثنين':2,
    'ثلاثه':3,'تلاته':3,'ثلاث':3,'اربعه':4,'أربعة':4,'خمسه':5,'سته':6,'ستة':6,
    'سبعه':7,'ثمانيه':8,'تمانيه':8,'تسعه':9,'عشره':10,'احد عشر':11,'اثنا عشر':12,
    'عشرين':20,'عشرون':20,'ثلاثين':30,'تلاتين':30,'اربعين':40,'خمسين':50,'ستين':60,
    'سبعين':70,'ثمانين':80,'تمانين':80,'تسعين':90,'ميه':100,'مايه':100,'مئه':100,'مائه':100,
    zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,
    eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,
    eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,
    seventy:70,eighty:80,ninety:90,hundred:100,thousand:1000
  };
  function normalize(s){
    return String(s).toLowerCase().replace(/[\u064B-\u065F\u0640]/g,'')
      .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
      .replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)})
      .replace(/٫/g,'.').replace(/(\d)[,،](?=\d)/g,'$1')
      .replace(/[،؛؟]/g,' ').replace(/\s+/g,' ').trim();
  }
  function numberTokens(words){
    var out=[],i=0;
    while(i<words.length){
      var w=words[i],key=w.replace(/^و(?=.)/,'');
      if(!Object.prototype.hasOwnProperty.call(NUM,key)){out.push(w);i++;continue}
      var total=0,current=0,consumed=false;
      while(i<words.length){
        key=words[i].replace(/^و(?=.)/,'');
        if(!Object.prototype.hasOwnProperty.call(NUM,key))break;
        var n=NUM[key];consumed=true;
        if(n===1000){total+=(current||1)*1000;current=0}
        else if(n===100){current=(current||1)*100}
        else if(n>=20&&n<100){current+=n}
        else if(n<20){if(current>=20&&current%10===0)current+=n;else if(current===0)current=n;else break}
        i++;
        if(words[i]==='و'||words[i]==='and'){i++}
        if(i>=words.length)break;
        var next=words[i].replace(/^و(?=.)/,'');
        if(!Object.prototype.hasOwnProperty.call(NUM,next))break;
      }
      if(consumed)out.push(String(total+current));else{out.push(w);i++}
    }
    return out;
  }
  var replacements=[
    [/\b(per\s?cent|percent)\b|نسبه مئويه|في الميه|بالمئه/g,' % '],
    [/\b(multiplied by|multiply by|times)\b|مضروب في|ضرب في|مرات|ضرب/g,' × '],
    [/\b(plus|add)\b|زائد|زايد|جمع|زياده/g,' + '],
    [/\b(minus|subtract)\b|ناقص|طرح/g,' − '],
    [/\b(divided by|divide by|over)\b|مقسوم علي|قسمه علي|مقسوم|قسمه|على|علي/g,' ÷ '],
    [/\bby\b|في(?=\s)/g,' × '],
    [/\b(square root of|square root|root)\b|الجذر التربيعي|الجذر|جذر/g,' ROOT '],
    [/\b(squared)\b|تربيع|مربع/g,' ^2 '],
    [/\b(cubed)\b|تكعيب|مكعب/g,' ^3 '],
    [/\b(to the power of|power of|power)\b|اس|قوه/g,' ^ '],
    [/\b(cosine|cos)\b|جيب التمام|جتا/g,' cos '],
    [/\b(sine|sin)\b|جيب/g,' sin '],
    [/\b(tangent|tan)\b|ظل/g,' tan '],
    [/\b(natural log|ln)\b|اللوغاريتم الطبيعي/g,' ln '],
    [/\b(logarithm|log)\b|لوغاريتم|لوغاريثم/g,' log '],
    [/\b(pi)\b|باي/g,' π '],
    [/\b(factorial)\b|مضروب/g,' ! '],
    [/\b(open parenthesis|open bracket)\b|قوس مفتوح|فتح قوس/g,' ( '],
    [/\b(close parenthesis|close bracket)\b|قوس مغلق|قفل قوس|اغلاق قوس/g,' ) '],
    [/\b(point|decimal|dot)\b|فاصله|نقطه/g,' . '],
    [/\b(what is|what's|calculate|compute|equals|equal to|result)\b|احسب|يساوي|تساوي|النتيجه|المجموع/g,' ']
  ];
  function parse(input){
    var s=normalize(input);
    if(!s)return null;
    if(/^(امسح|مسح|الغي|نظف|صفر الكل|clear|reset|clean)( الكل| all)?$/.test(s))return {action:'clear'};
    if(/^(احذف|تراجع|backspace|delete|undo)$/.test(s))return {action:'back'};
    if(/^(افتح|شغل|روح|انتقل الي|انتقل الى|open|show|go to|switch to|launch) ?(الحاسبه العلميه|العلميه|scientific|scientific calculator)$/.test(s))return {action:'mode',value:'sci'};
    if(/^(افتح|شغل|روح|انتقل الي|انتقل الى|open|show|go to|switch to|launch)? ?(المحول|محول الوحدات|التحويل|converter|unit converter)$/.test(s))return {action:'mode',value:'conv'};
    if(/^(افتح|شغل|روح|انتقل الي|انتقل الى|open|show|go to|switch to|launch)? ?(الادوات|ادوات ذكيه|smart tools|tools)$/.test(s))return {action:'mode',value:'tools'};
    if(/^(افتح|شغل|روح|انتقل الي|انتقل الى|open|show|go to|switch to|launch)? ?(السجل|سجل العمليات|history)$/.test(s))return {action:'mode',value:'history'};
    if(/^(افتح|شغل|روح|انتقل الي|انتقل الى|open|show|go to|switch to|launch)? ?(الحاسبه|العاديه|standard|calculator)$/.test(s))return {action:'mode',value:'std'};
    if(/^(اقرا النتيجه|اقرا الناتج|speak result|read result)$/.test(s))return {action:'speak'};
    s=s.replace(/\b(and)\b/g,' and ');
    replacements.forEach(function(pair){s=s.replace(pair[0],pair[1])});
    s=s.replace(/\bminus\b/g,' − ').replace(/\bnegative\b/g,' − ')
      .replace(/\b(x)\b/g,' × ').replace(/\*/g,' × ').replace(/\//g,' ÷ ')
      .replace(/-/g,' − ').replace(/([+−×÷^()!%=])/g,' $1 ');
    var words=numberTokens(s.trim().split(/\s+/));
    var allowed=/^(?:\d+(?:\.\d*)?|\.\d+|\.|[+−×÷^()!%=πe]|sin|cos|tan|asin|acos|atan|ln|log|√|ROOT)$/;
    var tokens=words.filter(function(w){return w!=='and'&&allowed.test(w)});
    if(!tokens.length)return null;
    var expr=tokens.join('').replace(/ROOT/g,'√(');
    expr=expr.replace(/(sin|cos|tan|asin|acos|atan|ln|log)(\\d+(?:\\.\\d+)?)/g,'$1($2)');
    if(expr.indexOf('√(')===0&&/^√\(\d+(?:\.\d+)?$/.test(expr))expr+=')';
    if(!/^[\d.πe(√a-z+−×÷^!%]/i.test(expr))return null;
    return {expression:expr,language:/[\u0600-\u06FF]/.test(s)?'ar':'en',autoCalculate:true};
  }
  var api={normalize:normalize,parse:parse};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.CalcVoiceCommandEngine=api;
})(typeof window!=='undefined'?window:globalThis);
