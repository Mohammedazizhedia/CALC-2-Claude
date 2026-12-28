'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readHtml, readApp } = require('./helpers');

const html = readHtml();
const app = readApp();

test('settings dialog has an accessible name and modal semantics', () => {
  assert.ok(html.includes('role="dialog" aria-modal="true" aria-labelledby="settingsTitle"'));
  assert.ok(html.includes('id="settingsTitle"'));
});

test('opening settings moves focus into the dialog and hides the app background', () => {
  assert.ok(app.includes('settingsReturnFocus = document.activeElement'));
  assert.ok(app.includes("$('settingsClose').focus({ preventScroll: true })"));
  assert.ok(app.includes('appRoot.inert = true'));
  assert.ok(app.includes("appRoot.setAttribute('aria-hidden', 'true')"));
});

test('settings dialog traps forward and reverse keyboard focus', () => {
  assert.ok(app.includes("if (e.key !== 'Tab') return"));
  assert.ok(app.includes("panel.querySelectorAll('a[href],button:not([disabled])"));
  assert.ok(app.includes('if (e.shiftKey && active === first)'));
  assert.ok(app.includes('else if (!e.shiftKey && active === last)'));
  assert.ok(app.includes('if (!panel.contains(active))'));
});

test('closing settings restores background access and returns focus to the opener', () => {
  assert.ok(app.includes('appRoot.inert = false'));
  assert.ok(app.includes("appRoot.removeAttribute('aria-hidden')"));
  assert.ok(app.includes("settingsReturnFocus && settingsReturnFocus.isConnected ? settingsReturnFocus : $('set')"));
  assert.ok(app.includes('target.focus({ preventScroll: true })'));
});

test('Escape closes the dialog', () => {
  assert.ok(app.includes("if (e.key === 'Escape') { e.preventDefault(); closeSettings(); return; }"));
});
