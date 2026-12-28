'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readHtml, readApp, readCss } = require('./helpers');

const html = readHtml();
const app = readApp();
const css = readCss();

test('premium settings expose shape, density, motion and typography controls', () => {
  for (const id of ['sShape', 'sDensity', 'sMotion', 'sFontSize']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  for (const key of ['calcShape', 'calcDensity', 'calcMotion', 'calcFontSize']) {
    assert.ok(app.includes(key), key + ' preference must persist');
  }
});

test('visual baseline stays flat, readable, and respects reduced motion', () => {
  assert.doesNotMatch(html, /id="sDepth"/);
  assert.doesNotMatch(app, /calcDepth/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /font-variant-numeric:\s*tabular-nums/);
});

test('calculator layout exposes brand, history shortcut, mode switch, and Graph Studio controls', () => {
  for (const id of ['historyShortcut', 'modeMenuToggle', 'modeMenuList', 'graphCanvas', 'graphPresets', 'graphRoots', 'graphTooltip', 'graphZoomIn', 'graphZoomOut', 'graphReset', 'graphExport']) {
    assert.ok(html.includes('id="' + id + '"'), id + ' must be present');
  }
  for (const mode of ['std', 'sci', 'graph', 'conv', 'tools']) {
    assert.match(html, new RegExp('data-m="' + mode + '"'));
  }
});

test('settings sheet remains scrollable within short mobile viewports', () => {
  assert.match(css, /max-height:\s*calc\(100dvh - var\(--sa-top\) - 20px\)/);
  assert.match(css, /overflow-y:\s*auto/);
  assert.match(html, /id="settingsClose"/);
});

test('voice-controls preference hides both voice actions and their status row', () => {
  assert.match(app, /document\.body\.dataset\.voiceControls = S\.voiceControls \? 'on' : 'off'/);
  assert.match(css, /body\[data-voice-controls="off"\] \.mic/);
  assert.match(css, /body\[data-voice-controls="off"\] \.voice-status/);
});

test('all responsive modes keep keypads cleanly laid out in portrait and landscape', () => {
  assert.match(css, /grid-template-rows:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /grid-template-rows:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /@media \(orientation: landscape\) and \(min-width: 520px\)/);
  assert.match(css, /@media \(min-width: 760px\)/);
});

test('visual defaults follow system theme and persist user preferences', () => {
  assert.match(app, /ls\('calcTheme'\)/);
  for (const key of ['calcSkin', 'calcAccent', 'calcFont', 'calcShape', 'calcDensity', 'calcMotion', 'calcFontSize', 'calcLang', 'calcFinish', 'calcHaptics', 'calcSound', 'calcVoiceControls']) {
    assert.ok(app.includes(key), key + ' must be loaded and persisted');
  }
});

test('history restore uses selectMode so header dropdown stays synchronized', () => {
  assert.match(app, /function restore\(\)[\s\S]*?selectMode\('std'\)/);
});

test('angle toggle synchronizes both keypad badge and Graph Studio angle button', () => {
  assert.match(app, /function toggleAngleMode\(\)[\s\S]*?graphStudio\.syncAngle\(S\.deg\)/);
});
