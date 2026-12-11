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
