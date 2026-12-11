const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('native/android/MainActivity.java','utf8');
const tts=fs.readFileSync('native/android/CalcTextToSpeechPlugin.java','utf8');

test('Settings Studio opens safely and reports its own initialization errors',()=>{
  assert.match(html,/function openSettings\(\)/);
  assert.match(html,/buildSettings\(\);\s*\$\('sheet'\)\.hidden=false/);
  assert.match(html,/CALC settings failed to open/);
  assert.match(html,/\.sheet\{[^}]*pointer-events:auto/);
  assert.match(html,/window\.calcHandleBack=function\(\)/);
});

test('Android Back closes overlays and returns to calculator before exiting',()=>{
  assert.match(main,/getOnBackPressedDispatcher\(\)\.addCallback/);
  assert.match(main,/window\.calcHandleBack/);
  assert.match(html,/if\(!\$\('sheet'\)\.hidden\)\{closeSettings\(\);return true\}/);
  assert.match(html,/document\.body\.dataset\.mode!=='std'/);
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
  assert.match(html,/<div class="top-actions">/);
  assert.match(html,/id="modeMenuToggle"/);
  assert.match(html,/id="modeMenuList"/);
  assert.match(html,/id="toolsShortcut"/);
  assert.match(html,/\.tabs\{display:none!important\}/);
  assert.match(html,/function selectMode\(mode\)/);
  assert.match(html,/data-mode-choice="sci"/);
});
test('microphone and speaker visibility is a persistent user setting',()=>{
  assert.match(html,/id="sVoice"/);
  assert.match(html,/calcVoiceControls/);
  assert.match(html,/function applyVoiceControls\(\)/);
  assert.match(html,/data-voice-controls="off"/);
});
test('ambiguous voice alternatives are not executed as if they were certain',()=>{
  assert.match(html,/var heard=matches\[0\]\|\|'',valid=\[\],seen=\{\}/);
  assert.match(html,/valid\.length===1&&voice\(valid\[0\]\.text\)/);
  assert.match(html,/valid\.length>1/);
  assert.match(html,/voiceAmbiguous/);
});

test('iPhone and Samsung skins are independent persisted interface choices',()=>{
  assert.match(html,/id="sSkin"/);
  assert.match(html,/calcSkin/);
  assert.match(html,/data-skin="iphone"/);
  assert.match(html,/data-skin="samsung"/);
});
test('graphing mode is reachable and uses the safe graph engine',()=>{
  assert.match(html,/data-mode-choice="graph"/);
  assert.match(html,/id="graphCanvas"/);
  assert.match(html,/CalcGraphEngine\.sample/);
  assert.match(html,/graph-engine\.js/);
});

test('graphing UI accepts multiple function expressions and renders a legend',()=>{
  assert.match(html,/textarea id="graphExpr"/);
  assert.match(html,/id="graphLegend"/);
  assert.match(html,/CalcGraphEngine\.sampleMany/);
});

const tile=fs.readFileSync('native/android/CalculatorQuickTileService.java','utf8');
test('Quick Settings tile launches through Android TileService API while keyguard is active',()=>{
  assert.match(tile,/startActivityAndCollapse\(pending\)/);
  assert.match(tile,/startActivityAndCollapse\(intent\)/);
  assert.match(tile,/Build\.VERSION\.SDK_INT\s*>=\s*34/);
  assert.doesNotMatch(tile,/getApplicationContext\(\)\.startActivity/);
  assert.doesNotMatch(tile,/if\s*\(isLocked\(\)\)/);
});


test('tablet layout prioritizes a large display and compact keypad',()=>{
  assert.match(html,/Tablet-first professional layout/);
  assert.match(html,/@media \(min-width: 700px\)/);
  assert.match(html,/max-width: 1440px/);
  assert.match(html,/grid-template-columns: minmax\\(420px, 1\\.18fr\\) minmax\\(0, \.82fr\\)/);
  assert.match(html,/\.screen \{[\s\S]*?min-height: clamp\(190px, 26vh, 285px\)/);
  assert.match(html,/\.k \{[\s\S]*?font-size: clamp\(1rem, 1\.45vw, 1\.42rem\)/);
});
