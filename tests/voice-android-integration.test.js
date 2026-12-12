const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');
const source=html+'\n'+css+'\n'+app;
const workflow=fs.readFileSync('.github/workflows/build-apk.yml','utf8');
const plugin=fs.readFileSync('native/android/BilingualSpeechRecognitionPlugin.java','utf8');
const main=fs.readFileSync('native/android/MainActivity.java','utf8');
const tile=fs.readFileSync('native/android/CalculatorQuickTileService.java','utf8');

test('voice parser is loaded and recognition is independent from app language',()=>{
  assert.match(source,/voice-command-engine\.js/);
  assert.match(source,/BilingualSpeechRecognition/);
  assert.match(source,/CalcVoiceCommandEngine\.parse/);
  assert.match(source,/locales=\['ar-EG','en-US'\]/);
  assert.match(source,/recognizeFallback/);
});
test('unusable native transcripts trigger alternate-language recognition and merge candidates',()=>{
  assert.match(source,/function hasParsedVoiceCommand\(matches\)/);
  assert.match(source,/if\(hasParsedVoiceCommand\(nativeMatches\)\)return nativeMatches/);
  assert.match(source,/return recognizeFallback\(\)\.then\(function\(fallbackMatches\)/);
  assert.match(source,/combined\.indexOf\(match\)<0\)combined\.push\(match\)/);
});
test('recognized complete expressions are evaluated immediately',()=>{
  assert.match(source,/calc\(command\.expression\)/);
  assert.match(source,/S\.expr=command\.expression;S\.done=false;preview\(\);act\('eq'\)/);
});
test('Android native recognizer supports automatic language switching on Android 14 and locale fallback below it',()=>{
  assert.match(plugin,/Build\.VERSION\.SDK_INT >= 34/);
  assert.match(plugin,/EXTRA_LANGUAGE, fallbackLocales\[Math\.max\(0, localeIndex\)\]/);
  assert.match(plugin,/EXTRA_ENABLE_LANGUAGE_DETECTION/);
  assert.match(plugin,/EXTRA_ENABLE_LANGUAGE_SWITCH/);
  assert.match(plugin,/ar-EG.*en-US/s);
  assert.match(plugin,/LANGUAGE_SWITCH_BALANCED/);
  assert.match(plugin,/localeAttempt\+\+/);
  assert.match(plugin,/EXTRA_PARTIAL_RESULTS, true/);
  assert.match(plugin,/notifyListeners\("partialResult", event\)/);
  assert.match(source,/addListener\('partialResult'/);
  assert.match(source,/voiceStatus/);
  assert.match(source,/Android: '\+nativeMessage\+' \| fallback: '\+fallbackMessage/);
  assert.match(source,/message\+\(detail\?' — '\+detail/);
});
test('custom Capacitor recognizer is registered and permissions are declared',()=>{
  assert.match(main,/registerPlugin\(BilingualSpeechRecognitionPlugin\.class\)/);
  assert.match(main,/registerPlugin\(CalcTextToSpeechPlugin\.class\)/);
  assert.match(workflow,/android:name="android\.permission\.RECORD_AUDIO"/);
  assert.match(workflow,/native\/android/);
});
test('Quick Settings tile launches through the system-authorized path from lock screen',()=>{
  assert.match(tile,/startActivityAndCollapse\(pending\)/);
  assert.match(tile,/startActivityAndCollapse\(intent\)/);
  assert.match(tile,/Build\.VERSION\.SDK_INT\s*>=\s*34/);
  assert.doesNotMatch(tile,/getApplicationContext\(\)\.startActivity/);
  assert.match(tile,/isLocked\(\)/);\n  assert.match(tile,/startActivity\(intent\)/);
  assert.match(workflow,/android:showWhenLocked="true"/);
  assert.match(workflow,/android:turnScreenOn="true"/);
  assert.match(workflow,/CalculatorQuickTileService/);
});

test('native Android text-to-speech plugin is registered and supports locale selection',()=>{
  const tts=fs.readFileSync('native/android/CalcTextToSpeechPlugin.java','utf8');
  assert.match(main,/registerPlugin\(CalcTextToSpeechPlugin\.class\)/);
  assert.match(tts,/TextToSpeech/);
  assert.match(tts,/Locale\.forLanguageTag\(language\)/);
  assert.match(tts,/engine\.speak\(/);
  assert.match(tts,/setOnUtteranceProgressListener/);
  assert.match(tts,/TextToSpeech\.QUEUE_FLUSH/);
  assert.match(tts,/USAGE_ASSISTANCE_ACCESSIBILITY/);
  assert.match(tts,/isLanguageAvailable\(locale\)/);
  assert.match(source,/CalcTextToSpeech/);
  assert.match(source,/function browserSpeakResult\(text,language\)/);
  assert.match(source,/voices\.find\(function\(v\)\{return v\.lang&&v\.lang\.toLowerCase\(\)\.indexOf\(prefix\)===0\}\)/);
  assert.match(source,/utterance\.onerror=function\(\)/);
});
test('Android app label is CALC and package identity is stable',()=>{
  assert.match(workflow,/npx cap init CALC com\.mohammed\.calculator/);
  assert.match(workflow,/android:label="CALC"/);
  assert.match(workflow,/Verified Android application label: CALC/);
});
