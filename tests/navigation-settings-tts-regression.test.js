const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');
const source=html+'\n'+css+'\n'+app;
const main=fs.readFileSync('native/android/MainActivity.java','utf8');
const tts=fs.readFileSync('native/android/CalcTextToSpeechPlugin.java','utf8');

test('Settings Studio opens safely and reports its own initialization errors',()=>{
  assert.match(source,/function openSettings\(\)/);
  assert.match(source,/buildSettings\(\)/);
  assert.match(source,/\$\('sheet'\)\.hidden=false/);
  assert.match(source,/appRoot\.inert=true/);
  assert.match(source,/settingsReturnFocus=document\.activeElement/);
  assert.match(source,/CALC settings failed to open/);
  assert.match(source,/\.sheet\{[^}]*pointer-events:auto/);
  assert.match(source,/window\.calcHandleBack=function\(\)/);
});

test('Android Back closes overlays and returns to calculator before exiting',()=>{
  assert.match(main,/getOnBackPressedDispatcher\(\)\.addCallback/);
  assert.match(main,/window\.calcHandleBack/);
  assert.match(source,/if\(!\$\('sheet'\)\.hidden\)\{closeSettings\(\);return true\}/);
  assert.match(source,/document\.body\.dataset\.mode!=='std'/);
});

test('spoken results are serialized and use speech-only audio attributes',()=>{
  assert.match(tts,/CONTENT_TYPE_SPEECH/);
  assert.match(tts,/USAGE_ASSISTANCE_ACCESSIBILITY/);
  assert.match(tts,/setOnUtteranceProgressListener/);
  assert.match(tts,/TextToSpeech\.QUEUE_FLUSH/);
  assert.match(tts,/engine\.stop\(\)/);
  assert.match(tts,/calc-result-/);
  assert.match(tts,/onDone\(String utteranceId\)/);
});

test('compact top bar replaces the full-width mode tabs with a dropdown and direct Tools shortcut',()=>{
  assert.match(source,/<div class="top-actions">/);
  assert.match(source,/id="modeMenuToggle"/);
  assert.match(source,/id="modeMenuList"/);
  assert.match(source,/id="toolsShortcut"/);
  assert.match(source,/\.tabs\{display:none!important\}/);
  assert.match(source,/function selectMode\(mode\)/);
  assert.match(source,/data-mode-choice="sci"/);
});
test('microphone and speaker visibility is a persistent user setting',()=>{
  assert.match(source,/id="sVoice"/);
  assert.match(source,/calcVoiceControls/);
  assert.match(source,/function applyVoiceControls\(\)/);
  assert.match(source,/data-voice-controls="off"/);
});
test('ambiguous voice alternatives are not executed as if they were certain',()=>{
  assert.match(source,/var heard=matches\[0\]\|\|'',valid=\[\],seen=\{\}/);
  assert.match(source,/valid\.length===1&&voice\(valid\[0\]\.text\)/);
  assert.match(source,/valid\.length>1/);
  assert.match(source,/voiceAmbiguous/);
});

test('iPhone and Samsung skins are independent persisted interface choices',()=>{
  assert.match(source,/id="sSkin"/);
  assert.match(source,/calcSkin/);
  assert.match(source,/data-skin="iphone"/);
  assert.match(source,/data-skin="samsung"/);
});
test('graphing mode is reachable and uses the safe graph engine',()=>{
  assert.match(source,/data-mode-choice="graph"/);
  assert.match(source,/id="graphCanvas"/);
  assert.match(source,/CalcGraphEngine\.sample/);
  assert.match(source,/graph-engine\.js/);
});

test('graphing UI accepts multiple function expressions and renders a legend',()=>{
  assert.match(source,/textarea id="graphExpr"/);
  assert.match(source,/id="graphLegend"/);
  assert.match(source,/CalcGraphEngine\.sampleMany/);
});

const tile=fs.readFileSync('native/android/CalculatorQuickTileService.java','utf8');
test('Quick Settings tile launches through Android TileService API while keyguard is active',()=>{
  assert.match(tile,/startActivityAndCollapse\(pending\)/);
  assert.match(tile,/startActivityAndCollapse\(intent\)/);
  assert.match(tile,/Build\.VERSION\.SDK_INT\s*>=\s*34/);
  assert.doesNotMatch(tile,/getApplicationContext\(\)\.startActivity/);
  assert.match(tile,/if\s*\(isLocked\(\)\)\s*\{\s*startActivity\(intent\);\s*return;/);
});


test('tablet layout prioritizes a large display and compact keypad',()=>{
  assert.match(source,/Tablet-first professional layout/);
  assert.match(source,/@media \(min-width: 700px\)/);
  assert.match(source,/max-width: 1440px/);
  assert.match(source,/grid-template-columns: minmax\(420px, 1\.18fr\) minmax\(0, \.82fr\)/);
  assert.match(source,/\.screen \{[\s\S]*?min-height: clamp\(190px, 26vh, 285px\)/);
  assert.match(source,/\.k \{[\s\S]*?font-size: clamp\(1rem, 1\.45vw, 1\.42rem\)/);
});


test('mode dropdown supports keyboard menu navigation and restores focus on dismissal',()=>{
  assert.match(source,/aria-controls="modeMenuList"/);
  assert.match(source,/role="menu" aria-label="Calculator modes"/);
  assert.match(app,/function closeModeMenu\(restoreFocus\)/);
  assert.match(app,/function openModeMenu\(focusLast\)/);
  assert.match(app,/e\.key==='ArrowDown'/);
  assert.match(app,/e\.key==='ArrowUp'/);
  assert.match(app,/e\.key==='Home'/);
  assert.match(app,/e\.key==='End'/);
  assert.match(app,/e\.key==='Escape'/);
  assert.match(app,/e\.key==='Tab'/);
  assert.match(app,/closeModeMenu\(true\)/);
});

test('primary navigation and dialog controls expose localized accessible names',()=>{
  assert.match(source,/modesLabel:'أوضاع الحاسبة'/);
  assert.match(source,/modesLabel:'Calculator modes'/);
  assert.match(source,/\$\('modeMenuList'\)\.setAttribute\('aria-label',t\('modesLabel'\)\)/);
  assert.match(source,/\$\('settingsClose'\)\.setAttribute\('aria-label',t\('close'\)\)/);
  assert.match(source,/\$\('graphCanvas'\)\.setAttribute\('aria-label',t\('graphCanvasLabel'\)\)/);
});

test('settings, converter, and smart-tool selections expose their selected state',()=>{
  assert.match(app,/b\.setAttribute\('aria-pressed',it\[0\]===cur\?'true':'false'\)/);
  assert.match(app,/b\.setAttribute\('aria-pressed',k===S\.accent\?'true':'false'\)/);
  assert.match(app,/b\.setAttribute\('aria-pressed',k===i\?'true':'false'\)/);
  assert.match(app,/b\.setAttribute\('aria-pressed',i===ci\?'true':'false'\)/);
  assert.match(app,/b\.setAttribute\('aria-pressed',k===activeTool\?'true':'false'\)/);
});

test('calculator keypad actions expose localized accessible names, including the icon-only backspace key',()=>{
  assert.match(app,/function keyName\(v\)/);
  assert.match(app,/back:ar\?'حذف آخر رمز':'Delete last character'/);
  assert.match(app,/eq:ar\?'احسب النتيجة':'Calculate result'/);
  assert.match(app,/b\.setAttribute\('aria-label',keyName\(r\[1\]\)\)/);
  assert.match(app,/querySelectorAll\('\.pads button'\),function\(b\)\{b\.setAttribute\('aria-label',keyName\(b\.dataset\.v\)\)\}/);
});


test('angle mode controls expose localized names and selected degree/radian state',()=>{
  assert.match(app,/function updateAngleAccessibility\(\)/);
  assert.match(app,/وضع الزوايا: درجات/);
  assert.match(app,/Angle mode: degrees/);
  assert.match(app,/b\.setAttribute\('aria-pressed',S\.deg\?'true':'false'\)/);
  assert.match(app,/updateAngleAccessibility\(\);drawGraph\(\)/);
});


test('scientific keypad functions and constants expose localized accessible names',()=>{
  assert.match(app,/sin\(':ar\?/);
  assert.match(app,/جيب تمام الزاوية/);
  assert.match(app,/Natural logarithm/);
  assert.match(app,/Square root/);
  assert.match(app,/Euler constant to the power/);
  assert.match(app,/return names\[v\]\|\|v/);
});

test('primary action buttons and converter fields receive localized accessible names',()=>{
  assert.match(source,/<button class="ib" id="set" type="button"><\/button>/);
  assert.match(source,/<button class="mic" id="mic" type="button"><\/button>/);
  assert.match(app,/\$\('set'\)\.setAttribute\('aria-label',t\('settings'\)\)/);
  assert.match(app,/\$\('toolsShortcut'\)\.setAttribute\('aria-label',t\('tools'\)\)/);
  assert.match(app,/\$\('mic'\)\.setAttribute\('aria-label',t\('mic'\)\)/);
  assert.match(app,/\$\('swap'\)\.setAttribute\('aria-label',t\('swap'\)\)/);
  assert.match(app,/\$\('vA'\)\.setAttribute\('aria-label',t\('sourceValue'\)\)/);
  assert.match(app,/\$\('uA'\)\.setAttribute\('aria-label',t\('sourceUnit'\)\)/);
  assert.match(app,/\$\('vB'\)\.setAttribute\('aria-label',t\('convertedValue'\)\)/);
  assert.match(app,/\$\('uB'\)\.setAttribute\('aria-label',t\('targetUnit'\)\)/);
});
