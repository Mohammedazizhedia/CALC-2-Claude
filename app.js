(function(){
var $=function(i){return document.getElementById(i)};
var IC={
 mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
 moon:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
 auto:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M9 5h11v14H9L3 12z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/></svg>',
 swap:'<svg viewBox="0 0 24 24"><path d="M7 4v16M7 4L3 8M7 4l4 4M17 20V4M17 20l-4-4M17 20l4-4"/></svg>'
};
var I={
 ar:{title:'CALC',std:'عادية',sci:'علمية',conv:'محوّل',tools:'أدوات',history:'السجل',graph:'الرسم البياني',modesLabel:'أوضاع الحاسبة',close:'إغلاق',graphCanvasLabel:'الرسم البياني للدوال',graphTitle:'رسم الدوال وتحليلها',graphExpression:'الدوال بدلالة x (كل دالة في سطر)',graphXMin:'أقل قيمة لـ X',graphXMax:'أكبر قيمة لـ X',graphYMin:'أقل قيمة لـ Y (اختياري)',graphYMax:'أكبر قيمة لـ Y (اختياري)',graphDraw:'ارسم الدالة',graphHelp:'اكتب حتى 5 دوال، كل دالة في سطر مستقل، مثل x^2 ثم sin(x) ثم 2x+1. استخدم DEG/RAD لتغيير وحدة الزوايا. اترك حدود Y فارغة للضبط التلقائي.',skin:'نمط الواجهة',skinCalc:'CALC الأصلي',skinIphone:'نمط iPhone',skinSamsung:'نمط Samsung',graphInvalid:'تعذر رسم الدالة. راجع الصيغة والحدود.',graphDone:'تم رسم الدوال',historyTitle:'سجل العمليات',clearHistory:'مسح السجل',historyEmpty:'لا توجد عمليات محفوظة بعد',ttsUnavailable:'ميزة القراءة الصوتية غير متاحة على هذا الجهاز',noResult:'احسب نتيجة أولاً لقراءتها',err:'خطأ',listen:'تحدث الآن…',nov:'الأوامر الصوتية غير متاحة على هذا الجهاز',verr:'لم أفهم الأمر. أعد المحاولة ببطء ووضوح.',voiceAmbiguous:'لم أتأكد من الرقم أو الأمر. أعد نطقه بوضوح.',heard:'سمعت',perm:'اسمح للتطبيق باستخدام الميكروفون',mic:'أمر صوتي',system:'تلقائي',light:'فاتح',dark:'داكن',black:'أسود حقيقي',white:'أبيض ناصع',finish:'تشطيب الألوان',finishNormal:'عادي',finishMatte:'مطفي',finishGloss:'لامع',swap:'تبديل',sourceValue:'القيمة المراد تحويلها',sourceUnit:'وحدة القيمة الأصلية',convertedValue:'القيمة بعد التحويل',targetUnit:'الوحدة المستهدفة',settings:'مركز الإعدادات',settingsIntro:'خصص مظهر الحاسبة وطريقة تفاعلك معها.',appearanceGroup:'المظهر والألوان',layoutGroup:'تجربة الاستخدام والتفاصيل',shape:'استدارة الأزرار والبطاقات',density:'كثافة وترتيب الواجهة',motion:'الحركة والمؤثرات',shapeSoft:'ناعمة',shapeBalanced:'متوازنة',shapeRound:'دائرية',densityComfort:'مريحة',densityCompact:'مضغوطة',motionOn:'حركة ناعمة',motionOff:'تقليل الحركة',haptics:'الاهتزاز اللمسي',hapticsOn:'مفعل',hapticsOff:'متوقف',sound:'أصوات التفاعل',soundOn:'مفعلة',soundOff:'متوقفة',voiceControls:'إظهار أزرار الصوت والميكروفون',voiceOn:'إظهار',voiceOff:'إخفاء',fontSize:'حجم الخط',fontSmall:'صغير',fontNormal:'متوسط',fontLarge:'كبير',personalGroup:'الخط واللغة',themeMode:'المظهر',accent:'اللون الرئيسي',font:'نوع الخط',language:'اللغة'},
 en:{title:'CALC',std:'Standard',sci:'Scientific',conv:'Converter',tools:'Tools',history:'History',graph:'Graphing',modesLabel:'Calculator modes',close:'Close',graphCanvasLabel:'Function graph',graphTitle:'Function graphing',graphExpression:'Functions of x (one per line)',graphXMin:'X minimum',graphXMax:'X maximum',graphYMin:'Y minimum (optional)',graphYMax:'Y maximum (optional)',graphDraw:'Plot function',graphHelp:'Enter up to 5 functions, one per line, such as x^2, sin(x), and 2x+1. Use DEG/RAD to change angle units. Leave Y limits blank for automatic scaling.',skin:'Interface style',skinCalc:'CALC original',skinIphone:'iPhone style',skinSamsung:'Samsung style',graphInvalid:'Could not plot the function. Check the expression and ranges.',graphDone:'Functions plotted',historyTitle:'Calculation History',clearHistory:'Clear history',historyEmpty:'No calculations saved yet',ttsUnavailable:'Text-to-speech is unavailable on this device',noResult:'Calculate a result before speaking it',err:'Error',listen:'Listening…',nov:'Voice commands are not available on this device',verr:"I couldn't understand that command. Try speaking slowly and clearly.",voiceAmbiguous:'I heard more than one possible number or command. Please repeat it clearly.',heard:'Heard',perm:'Allow microphone access',mic:'Voice command',system:'Auto',light:'Light',dark:'Dark',black:'Pure Black',white:'Pure White',finish:'Color finish',finishNormal:'Standard',finishMatte:'Matte',finishGloss:'Glossy',swap:'Swap',sourceValue:'Value to convert',sourceUnit:'Source unit',convertedValue:'Converted value',targetUnit:'Target unit',settings:'Settings Studio',settingsIntro:'Personalize the calculator appearance and interaction.',appearanceGroup:'Appearance & color',layoutGroup:'Layout & interaction',shape:'Button and card shape',density:'Layout density',motion:'Motion effects',shapeSoft:'Soft',shapeBalanced:'Balanced',shapeRound:'Rounded',densityComfort:'Comfortable',densityCompact:'Compact',motionOn:'Smooth motion',motionOff:'Reduce motion',haptics:'Haptic feedback',hapticsOn:'On',hapticsOff:'Off',sound:'Key sounds',soundOn:'On',soundOff:'Off',voiceControls:'Show microphone and speaker controls',voiceOn:'Show',voiceOff:'Hide',fontSize:'Font size',fontSmall:'Small',fontNormal:'Normal',fontLarge:'Large',personalGroup:'Typography & language',themeMode:'Appearance',accent:'Accent color',font:'Font family',language:'Language'}
};
var S={expr:'',prev:'',raw:'',done:false,deg:true,lang:'ar',theme:'system',skin:'calc',accent:'default',font:0,shape:'balanced',density:'comfortable',motion:true,fontSize:'normal',finish:ls('calcFinish')||'normal',haptics:ls('calcHaptics')!=='off',sound:ls('calcSound')==='on',voiceControls:ls('calcVoiceControls')!=='off'};
var historyItems=[];
try{historyItems=JSON.parse(ls('calcHistoryV1')||'[]');if(!Array.isArray(historyItems))historyItems=[]}catch(e){historyItems=[]}
function saveHistory(){ls('calcHistoryV1',JSON.stringify(historyItems))}
function addHistory(expression,result){if(!expression||!result)return;historyItems.unshift({expression:expression,result:result,at:Date.now()});if(historyItems.length>100)historyItems.length=100;saveHistory();if(document.body.dataset.mode==='history')renderHistory()}
function renderHistory(){var host=$('histList');host.innerHTML='';if(!historyItems.length){var empty=document.createElement('div');empty.className='hist-empty';empty.textContent=t('historyEmpty');host.appendChild(empty);return}historyItems.forEach(function(item,index){var row=document.createElement('div');row.className='hist-item';row.tabIndex=0;row.setAttribute('role','button');var body=document.createElement('div');body.className='hist-body';var expression=document.createElement('div');expression.className='hist-expression';expression.textContent=item.expression;var result=document.createElement('div');result.className='hist-result';result.textContent='= '+item.result;var date=document.createElement('div');date.className='hist-date';date.textContent=new Date(item.at||Date.now()).toLocaleString(S.lang==='ar'?'ar-EG':'en-US');body.appendChild(expression);body.appendChild(result);body.appendChild(date);var del=document.createElement('button');del.className='hist-delete';del.type='button';del.textContent='×';del.setAttribute('aria-label',S.lang==='ar'?'حذف العملية':'Delete calculation');del.onclick=function(e){e.stopPropagation();historyItems.splice(index,1);saveHistory();renderHistory()};function restore(){S.expr=item.expression;S.done=false;preview();render();document.body.dataset.mode='std';[].forEach.call($('tabs').children,function(b){b.classList.toggle('on',b.dataset.m==='std')})}row.onclick=restore;row.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();restore()}};row.appendChild(body);row.appendChild(del);host.appendChild(row)})}
$('histClear').addEventListener('click',function(){if(!historyItems.length)return;historyItems=[];saveHistory();renderHistory()});
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}}
function t(k){return I[S.lang][k]}
var soundContext=null;
function playSound(kind){
  if(!S.sound)return;
  try{
    var Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    if(!soundContext)soundContext=new Audio();
    var ctx=soundContext;
    function tone(){
      var osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
      var frequency=kind==='success'?760:kind==='error'?220:kind==='clear'?360:520;
      osc.type='sine';osc.frequency.setValueAtTime(frequency,now);
      gain.gain.setValueAtTime(0.0001,now);gain.gain.exponentialRampToValueAtTime(0.035,now+0.008);gain.gain.exponentialRampToValueAtTime(0.0001,now+0.055);
      osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+0.06);
    }
    if(ctx.state==='suspended')ctx.resume().then(tone).catch(function(){});else tone();
  }catch(e){}
}
function haptic(kind){if(!S.haptics)return;var cap=window.Capacitor&&Capacitor.Plugins||{},plugin=cap.CalcHaptics;if(plugin&&plugin.impact){plugin.impact({style:kind||'tap'}).catch(function(){});return}try{if(navigator.vibrate)navigator.vibrate(kind==='error'?[18,35,18]:kind==='success'?14:8)}catch(e){}}
function nm(s){var q=s.split('|');return q.length<2?s:q[S.lang==='ar'?0:1]}
var tt;function toast(m,ms){var e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('on')},ms||2200)}

/* ---------- Expression engine (no eval) ---------- */
function calc(str){return window.CalcExpressionEngine.evaluate(str,{degrees:S.deg})}
function raw(n){return String(parseFloat(n.toPrecision(12)))}
function show(n){var s=raw(n);if(/e/.test(s))return s;var q=s.split('.'),neg=q[0][0]==='-';if(neg)q[0]=q[0].slice(1);q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return(neg?'-':'')+q.join('.')}
function toExpr(s){return s.replace(/e\+?(-?\d+)/,function(m,x){return'×10^('+x.replace('-','−')+')'}).replace('-','−')}
function preview(){S.prev='';if(!S.expr||!/[+−×÷^!%(]|sin|cos|tan|ln|log|√/.test(S.expr.replace(/^−/,'')))return;try{S.prev=show(calc(S.expr))}catch(e){}}
function render(){
  $('expr').textContent=S.done?S.expr+' =':(S.expr||'0');
  $('out').textContent=S.prev;
  $('screen').classList.toggle('done',S.done);
  var e=$('expr');e.scrollLeft=e.scrollWidth;
}
function insert(v){
  if(S.done){S.done=false;S.expr=/^[+−×÷^%!]/.test(v)?toExpr(S.raw):''}
  if(v==='.'){if(/\d*\.\d*$/.test(S.expr))return;if(!/\d$/.test(S.expr))v='0.'}
  if(/^[×÷]$/.test(v)){if(!S.expr)return;if(/[+−×÷^]$/.test(S.expr))S.expr=S.expr.slice(0,-1)}
  else if(v==='+'){if(!S.expr)return;if(/[+−×÷^]$/.test(S.expr))S.expr=S.expr.slice(0,-1)}
  else if(v==='−'&&/[+−]$/.test(S.expr))S.expr=S.expr.slice(0,-1);
  S.expr+=v;preview();render();
}
function act(a){
  if(a==='clear'){S.expr='';S.prev='';S.done=false}
  else if(a==='back'){if(S.done)S.done=false;else S.expr=S.expr.replace(/(asin|acos|atan|sin|cos|tan|ln|log|√)\($|[\s\S]$/,'');preview()}
  else if(a==='eq'){if(!S.expr)return;var wasDone=S.done,expression=S.expr;try{var r=calc(S.expr);S.raw=raw(r);S.prev=show(r);if(!wasDone)addHistory(expression,S.prev)}catch(e){S.raw='';S.prev=t('err')}S.done=true;haptic(S.prev===t('err')?'error':'success')}
  else if(a==='deg'){S.deg=!S.deg;document.querySelector('.tog').textContent=S.deg?'DEG':'RAD';updateAngleAccessibility();preview()}
  render();
}
function keyName(v){
 var ar=S.lang==='ar',names={
  clear:ar?'مسح التعبير':'Clear expression',
  back:ar?'حذف آخر رمز':'Delete last character',
  eq:ar?'احسب النتيجة':'Calculate result',
  deg:ar?'التبديل بين الدرجات والراديان':'Toggle degrees and radians',
  '%':ar?'النسبة المئوية':'Percent',
  '÷':ar?'قسمة':'Divide',
  '×':ar?'ضرب':'Multiply',
  '−':ar?'طرح':'Subtract',
  '+':ar?'جمع':'Add',
  '.':ar?'الفاصلة العشرية':'Decimal point',
  'sin(':ar?'جيب الزاوية':'Sine',
  'cos(':ar?'جيب تمام الزاوية':'Cosine',
  'tan(':ar?'ظل الزاوية':'Tangent',
  'asin(':ar?'جيب عكسي':'Inverse sine',
  'acos(':ar?'جيب تمام عكسي':'Inverse cosine',
  'atan(':ar?'ظل عكسي':'Inverse tangent',
  '(':ar?'فتح قوس':'Open parenthesis',
  ')':ar?'إغلاق قوس':'Close parenthesis',
  'π':ar?'باي':'Pi constant',
  'e':ar?'ثابت أويلر':'Euler constant',
  'ln(':ar?'اللوغاريتم الطبيعي':'Natural logarithm',
  'log(':ar?'اللوغاريتم العشري':'Common logarithm',
  '√(':ar?'الجذر التربيعي':'Square root',
  '^2':ar?'تربيع':'Square',
  '^':ar?'أس':'Power',
  '!':ar?'مضروب العدد':'Factorial',
  '^(−1)':ar?'المقلوب':'Reciprocal',
  '10^':ar?'عشرة أس':'Ten to the power',
  'e^':ar?'هـ أس':'Euler constant to the power'
 };
 return names[v]||v;
}
function updateAngleAccessibility(){var label=S.lang==='ar'?(S.deg?'وضع الزوايا: درجات':'وضع الزوايا: راديان'):(S.deg?'Angle mode: degrees':'Angle mode: radians');['graphAngle',document.querySelector('.tog')].forEach(function(b){if(b){b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',S.deg?'true':'false')}})}
function mk(host,rows){rows.forEach(function(r){var b=document.createElement('button');b.className='k '+(r[2]||'');if(r[0][0]==='<')b.innerHTML=r[0];else b.textContent=r[0];b.dataset.v=r[1];b.type='button';b.setAttribute('aria-label',keyName(r[1]));host.appendChild(b)})}
mk($('std'),[['C','clear','cl'],[IC.back,'back','op'],['%','%','op'],['÷','÷','op'],['7','7'],['8','8'],['9','9'],['×','×','op'],['4','4'],['5','5'],['6','6'],['−','−','op'],['1','1'],['2','2'],['3','3'],['+','+','op'],['0','0','zero'],['.','.'],['=','eq','eq']]);
mk($('sci'),[['sin','sin(','fn'],['cos','cos(','fn'],['tan','tan(','fn'],['(','(','fn'],[')',')','fn'],
 ['sin⁻¹','asin(','fn'],['cos⁻¹','acos(','fn'],['tan⁻¹','atan(','fn'],['π','π','fn'],['e','e','fn'],
 ['ln','ln(','fn'],['log','log(','fn'],['√','√(','fn'],['x²','^2','fn'],['xʸ','^','fn'],
 ['DEG','deg','fn tog'],['n!','!','fn'],['1/x','^(−1)','fn'],['10ˣ','10^','fn'],['eˣ','e^','fn']]);
var acts={clear:1,back:1,eq:1,deg:1};
document.querySelector('.pads').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  haptic('tap')
  var v=b.dataset.v;acts[v]?act(v):insert(v);playSound(v==='eq'?(S.prev===t('err')?'error':'success'):v==='clear'?'clear':'tap');
});
document.addEventListener('keydown',function(e){
  if(document.body.dataset.mode==='conv'||document.body.dataset.mode==='graph'||/INPUT|SELECT/.test(e.target.tagName))return;
  var k=e.key,m={'-':'−','*':'×','/':'÷',',':'.'};
  if(/^[0-9.+()^!%]$/.test(k)||m[k]){e.preventDefault();insert(m[k]||k)}
  else if(k==='Enter'||k==='='){e.preventDefault();act('eq')}
  else if(k==='Backspace')act('back');else if(k==='Escape')act('clear');
});

/* ---------- Bilingual voice commands ---------- */
function voice(txt){
  var command=window.CalcVoiceCommandEngine&&CalcVoiceCommandEngine.parse(txt);
  if(!command)return false;
  if(command.action){
    if(command.action==='mode'){var tab=document.querySelector('#tabs button[data-m="'+command.value+'"]');if(!tab)return false;tab.click();return true}
    if(command.action==='speak'){speakResult();return true}
    act(command.action);return true;
  }
  try{calc(command.expression)}catch(e){return false}
  S.expr=command.expression;S.done=false;preview();act('eq');
  return S.prev!==t('err');
}
function recognizeFallback(){
  var cap=window.Capacitor&&Capacitor.Plugins||{},P=cap.SpeechRecognition,locales=['ar-EG','en-US'];
  if(P)return P.requestPermissions().then(function(p){
    if(p&&p.speechRecognition&&p.speechRecognition!=='granted')throw 'perm';
    var all=[];
    function attempt(i){return P.start({language:locales[i],maxResults:5,prompt:t('listen'),popup:false,partialResults:false}).then(function(r){
      (r&&r.matches||[]).forEach(function(x){if(all.indexOf(x)<0)all.push(x)});
      return i+1<locales.length?attempt(i+1):all;
    }).catch(function(e){if(i+1<locales.length)return attempt(i+1);if(all.length)return all;throw e})}
    return attempt(0);
  });
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR)return Promise.reject('nov');
  var all=[];
  function attemptBrowser(i){return new Promise(function(resolve,reject){
    var r=new SR();r.lang=locales[i];r.maxAlternatives=5;
    r.onresult=function(e){for(var n=0;n<e.results[0].length;n++){var x=e.results[0][n].transcript;if(all.indexOf(x)<0)all.push(x)}resolve(all)};
    r.onerror=function(){resolve(all)};r.onnomatch=function(){resolve(all)};
    try{r.start()}catch(e){reject(e)}
  }).then(function(){return i+1<locales.length?attemptBrowser(i+1):all})}
  return attemptBrowser(0).then(function(){if(all.length)return all;throw 'verr'});
}
function hasParsedVoiceCommand(matches){
  if(!window.CalcVoiceCommandEngine||!Array.isArray(matches))return false;
  return matches.some(function(match){try{return !!CalcVoiceCommandEngine.parse(match)}catch(e){return false}});
}
function recognize(){
  var cap=window.Capacitor&&Capacitor.Plugins||{},bilingual=cap.BilingualSpeechRecognition;
  if(!bilingual)return recognizeFallback();
  var listener=null;
  return bilingual.requestPermissions().then(function(p){
    if(p&&p.microphone&&p.microphone!=='granted')throw 'perm';
    return bilingual.addListener('partialResult',function(event){
      var transcript=event&&event.transcript;
      if(transcript)$('voiceStatus').textContent=t('heard')+': '+transcript;
    });
  }).then(function(handle){
    listener=handle;
    return bilingual.start();
  }).then(function(r){
    var nativeMatches=r&&r.matches||[];
    if(hasParsedVoiceCommand(nativeMatches))return nativeMatches;
    return recognizeFallback().then(function(fallbackMatches){
      var combined=nativeMatches.slice();
      (fallbackMatches||[]).forEach(function(match){if(combined.indexOf(match)<0)combined.push(match)});
      return combined;
    }).catch(function(){return nativeMatches});
  }).catch(function(error){
    if(error==='perm')throw error;
    var nativeMessage=error&&error.message?error.message:String(error||'Android recognition failed');
    return recognizeFallback().catch(function(fallbackError){
      var fallbackMessage=fallbackError&&fallbackError.message?fallbackError.message:String(fallbackError||'Fallback recognition failed');
      throw new Error('Android: '+nativeMessage+' | fallback: '+fallbackMessage);
    });
  }).then(function(matches){
    if(listener&&listener.remove)listener.remove();
    return matches;
  },function(error){
    if(listener&&listener.remove)listener.remove();
    throw error;
  });
}
function browserSpeakResult(text,language){
  if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined'){
    toast(t('ttsUnavailable'));return;
  }
  var attempts=0;
  function startWhenVoiceReady(){
    var voices=speechSynthesis.getVoices()||[];
    if(!voices.length&&attempts<5){attempts++;setTimeout(startWhenVoiceReady,250);return}
    var prefix=language.toLowerCase().indexOf('ar')===0?'ar':'en';
    var match=voices.find(function(v){return v.lang&&v.lang.toLowerCase().indexOf(prefix)===0});
    if(!match){toast(t('ttsUnavailable')+' ('+language+')');return}
    try{
      speechSynthesis.cancel();
      var utterance=new SpeechSynthesisUtterance(text);
      utterance.lang=language;utterance.voice=match;utterance.rate=1;utterance.pitch=1;
      utterance.onerror=function(){toast(t('ttsUnavailable')+' ('+language+')')};
      speechSynthesis.speak(utterance);
    }catch(e){toast(t('ttsUnavailable'))}
  }
  startWhenVoiceReady();
}
function speakResult(){
  if(!S.done||!S.prev||S.prev===t('err')){toast(t('noResult'));return}
  var text=String(S.prev).replace(/,/g,'');
  var language=S.lang==='ar'?'ar-EG':'en-US';
  var plugins=window.Capacitor&&Capacitor.Plugins||{};
  var nativeTts=plugins.CalcTextToSpeech;
  if(nativeTts&&typeof nativeTts.speak==='function'){
    nativeTts.speak({text:text,language:language}).catch(function(error){
      var message=error&&error.message?error.message:String(error||'');
      if(/voice is not installed|engine is unavailable|still initializing|initialization failed|could not start speech output/i.test(message)){
        browserSpeakResult(text,language);
      }else{
        toast(t('ttsUnavailable')+' — '+message,4000);
      }
    });
    return;
  }
  browserSpeakResult(text,language);
}
$('speak').addEventListener('click',speakResult);
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=function(){};
$('mic').addEventListener('click',function(){
  var b=$('mic');if(b.classList.contains('on'))return;
  b.classList.add('on');$('voiceStatus').textContent=t('listen');toast(t('listen'),4500);
  recognize().then(function(matches){
    var heard=matches[0]||'',valid=[],seen={};
    (matches||[]).forEach(function(match){
      var parsed=null;
      try{parsed=window.CalcVoiceCommandEngine&&CalcVoiceCommandEngine.parse(match)}catch(e){}
      if(!parsed)return;
      var key=JSON.stringify(parsed);
      if(!seen[key]){seen[key]=true;valid.push({text:match,command:parsed})}
    });
    if(valid.length===1&&voice(valid[0].text)){
      $('voiceStatus').textContent='✓ '+valid[0].text;toast('🎤 '+valid[0].text+' → '+S.prev,3000);
    }else if(valid.length>1){
      $('voiceStatus').textContent=t('voiceAmbiguous')+' — '+valid.slice(0,3).map(function(x){return x.text}).join(' / ');
      toast(t('voiceAmbiguous'),3500);
    }else{
      $('voiceStatus').textContent=t('verr')+(heard?' — '+heard:'');toast(t('verr'),2500);
    }
  }).catch(function(e){
    var key=e==='perm'||e==='nov'?e:'verr',message=t(key);
    var detail=e&&e.message?e.message:(typeof e==='string'&&e!==key&&e!=='verr'?e:'');
    $('voiceStatus').textContent=message+(detail?' — '+detail:'');
    toast(message,3500);
  }).then(function(){b.classList.remove('on')});
});

/* ---------- Tabs, language, theme ---------- */

function selectMode(mode){
  var navMode=mode;
  var tab=$('tabs').querySelector('button[data-m="'+navMode+'"]');
  if(!tab)return;
  document.body.dataset.mode=mode;
  [].forEach.call($('tabs').children,function(x){x.classList.toggle('on',x===tab)});
  if(mode==='history')renderHistory();
  if(mode==='graph')drawGraph();
  updateModeMenu();
}
function updateModeMenu(){
  var mode=document.body.dataset.mode||'std',key=mode==='tools'?'tools':mode;
  $('modeLabel').textContent=t(key);
  [].forEach.call($('modeMenuList').querySelectorAll('[data-mode-choice]'),function(b){
    b.setAttribute('aria-current',b.dataset.modeChoice===mode?'true':'false');
  });
}
$('tabs').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;selectMode(b.dataset.m);
});
function closeModeMenu(restoreFocus){
  $('modeMenuList').hidden=true;
  $('modeMenuToggle').setAttribute('aria-expanded','false');
  if(restoreFocus)$('modeMenuToggle').focus();
}
function openModeMenu(focusLast){
  var menu=$('modeMenuList');
  menu.hidden=false;
  $('modeMenuToggle').setAttribute('aria-expanded','true');
  var items=menu.querySelectorAll('[role="menuitem"]:not([disabled])');
  if(items.length)items[focusLast?items.length-1:0].focus();
}
$('modeMenuToggle').addEventListener('click',function(){
  if($('modeMenuList').hidden)openModeMenu(false);
  else closeModeMenu(false);
});
$('modeMenuToggle').addEventListener('keydown',function(e){
  if($('modeMenuList').hidden&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
    e.preventDefault();openModeMenu(e.key==='ArrowUp');
  }
});
$('modeMenuList').addEventListener('keydown',function(e){
  var items=Array.prototype.slice.call($('modeMenuList').querySelectorAll('[role="menuitem"]:not([disabled])'));
  if(!items.length)return;
  var index=items.indexOf(document.activeElement),next=index;
  if(e.key==='ArrowDown')next=(index+1)%items.length;
  else if(e.key==='ArrowUp')next=(index-1+items.length)%items.length;
  else if(e.key==='Home')next=0;
  else if(e.key==='End')next=items.length-1;
  else if(e.key==='Escape'){e.preventDefault();closeModeMenu(true);return}
  else if(e.key==='Tab'){closeModeMenu(false);return}
  else return;
  e.preventDefault();items[next].focus();
});
$('modeMenuList').addEventListener('click',function(e){
  var b=e.target.closest('[data-mode-choice]');if(!b)return;
  selectMode(b.dataset.modeChoice);closeModeMenu(true);
});
$('historyShortcut').addEventListener('click',function(){selectMode('history')});
document.addEventListener('click',function(e){
  if(e.target.closest('.mode-menu'))return;
  if(!$('modeMenuList').hidden)closeModeMenu(false);
});
var mq=window.matchMedia('(prefers-color-scheme: dark)');
var PAL={
 default:{l:['#6D3FD1','#FFFFFF','#E7DCFB','#4B2394'],d:['#F5C451','#2A1B00','#3B2766','#F5C451']},
 teal:{l:['#0F766E','#FFFFFF','#99F6E4','#134E4A'],d:['#5EEAD4','#06302B','#0B3B36','#8CE8D4']},
 indigo:{l:['#4F46E5','#FFFFFF','#E0E7FF','#3730A3'],d:['#A5B4FC','#1E1B4B','#2A2753','#C7D2FE']},
 amber:{l:['#B45309','#FFFFFF','#FDE68A','#78350F'],d:['#FFC247','#392507','#604315','#FFE2A0']},
 rose:{l:['#BE123C','#FFFFFF','#FECDD3','#881337'],d:['#FDA4AF','#590D22','#571C28','#FDA4AF']},
 black:{l:['#000000','#FFFFFF','#151515','#FFFFFF'],d:['#000000','#FFFFFF','#151515','#FFFFFF']},
 white:{l:['#FFFFFF','#080808','#F4F4F4','#080808'],d:['#FFFFFF','#080808','#F4F4F4','#080808']}
};
var AN={default:'ذهبي|Gold',teal:'أخضر مزرق|Teal',indigo:'نيلي|Indigo',amber:'كهرماني|Amber',rose:'وردي|Rose',black:'أسود|Black',white:'أبيض|White'};
var NEU={
 l:{bg:'#F6F2FC',sur:'#FFFFFF',sv:'#ECE5F8',tx:'#1E1233',mut:'#5B4B7A',line:'#D8CCEE',clbg:'#FFE4EA',cltx:'#B4234A'},
 d:{bg:'#12091F',sur:'#1E1233',sv:'#2A1B47',tx:'#F3ECFF',mut:'#B9A9D9',line:'#4A3380',clbg:'#3A1530',cltx:'#FF8FA8'},b:{bg:'#000000',sur:'#090909',sv:'#151515',tx:'#FFFFFF',mut:'#D0D0D0',line:'#343434',clbg:'#40151A',cltx:'#FFD8DC'},w:{bg:'#FFFFFF',sur:'#FFFFFF',sv:'#F4F4F4',tx:'#080808',mut:'#303030',line:'#C8C8C8',clbg:'#FFE8E8',cltx:'#9E1111'}
};
var FS='system-ui,-apple-system,"Noto Sans Arabic",Roboto,sans-serif';
var FONTS=[['"Cairo",'+FS,'Cairo'],['"Tajawal",'+FS,'Tajawal'],['"Amiri",serif','Amiri'],[FS,'النظام|System'],['"IBM Plex Sans Arabic",'+FS,'IBM Plex']].map(function(f){return f.length===2?[f[0],f[0],f[1]]:f});
function applyTheme(){
  var dk=S.theme==='system'?mq.matches:S.theme==='dark',black=S.accent==='black',white=S.accent==='white',k=black?'b':white?'w':(dk?'d':'l'),n=NEU[k],a=PAL[S.accent][dk?'d':'l'],st=document.body.style;
  document.body.dataset.t=black?'black':white?'white':(dk?'dark':'light');document.body.dataset.skin=S.skin;document.body.dataset.finish=S.finish;document.body.dataset.shape=S.shape;document.body.dataset.density=S.density;document.body.dataset.motion=S.motion?'on':'off';document.documentElement.style.setProperty('--ui-scale',S.fontSize==='small'?.92:S.fontSize==='large'?1.1:1);
  var v={'--bg':n.bg,'--sur':n.sur,'--key':n.sv,'--fnbg':n.sv,'--line':n.line,'--tx':n.tx,'--mut':n.mut,'--clbg':n.clbg,'--cltx':n.cltx,'--ac':a[0],'--eqtx':a[1],'--opbg':a[2],'--ac2':a[3]};
  for(var p in v)st.setProperty(p,v[p]);
  st.fontFamily=FONTS[S.font][0];
  var brandIcon=document.querySelector('.brand-icon');
  if(brandIcon){
    var useLightIcon=white||(!black&&!dk);
    brandIcon.src=useLightIcon?'icon-light.svg':'icon.svg';
    brandIcon.dataset.variant=useLightIcon?'light':'dark';
  }
  document.querySelector('meta[name=theme-color]').content=n.bg;
}
if(mq.addEventListener)mq.addEventListener('change',function(){if(S.theme==='system')applyTheme()});
function seg(id,items,cur,fn){var h=$(id);h.innerHTML='';items.forEach(function(it){var b=document.createElement('button');b.type='button';b.textContent=it[1];b.className=it[0]===cur?'on':'';b.setAttribute('aria-pressed',it[0]===cur?'true':'false');b.onclick=function(){fn(it[0])};h.appendChild(b)})}
function buildSettings(){
  seg('sMode',[['system',t('system')],['light',t('light')],['dark',t('dark')]],S.theme,function(v){S.theme=v;ls('calcTheme',v);applyTheme();buildSettings()});
  seg('sFinish',[['normal',t('finishNormal')],['matte',t('finishMatte')],['gloss',t('finishGloss')]],S.finish,function(v){S.finish=v;ls('calcFinish',v);applyTheme();buildSettings()});
  seg('sSkin',[['calc',t('skinCalc')],['iphone',t('skinIphone')],['samsung',t('skinSamsung')]],S.skin,function(v){S.skin=v;ls('calcSkin',v);applyTheme();buildSettings()});
  var d=$('sAcc');d.innerHTML='';
  Object.keys(PAL).forEach(function(k){var b=document.createElement('button');b.type='button';b.className='dot'+(k===S.accent?' on':'');b.style.background=PAL[k].l[0];b.setAttribute('aria-label',nm(AN[k]));b.setAttribute('aria-pressed',k===S.accent?'true':'false');b.onclick=function(){S.accent=k;ls('calcAccent',k);applyTheme();buildSettings()};d.appendChild(b)});
  seg('sShape',[['soft',t('shapeSoft')],['balanced',t('shapeBalanced')],['round',t('shapeRound')]],S.shape,function(v){S.shape=v;ls('calcShape',v);applyTheme();buildSettings()});
  seg('sDensity',[['comfortable',t('densityComfort')],['compact',t('densityCompact')]],S.density,function(v){S.density=v;ls('calcDensity',v);applyTheme();buildSettings()});
  seg('sMotion',[[true,t('motionOn')],[false,t('motionOff')]],S.motion,function(v){S.motion=v;ls('calcMotion',v?'on':'off');applyTheme();buildSettings()});
  seg('sHaptics',[[true,t('hapticsOn')],[false,t('hapticsOff')]],S.haptics,function(v){S.haptics=v;ls('calcHaptics',v?'on':'off');applyTheme();buildSettings()});
  seg('sSound',[[true,t('soundOn')],[false,t('soundOff')]],S.sound,function(v){S.sound=v;ls('calcSound',v?'on':'off');buildSettings()});
  seg('sVoice',[[true,t('voiceOn')],[false,t('voiceOff')]],S.voiceControls,function(v){S.voiceControls=v;ls('calcVoiceControls',v?'on':'off');applyVoiceControls();buildSettings()});
  seg('sFont',FONTS.map(function(f,i){return[i,nm(f[2])]}),S.font,function(i){S.font=i;ls('calcFont',i);applyTheme();buildSettings()});
  seg('sFontSize',[['small',t('fontSmall')],['normal',t('fontNormal')],['large',t('fontLarge')]],S.fontSize,function(v){S.fontSize=v;ls('calcFontSize',v);applyTheme();buildSettings()});
  seg('sLang',[['ar','العربية'],['en','English']],S.lang,function(v){S.lang=v;ls('calcLang',v);applyLang()});
}
function applyVoiceControls(){
  document.body.dataset.voiceControls=S.voiceControls?'on':'off';
  $('mic').setAttribute('aria-hidden',S.voiceControls?'false':'true');
  $('speak').setAttribute('aria-hidden',S.voiceControls?'false':'true');
  $('voiceStatus').setAttribute('aria-hidden',S.voiceControls?'false':'true');
}
var settingsReturnFocus=null;
function openSettings(){
  try{
    buildSettings();
    settingsReturnFocus=document.activeElement;
    $('sheet').hidden=false;
    var appRoot=document.querySelector('main.app');
    appRoot.inert=true;
    appRoot.setAttribute('aria-hidden','true');
    $('settingsClose').focus({preventScroll:true});
  }catch(error){
    console.error('CALC settings failed to open',error);
    toast((S.lang==='ar'?'تعذر فتح الإعدادات: ':'Settings error: ')+(error&&error.message?error.message:String(error)),4500);
  }
}
function closeSettings(){
  if($('sheet').hidden)return;
  $('sheet').hidden=true;
  var appRoot=document.querySelector('main.app');
  appRoot.inert=false;
  appRoot.removeAttribute('aria-hidden');
  var target=settingsReturnFocus&&settingsReturnFocus.isConnected?settingsReturnFocus:$('set');
  settingsReturnFocus=null;
  if(target&&typeof target.focus==='function')target.focus({preventScroll:true});
}
$('set').addEventListener('click',openSettings);
$('settingsClose').addEventListener('click',closeSettings);
$('sheet').addEventListener('click',function(e){if(e.target===$('sheet'))closeSettings()});
document.addEventListener('keydown',function(e){
  if($('sheet').hidden)return;
  if(e.key==='Escape'){e.preventDefault();closeSettings();return}
  if(e.key!=='Tab')return;
  var panel=document.querySelector('#sheet .panel');
  var focusable=Array.prototype.slice.call(panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(function(el){return el.getAttribute('aria-hidden')!=='true'&&el.getClientRects().length>0});
  if(!focusable.length){e.preventDefault();$('settingsClose').focus();return}
  var first=focusable[0],last=focusable[focusable.length-1],active=document.activeElement;
  if(!panel.contains(active)){e.preventDefault();(e.shiftKey?last:first).focus();return}
  if(e.shiftKey&&active===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&active===last){e.preventDefault();first.focus()}
});
window.calcHandleBack=function(){
  if(!$('sheet').hidden){closeSettings();return true}
  if($('mic').classList.contains('on')){
    $('mic').classList.remove('on');
    $('voiceStatus').textContent='';
    var plugins=window.Capacitor&&Capacitor.Plugins||{};
    if(plugins.BilingualSpeechRecognition&&plugins.BilingualSpeechRecognition.stop)plugins.BilingualSpeechRecognition.stop().catch(function(){});
    if(plugins.SpeechRecognition&&plugins.SpeechRecognition.stop)plugins.SpeechRecognition.stop().catch(function(){});
    return true;
  }
  if(window.speechSynthesis&&speechSynthesis.speaking){speechSynthesis.cancel();return true}
  if(document.body.dataset.mode!=='std'){
    selectMode('std');
    return true;
  }
  return false;
};


/* ---------- Safe offline graph plotting ---------- */
function graphMessage(message){$('graphStatus').textContent=message}
function drawGraph(){
  var canvas=$('graphCanvas'),wrap=canvas&&canvas.parentElement;if(!canvas||!wrap||document.body.dataset.mode!=='graph')return;
  var rect=wrap.getBoundingClientRect();if(rect.width<20||rect.height<20)return;
  var dpr=Math.min(window.devicePixelRatio||1,2),w=Math.round(rect.width*dpr),hgt=Math.round(rect.height*dpr);
  canvas.width=w;canvas.height=hgt;
  var ctx=canvas.getContext('2d');if(!ctx)return;ctx.setTransform(dpr,0,0,dpr,0,0);
  var width=rect.width,height=rect.height,cs=getComputedStyle(document.body);
  var surface=cs.getPropertyValue('--sur').trim()||'#fff',line=cs.getPropertyValue('--line').trim()||'#888',mut=cs.getPropertyValue('--mut').trim()||'#555',accent=cs.getPropertyValue('--ac').trim()||'#2878d0';
  var colors=[accent,'#D97706','#0F9D75','#8B5CF6','#D64F69'];
  ctx.clearRect(0,0,width,height);ctx.fillStyle=surface;ctx.fillRect(0,0,width,height);
  var xmin=Number($('graphXMin').value),xmax=Number($('graphXMax').value),yminText=$('graphYMin').value.trim(),ymaxText=$('graphYMax').value.trim();
  try{
    var results=window.CalcGraphEngine.sampleMany($('graphExpr').value,{xMin:xmin,xMax:xmax,degrees:S.deg,points:720});
    var ys=[];results.forEach(function(series){series.points.forEach(function(p){if(p&&Number.isFinite(p.y))ys.push(p.y)})});
    ys.sort(function(a,b){return a-b});if(!ys.length)throw new Error('No finite values');
    var ymin=yminText===''?ys[Math.floor((ys.length-1)*.04)]:Number(yminText);
    var ymax=ymaxText===''?ys[Math.floor((ys.length-1)*.96)]:Number(ymaxText);
    if(!Number.isFinite(ymin)||!Number.isFinite(ymax)||ymin>=ymax)throw new Error('Invalid Y range');
    if(Math.abs(ymax-ymin)<1e-12){ymin-=1;ymax+=1}
    var pad={l:48,r:14,t:16,b:34},pw=width-pad.l-pad.r,ph=height-pad.t-pad.b;
    function px(x){return pad.l+(x-xmin)/(xmax-xmin)*pw}
    function py(y){return pad.t+(ymax-y)/(ymax-ymin)*ph}
    ctx.strokeStyle=line;ctx.lineWidth=1;ctx.globalAlpha=.7;
    for(var i=0;i<=10;i++){
      var gx=pad.l+pw*i/10,gy=pad.t+ph*i/10;
      ctx.beginPath();ctx.moveTo(gx,pad.t);ctx.lineTo(gx,pad.t+ph);ctx.stroke();
      ctx.beginPath();ctx.moveTo(pad.l,gy);ctx.lineTo(pad.l+pw,gy);ctx.stroke();
    }
    ctx.globalAlpha=1;ctx.fillStyle=mut;ctx.font='11px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='top';
    for(var xi=0;xi<=5;xi++){var xv=xmin+(xmax-xmin)*xi/5;ctx.fillText(Number(xv.toPrecision(4)).toString(),px(xv),pad.t+ph+7)}
    ctx.textAlign='right';ctx.textBaseline='middle';
    for(var yi=0;yi<=5;yi++){var yv=ymin+(ymax-ymin)*yi/5;ctx.fillText(Number(yv.toPrecision(4)).toString(),pad.l-7,py(yv))}
    ctx.save();ctx.beginPath();ctx.rect(pad.l,pad.t,pw,ph);ctx.clip();
    if(xmin<=0&&xmax>=0){ctx.strokeStyle=mut;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(px(0),pad.t);ctx.lineTo(px(0),pad.t+ph);ctx.stroke()}
    if(ymin<=0&&ymax>=0){ctx.strokeStyle=mut;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(pad.l,py(0));ctx.lineTo(pad.l+pw,py(0));ctx.stroke()}
    results.forEach(function(series,index){
      ctx.strokeStyle=colors[index%colors.length];ctx.lineWidth=2.6;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
      var started=false,prev=null;
      series.points.forEach(function(p){
        if(!p||p.y<ymin-(ymax-ymin)*2||p.y>ymax+(ymax-ymin)*2){started=false;prev=null;return}
        if(prev&&Math.abs(p.y-prev.y)>(ymax-ymin)*1.15){started=false}
        if(!started){ctx.moveTo(px(p.x),py(p.y));started=true}else ctx.lineTo(px(p.x),py(p.y));
        prev=p;
      });
      ctx.stroke();
    });
    ctx.restore();
    $('graphLegend').innerHTML='';
    results.forEach(function(series,index){
      var item=document.createElement('span');item.className='graph-legend-item';
      var swatch=document.createElement('i');swatch.className='graph-legend-swatch';swatch.style.background=colors[index%colors.length];
      var label=document.createElement('span');label.textContent=series.expression;
      item.appendChild(swatch);item.appendChild(label);$('graphLegend').appendChild(item);
    });
    var total=results.reduce(function(n,r){return n+r.validCount},0);
    graphMessage(t('graphDone')+' · '+results.length+' '+(S.lang==='ar'?'دالة':'functions')+' · '+total+' '+(S.lang==='ar'?'نقطة':'samples'));
    canvas.setAttribute('aria-label',results.map(function(r){return r.expression}).join(', ')+' '+(S.lang==='ar'?'مرسومة على المحاور':'plotted on axes'));
  }catch(error){$('graphLegend').innerHTML='';graphMessage(t('graphInvalid')+(error&&error.message?' — '+error.message:''));ctx.fillStyle=mut;ctx.font='14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t('graphInvalid'),width/2,height/2)}
}
$('graphForm').addEventListener('submit',function(e){e.preventDefault();drawGraph()});
$('graphAngle').addEventListener('click',function(){S.deg=!S.deg;$('graphAngle').textContent=S.deg?'DEG':'RAD';document.querySelector('.tog').textContent=S.deg?'DEG':'RAD';updateAngleAccessibility();drawGraph()});
window.addEventListener('resize',function(){if(document.body.dataset.mode==='graph')drawGraph()});

/* ---------- Converter: base = x*a + b ---------- */
var CC=window.CalcConverter,C=CC.categories;
var ci=0,last='A';
function labels(){
  [].forEach.call($('cats').children,function(b,i){b.textContent=nm(C[i][0])});
  ['uA','uB'].forEach(function(id){[].forEach.call($(id).options,function(o,j){o.textContent=nm(C[ci][1][j][0])})});
}
function fill(sel,i){sel.innerHTML='';C[ci][1].forEach(function(u,j){var o=document.createElement('option');o.value=j;sel.appendChild(o)});sel.value=i}
function setCat(i){ci=i;fill($('uA'),0);fill($('uB'),1);[].forEach.call($('cats').children,function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i?'true':'false')});labels();last='A';$('vA').value='1';conv()}
function conv(){
  var s=last,d=s==='A'?'B':'A';
  var x=$('v'+s).value;
  if(String(x||'').trim()===''){$('v'+d).value='';return}
  try{$('v'+d).value=CC.format(CC.convert(x,ci,Number($('u'+s).value),Number($('u'+d).value)))}catch(e){$('v'+d).value=''}
}
C.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.onclick=function(){setCat(i)};b.setAttribute('aria-pressed',i===ci?'true':'false');$('cats').appendChild(b)});
$('vA').oninput=function(){last='A';conv()};
$('vB').oninput=function(){last='B';conv()};
$('uA').onchange=conv;$('uB').onchange=conv;
$('swap').innerHTML=IC.swap;
$('swap').onclick=function(){var a=$('uA').value;$('uA').value=$('uB').value;$('uB').value=a;conv()};

function applyLang(){
  var ar=S.lang==='ar';
  document.querySelector('header').setAttribute('data-brand','CALC');
  document.documentElement.lang=S.lang;document.documentElement.dir=ar?'rtl':'ltr';
  [].forEach.call(document.querySelectorAll('[data-i]'),function(e){e.textContent=t(e.dataset.i)});
  document.title=t('title');[].forEach.call(document.querySelectorAll('.pads button'),function(b){b.setAttribute('aria-label',keyName(b.dataset.v))});$('set').setAttribute('aria-label',t('settings'));$('historyShortcut').setAttribute('aria-label',t('history'));$('toolsShortcut').setAttribute('aria-label',t('tools'));$('modeMenuList').setAttribute('aria-label',t('modesLabel'));$('settingsClose').setAttribute('aria-label',t('close'));$('graphCanvas').setAttribute('aria-label',t('graphCanvasLabel'));
  $('mic').setAttribute('aria-label',t('mic'));$('speak').setAttribute('aria-label',S.lang==='ar'?'اقرأ النتيجة صوتيًا':'Speak result aloud');$('swap').setAttribute('aria-label',t('swap'));$('vA').setAttribute('aria-label',t('sourceValue'));$('uA').setAttribute('aria-label',t('sourceUnit'));$('vB').setAttribute('aria-label',t('convertedValue'));$('uB').setAttribute('aria-label',t('targetUnit'));
  applyTheme();applyVoiceControls();updateModeMenu();updateAngleAccessibility();labels();if(document.body.dataset.mode==='history')renderHistory();if(document.body.dataset.mode==='graph')drawGraph();if(!$('sheet').hidden)buildSettings();
}


/* ---------- Offline Smart Tools ---------- */
var ST=window.CalcSmartTools,activeTool='percent';
var TOOL_DEFS={
 percent:{ar:'النسبة المئوية',en:'Percentage',fields:[['value','القيمة|Value','100'],['percent','النسبة %|Percentage %','10']],run:function(v){return ST.percentageOf(v.value,v.percent)}},
 increase:{ar:'زيادة نسبة',en:'Percentage Increase',fields:[['value','القيمة|Value','100'],['percent','النسبة %|Percentage %','10']],run:function(v){return ST.adjustByPercent(v.value,v.percent,'increase')}},
 decrease:{ar:'خفض نسبة',en:'Percentage Decrease',fields:[['value','القيمة|Value','100'],['percent','النسبة %|Percentage %','10']],run:function(v){return ST.adjustByPercent(v.value,v.percent,'decrease')}},
 discount:{ar:'حساب الخصم',en:'Discount',fields:[['price','السعر الأصلي|Original price','1000'],['percent','نسبة الخصم %|Discount %','15']],run:function(v){return ST.discount(v.price,v.percent)}},
 tax:{ar:'الضريبة المضافة',en:'VAT / Tax',fields:[['net','السعر قبل الضريبة|Net amount','1000'],['rate','نسبة الضريبة %|Tax rate %','14']],run:function(v){return ST.tax(v.net,v.rate)}},
 profit:{ar:'الربح والهامش',en:'Profit & Margin',fields:[['cost','التكلفة|Cost','80'],['sellingPrice','سعر البيع|Selling price','100']],run:function(v){return ST.profit(v.cost,v.sellingPrice)}},
 marginPrice:{ar:'سعر البيع حسب هامش الربح',en:'Price from Target Margin',fields:[['cost','التكلفة|Cost','80'],['targetMargin','هامش الربح المستهدف %|Target margin %','20']],run:function(v){return ST.priceFromMargin(v.cost,v.targetMargin)}},
 installment:{ar:'حاسبة الأقساط',en:'Installment Estimator',fields:[['principal','إجمالي السعر|Purchase price','12000'],['downPayment','المقدم|Down payment','2000'],['annualRate','الفائدة السنوية %|Annual rate %','12'],['months','عدد الشهور|Number of months','12']],run:function(v){return ST.installment({principal:v.principal,downPayment:v.downPayment,annualRate:v.annualRate,months:v.months})}},
 date:{ar:'حساب المدة بين تاريخين',en:'Date Duration',fields:[['start','من تاريخ|Start date','2026-01-01','date'],['end','إلى تاريخ|End date','2026-12-11','date']],run:function(v){return ST.durationBetween(v.start,v.end)}}
};
function toolName(k){var d=TOOL_DEFS[k];return S.lang==='ar'?d.ar:d.en}
function toolLabel(s){var a=s.split('|');return a[S.lang==='ar'?0:1]}
function toolNumber(n){if(typeof n!=='number')return String(n);return new Intl.NumberFormat(S.lang==='ar'?'ar-EG':'en-US',{maximumFractionDigits:2}).format(n)}
function renderToolTabs(){
 var host=$('toolcats');host.innerHTML='';
 Object.keys(TOOL_DEFS).forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=toolName(k);b.className=k===activeTool?'on':'';b.setAttribute('aria-pressed',k===activeTool?'true':'false');b.onclick=function(){activeTool=k;renderToolTabs();renderToolForm()};host.appendChild(b)});
}
function renderToolForm(){
 var d=TOOL_DEFS[activeTool],host=$('toolbox');host.innerHTML='';
 var h=document.createElement('h2');h.textContent=toolName(activeTool);host.appendChild(h);
 var form=document.createElement('form');form.id='smartToolForm';
 var fields=document.createElement('div');fields.className='toolfields';
 d.fields.forEach(function(f){var wrap=document.createElement('div');wrap.className='toolfield';var label=document.createElement('label');label.htmlFor='st-'+f[0];label.textContent=toolLabel(f[1]);var input=document.createElement('input');input.id='st-'+f[0];input.name=f[0];input.type=f[3]||'text';input.value=f[2];if(input.type==='text'){input.inputMode='decimal';input.autocomplete='off'}wrap.appendChild(label);wrap.appendChild(input);fields.appendChild(wrap)});
 var submit=document.createElement('button');submit.type='submit';submit.className='toolsubmit';submit.textContent=S.lang==='ar'?'احسب النتيجة':'Calculate';
 form.appendChild(fields);form.appendChild(submit);form.onsubmit=function(e){e.preventDefault();runSmartTool()};host.appendChild(form);$('toolresult').innerHTML='';
}
function runSmartTool(){
 try{
  var d=TOOL_DEFS[activeTool],v={};d.fields.forEach(function(f){v[f[0]]=$('st-'+f[0]).value});
  var result=d.run(v),host=$('toolresult');host.innerHTML='';
  Object.keys(result).forEach(function(k){if(k==='formula'||k==='method'||k==='direction'||k==='sign'||k==='start'||k==='end')return;
   var row=document.createElement('div');row.className='resultrow';var label=document.createElement('span');label.textContent=({
    base:'القيمة الأساسية|Base value',percent:'النسبة|Percentage',amount:'قيمة النسبة|Percentage amount',change:'قيمة التغيير|Change',result:'الناتج|Result',original:'السعر الأصلي|Original price',discount:'قيمة الخصم|Discount amount',final:'السعر بعد الخصم|Final price',net:'قبل الضريبة|Before tax',rate:'نسبة الضريبة|Tax rate',tax:'قيمة الضريبة|Tax amount',gross:'بعد الضريبة|After tax',cost:'التكلفة|Cost',sellingPrice:'سعر البيع|Selling price',profit:'صافي الربح|Profit',markupPercent:'نسبة الزيادة على التكلفة|Markup',marginPercent:'هامش الربح|Profit margin',targetMargin:'هامش الربح المستهدف|Target margin',downPayment:'المقدم|Down payment',financedAmount:'المبلغ الممول|Financed amount',annualRate:'الفائدة السنوية|Annual rate',months:'عدد الشهور|Months',monthlyPayment:'القسط الشهري|Monthly installment',totalPaid:'إجمالي المدفوع|Total paid',financingCost:'تكلفة التمويل|Financing cost',years:'سنوات|Years',months:'شهور|Months',days:'أيام|Days',totalDays:'إجمالي الأيام|Total days',weeks:'أسابيع|Weeks'
   })[k]||k;
   var value=document.createElement('strong');value.textContent=typeof result[k]==='number'?toolNumber(result[k]):String(result[k]);row.appendChild(label);row.appendChild(value);host.appendChild(row)
  });
  if(result.formula||result.method){var note=document.createElement('div');note.className='toolnote';note.textContent=(result.formula?(S.lang==='ar'?'المعادلة: ':'Formula: ')+result.formula:'')+(result.method?' — '+result.method:'');host.appendChild(note)}
  if(activeTool==='installment'){var note2=document.createElement('div');note2.className='toolnote';note2.textContent=S.lang==='ar'?'تقدير حسابي على أساس فائدة شهرية متناقصة ثابتة، ولا يشمل الرسوم أو التأمين.':'Estimate using a fixed monthly reducing-balance rate; fees and insurance are excluded.';host.appendChild(note2)}
 }catch(e){var host=$('toolresult');host.textContent=(S.lang==='ar'?'راجع المدخلات: ':'Check inputs: ')+(e&&e.message?e.message:'Invalid input')}
}
function initSmartTools(){if(!ST){$('toolbox').textContent='Smart Tools engine unavailable';return}renderToolTabs();renderToolForm()}

/* ---------- Init ---------- */
S.lang=ls('calcLang')||((navigator.language||'en').slice(0,2)==='ar'?'ar':'en');S.voiceControls=ls('calcVoiceControls')!=='off';
S.theme=['system','light','dark'].indexOf(ls('calcTheme'))>=0?ls('calcTheme'):'system';S.skin=['calc','iphone','samsung'].indexOf(ls('calcSkin'))>=0?ls('calcSkin'):'calc';S.accent=PAL[ls('calcAccent')]?ls('calcAccent'):'default';S.font=Math.min(4,Math.max(0,parseInt(ls('calcFont'),10)||0));ls('calcDepth','off');S.shape=['soft','balanced','round'].indexOf(ls('calcShape'))>=0?ls('calcShape'):'balanced';S.density=ls('calcDensity')==='compact'?'compact':'comfortable';S.motion=ls('calcMotion')!=='off';S.fontSize=['small','normal','large'].indexOf(ls('calcFontSize'))>=0?ls('calcFontSize'):'normal';
$('set').innerHTML=IC.gear;
$('mic').innerHTML=IC.mic;
setCat(0);initSmartTools();applyLang();applyVoiceControls();updateModeMenu();renderHistory();render();
})();
