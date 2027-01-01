'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { readHtml, readApp } = require('./helpers');

const html = readHtml();
const app = readApp();
const plugin = fs.readFileSync('native/android/BilingualSpeechRecognitionPlugin.java', 'utf8');
const main = fs.readFileSync('native/android/MainActivity.java', 'utf8');
const tile = fs.readFileSync('native/android/CalculatorQuickTileService.java', 'utf8');
const prepareAndroid = fs.readFileSync('scripts/prepare-android.mjs', 'utf8');

test('voice parser is loaded and recognition is independent from app language', () => {
  assert.match(html, /js\/engines\/voice-command-engine\.js/);
  assert.match(app, /BilingualSpeechRecognition/);
  assert.match(app, /CalcVoiceCommandEngine\.parse/);
  assert.match(app, /locales = \['ar-EG', 'en-US'\]/);
  assert.match(app, /recognizeFallback/);
});

test('unusable native transcripts trigger alternate-language recognition and merge candidates', () => {
  assert.match(app, /function hasParsedVoiceCommand\(matches\)/);
  assert.match(app, /if \(hasParsedVoiceCommand\(nativeMatches\)\) return nativeMatches/);
  assert.match(app, /return recognizeFallback\(\)\.then\(function \(fallbackMatches\)/);
});

test('recognized complete expressions are evaluated immediately', () => {
  assert.match(app, /calc\(command\.expression\)/);
  assert.match(app, /S\.expr = command\.expression;/);
  assert.match(app, /act\('eq'\)/);
});

test('Android native recognizer supports automatic language switching on Android 14 and locale fallback below it', () => {
  assert.match(plugin, /Build\.VERSION\.SDK_INT >= 34/);
  assert.match(plugin, /EXTRA_LANGUAGE, fallbackLocales\[Math\.max\(0, localeIndex\)\]/);
  assert.match(plugin, /EXTRA_ENABLE_LANGUAGE_DETECTION/);
  assert.match(plugin, /EXTRA_ENABLE_LANGUAGE_SWITCH/);
  assert.match(plugin, /ar-EG.*en-US/s);
  assert.match(plugin, /EXTRA_PARTIAL_RESULTS, true/);
  assert.match(app, /addListener\('partialResult'/);
});

test('custom Capacitor recognizer and permissions are configured by prepare-android.mjs', () => {
  assert.match(main, /registerPlugin\(BilingualSpeechRecognitionPlugin\.class\)/);
  assert.match(prepareAndroid, /android\.permission\.RECORD_AUDIO/);
  assert.match(prepareAndroid, /android\.speech\.RecognitionService/);
});

test('Quick Settings tile launches through the system-authorized path from lock screen', () => {
  assert.match(tile, /extends TileService/);
  assert.match(prepareAndroid, /CalculatorQuickTileService/);
  assert.match(prepareAndroid, /BIND_QUICK_SETTINGS_TILE/);
  assert.match(prepareAndroid, /android:showWhenLocked="true"/);
  assert.match(main, /setShowWhenLocked\(true\)/);
  assert.match(main, /setTurnScreenOn\(true\)/);
  assert.doesNotMatch(main, /requestDismissKeyguard|KeyguardManager/);
});

test('native Android text-to-speech plugin is registered and supports locale selection', () => {
  const tts = fs.readFileSync('native/android/CalcTextToSpeechPlugin.java', 'utf8');
  assert.match(main, /registerPlugin\(CalcTextToSpeechPlugin\.class\)/);
  assert.match(tts, /@CapacitorPlugin\(name = "CalcTextToSpeech"\)/);
  assert.match(app, /CalcTextToSpeech/);
});
