'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { readHtml, readApp, readGraphUi, readCss } = require('./helpers');

const html = readHtml();
const app = readApp();
const graphUi = readGraphUi();
const css = readCss();
const main = fs.readFileSync('native/android/MainActivity.java', 'utf8');
const tts = fs.readFileSync('native/android/CalcTextToSpeechPlugin.java', 'utf8');
const tile = fs.readFileSync('native/android/CalculatorQuickTileService.java', 'utf8');

test('Settings Studio opens safely and reports its own initialization errors', () => {
  assert.match(app, /function openSettings\(\)/);
  assert.match(app, /buildSettings\(\)/);
  assert.match(app, /\$\('sheet'\)\.hidden = false/);
  assert.match(app, /appRoot\.inert = true/);
  assert.match(app, /settingsReturnFocus = document\.activeElement/);
  assert.match(app, /CALC settings failed to open/);
  assert.match(css, /\.sheet\s*\{[\s\S]*?pointer-events:\s*auto/);
  assert.match(app, /window\.calcHandleBack = function/);
});

test('Android Back closes overlays and returns to calculator before exiting', () => {
  assert.match(main, /getOnBackPressedDispatcher\(\)\.addCallback/);
  assert.match(main, /window\.calcHandleBack/);
  assert.match(app, /if \(!\$\('sheet'\)\.hidden\) \{ closeSettings\(\); return true; \}/);
  assert.match(app, /document\.body\.dataset\.mode !== 'std'/);
});

test('spoken results are serialized and use speech-only audio attributes', () => {
  assert.match(tts, /CONTENT_TYPE_SPEECH/);
  assert.match(tts, /USAGE_ASSISTANCE_ACCESSIBILITY/);
  assert.match(tts, /setOnUtteranceProgressListener/);
  assert.match(tts, /TextToSpeech\.QUEUE_FLUSH/);
  assert.match(tts, /engine\.stop\(\)/);
  assert.match(tts, /calc-result-/);
  assert.match(tts, /onDone\(String utteranceId\)/);
});

test('compact top bar provides mode dropdown and direct History/Tools access', () => {
  assert.match(html, /<div class="top-actions">/);
  assert.match(html, /id="modeMenuToggle"/);
  assert.match(html, /id="modeMenuList"/);
  assert.match(html, /id="toolsShortcut"/);
  assert.match(app, /function selectMode\(mode\)/);
  assert.match(html, /data-mode-choice="sci"/);
  assert.match(html, /data-mode-choice="graph"/);
});

test('microphone and speaker visibility is a persistent user setting', () => {
  assert.match(html, /id="sVoice"/);
  assert.match(app, /calcVoiceControls/);
  assert.match(app, /function applyVoiceControls\(\)/);
  assert.match(css, /data-voice-controls="off"/);
});

test('ambiguous voice alternatives are not executed as if they were certain', () => {
  assert.match(app, /var valid = \[\];/);
  assert.match(app, /valid\.length === 1 && voice\(valid\[0\]\.text\)/);
  assert.match(app, /valid\.length > 1/);
  assert.match(app, /voiceAmbiguous/);
});

test('iPhone and Samsung skins are independent persisted interface choices', () => {
  assert.match(html, /id="sSkin"/);
  assert.match(app, /calcSkin/);
  assert.match(css, /data-skin="iphone"/);
  assert.match(css, /data-skin="samsung"/);
});

test('Graph Studio UI accepts multiple functions, uses safe engine, and renders legend + roots', () => {
  assert.match(html, /data-mode-choice="graph"/);
  assert.match(html, /textarea id="graphExpr"/);
  assert.match(html, /id="graphCanvas"/);
  assert.match(html, /id="graphLegend"/);
  assert.match(html, /id="graphRoots"/);
  assert.match(graphUi, /engine\.sampleManyDetailed/);
  assert.match(graphUi, /engine\.findRoots/);
});

test('Quick Settings tile collapses panel and launches safely via PendingIntent on Android 14+ without bypassing lock screen', () => {
  const qsIcon = fs.readFileSync('native/android/ic_qs_calc.xml', 'utf8');
  assert.match(tile, /startActivityAndCollapse\(pending\)/);
  assert.match(tile, /startActivityAndCollapse\(intent\)/);
  assert.match(tile, /Build\.VERSION\.SDK_INT\s*>=\s*34/);
  assert.match(tile, /PendingIntent\.FLAG_UPDATE_CURRENT \| PendingIntent\.FLAG_IMMUTABLE/);
  assert.doesNotMatch(tile, /getApplicationContext\(\)\.startActivity/);
  assert.doesNotMatch(tile, /unlockAndRun/);
  assert.match(qsIcon, /android:fillColor="#00000000"/);
  assert.match(qsIcon, /android:strokeColor="#FFFFFFFF"/);
  assert.doesNotMatch(qsIcon, /#FF24517F|#FF8DBBEA|#FFF18C3B/);
});

test('mode dropdown supports keyboard menu navigation and restores focus on dismissal', () => {
  assert.match(html, /aria-controls="modeMenuList"/);
  assert.match(html, /role="menu" aria-label="Calculator modes"/);
  assert.match(app, /function closeModeMenu\(restoreFocus\)/);
  assert.match(app, /function openModeMenu\(focusLast\)/);
  assert.match(app, /e\.key === 'ArrowDown'/);
  assert.match(app, /e\.key === 'ArrowUp'/);
  assert.match(app, /e\.key === 'Home'/);
  assert.match(app, /e\.key === 'End'/);
  assert.match(app, /e\.key === 'Escape'/);
  assert.match(app, /e\.key === 'Tab'/);
  assert.match(app, /closeModeMenu\(true\)/);
});

test('primary navigation and dialog controls expose localized accessible names', () => {
  assert.match(app, /modesLabel: 'أوضاع الحاسبة'/);
  assert.match(app, /modesLabel: 'Calculator modes'/);
  assert.match(app, /\$\('modeMenuList'\)\.setAttribute\('aria-label', t\('modesLabel'\)\)/);
  assert.match(app, /\$\('settingsClose'\)\.setAttribute\('aria-label', t\('close'\)\)/);
  assert.match(app, /\$\('graphCanvas'\)\.setAttribute\('aria-label', t\('graphCanvasLabel'\)\)/);
});

test('settings, converter, and smart-tool selections expose aria-pressed state', () => {
  assert.match(app, /b\.setAttribute\('aria-pressed', it\[0\] === cur \? 'true' : 'false'\)/);
  assert.match(app, /b\.setAttribute\('aria-pressed', k === S\.accent \? 'true' : 'false'\)/);
  assert.match(app, /b\.setAttribute\('aria-pressed', k === i \? 'true' : 'false'\)/);
  assert.match(app, /b\.setAttribute\('aria-pressed', k === activeTool \? 'true' : 'false'\)/);
});

test('calculator keypad and angle controls expose localized accessible names', () => {
  assert.match(app, /function keyName\(v\)/);
  assert.match(app, /back: ar \? 'حذف آخر رمز' : 'Delete last character'/);
  assert.match(app, /eq: ar \? 'احسب النتيجة' : 'Calculate result'/);
  assert.match(app, /function updateAngleAccessibility\(\)/);
  assert.match(app, /وضع الزوايا: درجات/);
  assert.match(app, /Angle mode: degrees/);
});
