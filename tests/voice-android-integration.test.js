const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const workflow=fs.readFileSync('.github/workflows/build-apk.yml','utf8');
const plugin=fs.readFileSync('native/android/BilingualSpeechRecognitionPlugin.java','utf8');
const tile=fs.readFileSync('native/android/CalculatorQuickTileService.java','utf8');

test('voice parser is loaded and recognition is independent from app language',()=>{
  assert.match(html,/voice-command-engine\.js/);
  assert.match(html,/BilingualSpeechRecognition/);
  assert.match(html,/CalcVoiceCommandEngine\.parse/);
  assert.match(html,/navigator\.language/);
});
test('recognized complete expressions are evaluated immediately',()=>{
  assert.match(html,/calc\(command\.expression\)/);
  assert.match(html,/S\.expr=command\.expression;S\.done=false;preview\(\);act\('eq'\)/);
});
test('Android native recognizer requests Arabic-English language switching',()=>{
  assert.match(plugin,/Build.VERSION.SDK_INT >= 34/);\n  assert.match(plugin,/EXTRA_LANGUAGE, fallbackLocales\\[localeAttempt\\]/);\n  assert.match(plugin,/EXTRA_ENABLE_LANGUAGE_DETECTION/);
  assert.match(plugin,/EXTRA_ENABLE_LANGUAGE_SWITCH/);
  assert.match(plugin,/ar-EG.*en-US/s);
  assert.match(plugin,/LANGUAGE_SWITCH_BALANCED/);
});
test('Quick Settings tile supports lock-screen launch and main activity is marked showWhenLocked',()=>{
  assert.match(tile,/isLocked\(\)/);
  assert.match(tile,/startActivity/);
  assert.match(workflow,/android:showWhenLocked="true"/);
  assert.match(workflow,/CalculatorQuickTileService/);
  assert.match(workflow,/native\/android/);
});
