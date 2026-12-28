import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const errors = [];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'www' || entry.name === 'android') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT);

// 1. Validate JS syntax for browser source & tests
for (const file of files) {
  if (!file.endsWith('.js')) continue;
  const rel = path.relative(ROOT, file);
  const code = fs.readFileSync(file, 'utf8');
  try {
    new vm.Script(code, { filename: rel });
  } catch (err) {
    errors.push(`JS syntax error in ${rel}: ${err.message}`);
  }
}

// 2. Validate JSON files
for (const file of files) {
  if (!file.endsWith('.json')) continue;
  const rel = path.relative(ROOT, file);
  try {
    JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    errors.push(`Invalid JSON in ${rel}: ${err.message}`);
  }
}

// 3. Validate CSS balanced braces
for (const file of files) {
  if (!file.endsWith('.css')) continue;
  const rel = path.relative(ROOT, file);
  const raw = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  let depth = 0;
  for (const ch of raw) {
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    if (depth < 0) break;
  }
  if (depth !== 0) errors.push(`Unbalanced CSS braces in ${rel} (depth=${depth})`);
}

// 4. Validate HTML cleanliness and asset references
const htmlPath = path.join(ROOT, 'src', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
if (/<script>([\s\S]*?)<\/script>/i.test(html)) {
  errors.push('src/index.html must not contain inline <script> blocks');
}
if (/<style>([\s\S]*?)<\/style>/i.test(html)) {
  errors.push('src/index.html must not contain inline <style> blocks');
}
for (const re of [/<link[^>]+href="([^"]+)"/g, /<script[^>]+src="([^"]+)"/g, /<img[^>]+src="([^"]+)"/g]) {
  let m;
  while ((m = re.exec(html)) !== null) {
    const ref = m[1];
    if (/^(https?:|data:|#)/.test(ref)) continue;
    const target = path.join(ROOT, 'src', ref);
    if (!fs.existsSync(target)) {
      errors.push(`src/index.html references missing file: ${ref}`);
    }
  }
}

// 5. Validate SVGs have well-formed opening/closing tags
for (const file of files) {
  if (!file.endsWith('.svg')) continue;
  const rel = path.relative(ROOT, file);
  const svg = fs.readFileSync(file, 'utf8');
  if (!/<svg\b/i.test(svg) || !/<\/svg>/i.test(svg)) {
    errors.push(`Malformed SVG in ${rel}`);
  }
}

// 6. Validate no duplicate keys in known literal dictionaries (smart-tools labels, voice NUM)
const appCode = fs.readFileSync(path.join(ROOT, 'src', 'js', 'app.js'), 'utf8');
const labelBlock = appCode.match(/var RESULT_LABELS = \{([\s\S]*?)\n  \};/);
if (labelBlock) {
  const seen = new Set();
  for (const m of labelBlock[1].matchAll(/^\s*([A-Za-z_]\w*)\s*:/gm)) {
    if (seen.has(m[1])) errors.push(`Duplicate RESULT_LABELS key in src/js/app.js: ${m[1]}`);
    seen.add(m[1]);
  }
}

if (errors.length) {
  console.error('Static checks failed:');
  for (const err of errors) console.error('  ✗', err);
  process.exit(1);
}

console.log(`Static checks passed (${files.filter(f => f.endsWith('.js')).length} JS, ${files.filter(f => f.endsWith('.css')).length} CSS, ${files.filter(f => f.endsWith('.svg')).length} SVG files).`);
