'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = process.cwd();
const STYLES_DIR = path.join(ROOT, 'src', 'styles');

function readHtml() {
  return fs.readFileSync(path.join(ROOT, 'src', 'index.html'), 'utf8');
}

function readApp() {
  return fs.readFileSync(path.join(ROOT, 'src', 'js', 'app.js'), 'utf8');
}

function readGraphUi() {
  return fs.readFileSync(path.join(ROOT, 'src', 'js', 'graph-ui.js'), 'utf8');
}

function readCss() {
  return fs.readdirSync(STYLES_DIR)
    .filter(name => name.endsWith('.css'))
    .sort()
    .map(name => fs.readFileSync(path.join(STYLES_DIR, name), 'utf8'))
    .join('\n');
}

function readIcon(variant = 'dark') {
  const file = variant === 'light' ? 'icon-light.svg' : 'icon.svg';
  return fs.readFileSync(path.join(ROOT, 'src', 'assets', 'icons', file), 'utf8');
}

function readWorkflow() {
  return fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'build-apk.yml'), 'utf8');
}

module.exports = { readHtml, readApp, readGraphUi, readCss, readIcon, readWorkflow };
