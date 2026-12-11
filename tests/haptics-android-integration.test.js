const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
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
  assert.match(html, /id="sHaptics"/);
  assert.match(html, /calcHaptics/);
  assert.match(html, /function haptic\(kind\)/);
  assert.match(html, /haptic\('tap'\)/);
  assert.match(html, /haptic\(S\.prev===t\('err'\)\?'error':'success'\)/);
  assert.match(html, /Haptic feedback/);
  assert.match(html, /الاهتزاز اللمسي/);
  assert.match(html, /plugin\.impact\(\{style:kind\|\|'tap'\}\)\.catch\(function\(\)\{\}\)/);
});
