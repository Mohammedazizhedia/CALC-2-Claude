'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { readHtml, readApp } = require('./helpers');

const html = readHtml();
const app = readApp();
const main = fs.readFileSync('native/android/MainActivity.java', 'utf8');
const plugin = fs.readFileSync('native/android/CalcHapticsPlugin.java', 'utf8');

test('native haptics plugin is registered and maps semantic feedback styles', () => {
  assert.match(main, /registerPlugin\(CalcHapticsPlugin\.class\)/);
  assert.match(plugin, /@CapacitorPlugin\(name = "CalcHaptics"\)/);
  assert.match(plugin, /HapticFeedbackConstants\.KEYBOARD_TAP/);
  assert.match(plugin, /HapticFeedbackConstants\.CONFIRM/);
  assert.match(plugin, /HapticFeedbackConstants\.REJECT/);
  assert.match(plugin, /boolean performed = webView\.performHapticFeedback\(feedback\)/);
});

test('haptics are user-configurable, persistent, and wired to calculator actions', () => {
  assert.match(html, /id="sHaptics"/);
  assert.match(app, /calcHaptics/);
  assert.match(app, /function haptic\(kind\)/);
  assert.match(app, /haptic\('tap'\)/);
  assert.match(app, /haptic\(S\.prev === t\('err'\) \? 'error' : 'success'\)/);
  assert.match(app, /Haptic feedback/);
  assert.match(app, /الاهتزاز اللمسي/);
});
