const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');
const source=html+'\n'+css+'\n'+app;
const main = fs.readFileSync('native/android/MainActivity.java', 'utf8');
const plugin = fs.readFileSync('native/android/CalcHapticsPlugin.java', 'utf8');

test('native haptics plugin is registered and maps semantic feedback styles', () => {
  assert.match(main, /registerPlugin\(CalcHapticsPlugin\.class\)/);
  assert.match(plugin, /@CapacitorPlugin\(name = "CalcHaptics"\)/);
  assert.match(plugin, /HapticFeedbackConstants\.KEYBOARD_TAP/);
  assert.match(plugin, /HapticFeedbackConstants\.CONFIRM/);
  assert.match(plugin, /HapticFeedbackConstants\.REJECT/);
  assert.match(plugin, /boolean performed = webView\.performHapticFeedback\(feedback\)/);
  assert.match(plugin, /if \(performed\) call\.resolve\(\)/);
  assert.match(plugin, /call\.reject\("Android did not perform haptic feedback/);
});

test('haptics are user-configurable, persistent, and wired to calculator actions', () => {
  assert.match(source, /id="sHaptics"/);
  assert.match(source, /calcHaptics/);
  assert.match(source, /function haptic\(kind\)/);
  assert.match(source, /haptic\('tap'\)/);
  assert.match(source, /haptic\(S\.prev===t\('err'\)\?'error':'success'\)/);
  assert.match(source, /Haptic feedback/);
  assert.match(source, /الاهتزاز اللمسي/);
  assert.match(source, /plugin\.impact\(\{style:kind\|\|'tap'\}\)\.catch\(function\(\)\{\}\)/);
});
