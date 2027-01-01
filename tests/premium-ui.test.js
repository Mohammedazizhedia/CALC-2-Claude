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

test('expression display supports cursor-aware editing without popping mobile keyboard', () => {
  assert.match(html, /<input class="expr" id="expr" type="text" inputmode="none"/);
  assert.match(app, /function getCaretRange\(\)/);
  assert.match(app, /function setCaret\(/);
  assert.match(app, /keepExprCaret/);
});

test('memory bar and Ans shortcut are present and persisted', () => {
  for (const id of ['memBar', 'memAns', 'memMC', 'memMR', 'memPlus', 'memMinus', 'memCopy']) {
    assert.ok(html.includes('id="' + id + '"'), id + ' must be present');
  }
  assert.ok(app.includes('calcMemoryV1'));
});

test('history workspace supports search, edit, use result, copy, notes, pinning, and CSV export', () => {
  assert.ok(html.includes('id="histSearch"'));
  assert.ok(html.includes('id="histExport"'));
  assert.match(app, /function exportHistoryCsv\(\)/);
  assert.match(app, /editExpr/);
  assert.match(app, /useResult/);
  assert.match(app, /is-pinned/);
  assert.match(app, /clearedUnpinned/);
});

test('Android lock-screen launch declares APP_CALCULATOR, shortcuts, and keeps keyguard secure', () => {
  const fs = require('node:fs');
  const main = fs.readFileSync('native/android/MainActivity.java', 'utf8');
  const shortcuts = fs.readFileSync('native/android/shortcuts.xml', 'utf8');
  const prep = fs.readFileSync('scripts/prepare-android.mjs', 'utf8');
  assert.match(main, /protected void onNewIntent/);
  assert.match(main, /window\.calcSelectMode/);
  assert.doesNotMatch(main, /requestDismissKeyguard|KeyguardManager/);
  assert.match(prep, /android\.intent\.category\.APP_CALCULATOR/);
  assert.match(prep, /shortcuts\.xml/);
  assert.match(shortcuts, /calc_graph/);
  assert.match(shortcuts, /calc_sci/);
  assert.match(app, /window\.calcSelectMode = selectMode/);
  assert.match(html, /data-i="lockScreenGuide"/);
});

test('Graph Studio exposes f\'(x) derivative overlay toggle and Simpson integral readout', () => {
  assert.ok(html.includes('id="graphToggleDeriv"'));
  assert.match(require('./helpers').readGraphUi(), /engine\.derivativeAt/);
  assert.match(require('./helpers').readGraphUi(), /engine\.integrate/);
});

test('Settings Studio exposes validated offline JSON backup and restore controls', () => {
  for (const id of ['backupExport', 'backupImport', 'backupFile']) {
    assert.ok(html.includes('id="' + id + '"'), id + ' must be present');
  }
  assert.match(app, /function exportBackupJson\(\)/);
  assert.match(app, /function importBackupJson\(/);
  assert.match(app, /schemaVersion !== 1/);
});

test('native Android Home Screen widget is registered with immutable PendingIntents, live result sync, and zero polling', () => {
  const fs = require('node:fs');
  const widgetJava = fs.readFileSync('native/android/CalcWidgetProvider.java', 'utf8');
  const widgetPlugin = fs.readFileSync('native/android/CalcWidgetPlugin.java', 'utf8');
  const widgetInfo = fs.readFileSync('native/android/calc_widget_info.xml', 'utf8');
  const main = fs.readFileSync('native/android/MainActivity.java', 'utf8');
  const prep = fs.readFileSync('scripts/prepare-android.mjs', 'utf8');
  assert.match(widgetJava, /PendingIntent\.FLAG_IMMUTABLE/);
  assert.match(widgetJava, /widget_last_result/);
  assert.match(widgetPlugin, /@CapacitorPlugin\(name = "CalcWidget"\)/);
  assert.match(main, /registerPlugin\(CalcWidgetPlugin\.class\)/);
  assert.match(app, /syncWidgetResult/);
  assert.match(widgetInfo, /updatePeriodMillis="0"/);
  assert.match(prep, /CalcWidgetProvider/);
  assert.match(prep, /calc_widget\.xml/);
  assert.match(prep, /calc_widget_info\.xml/);
});
