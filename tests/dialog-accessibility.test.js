'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');

test('settings dialog has an accessible name and modal semantics',()=>{
  assert.match(html,/<div class="panel" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">/);
  assert.match(html,/<h2 id="settingsTitle"/);
});

test('opening settings moves assistive technology focus into the dialog and hides the app background',()=>{
  assert.match(app,/settingsReturnFocus=document.activeElement/);
  assert.match(app,/$\('settingsClose'\).focus/);
  assert.match(app,/appRoot.inert=true/);
  assert.match(app,/appRoot.setAttribute\('aria-hidden','true'\)/);
});

test('settings dialog traps forward and reverse keyboard focus',()=>{
  assert.match(app,/if\(e.key!=='Tab'\)return/);
  assert.match(app,/panel.querySelectorAll\('a\[href\],button:not\(\[disabled\]\)/);
  assert.match(app,/if\(e.shiftKey&&active===first\)/);
  assert.match(app,/else if\(!e.shiftKey&&active===last\)/);
  assert.match(app,/if\(!panel.contains\(active\)\)/);
});

test('closing settings restores background access and returns focus to the opener',()=>{
  assert.match(app,/appRoot.inert=false/);
  assert.match(app,/appRoot.removeAttribute\('aria-hidden'\)/);
  assert.match(app,/settingsReturnFocus&&settingsReturnFocus.isConnected?settingsReturnFocus:\$\('set'\)/);
  assert.match(app,/target.focus\(\{preventScroll:true\}\)/);
});

test('Escape closes the dialog',()=>{
  assert.match(app,/if\(e.key==='Escape'\)\{e.preventDefault\(\);closeSettings\(\);return\}/);
});
