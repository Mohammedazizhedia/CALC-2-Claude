import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');
const OUT_DIR = path.join(ROOT, 'www');
const pkgVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
const [major, minor] = pkgVersion.split('.');
const VERSION = process.env.CALC_VERSION || (process.env.GITHUB_RUN_NUMBER ? `${major}.${minor}.${process.env.GITHUB_RUN_NUMBER}` : pkgVersion);

function copyRecursive(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyRecursive(srcPath, dstPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

fs.rmSync(OUT_DIR, { recursive: true, force: true });
copyRecursive(SRC_DIR, OUT_DIR);

// Inject runtime version into built HTML
const htmlPath = path.join(OUT_DIR, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
if (!html.includes('__CALC_VERSION__')) {
  console.error('Error: __CALC_VERSION__ placeholder missing from src/index.html');
  process.exit(1);
}
fs.writeFileSync(htmlPath, html.replaceAll('__CALC_VERSION__', VERSION));

// Copy optional cached webfonts downloaded in CI
const fontCache = process.env.CALC_FONT_CACHE || '';
if (fontCache && fs.existsSync(fontCache)) {
  const fontsOut = path.join(OUT_DIR, 'assets', 'fonts');
  fs.mkdirSync(fontsOut, { recursive: true });
  for (const name of fs.readdirSync(fontCache)) {
    if (name.endsWith('.ttf')) {
      fs.copyFileSync(path.join(fontCache, name), path.join(fontsOut, name));
    }
  }
}

// Verify all local HTML references exist in www/
const refPatterns = [
  /<link[^>]+href="([^"]+)"/g,
  /<script[^>]+src="([^"]+)"/g,
  /<img[^>]+src="([^"]+)"/g
];
const missing = [];
for (const re of refPatterns) {
  let match;
  while ((match = re.exec(html)) !== null) {
    const ref = match[1];
    if (/^(https?:|data:|#)/.test(ref)) continue;
    const target = path.join(OUT_DIR, ref);
    if (!fs.existsSync(target)) missing.push(ref);
  }
}
if (missing.length) {
  console.error('Missing assets referenced by index.html:', missing.join(', '));
  process.exit(1);
}

console.log(`Built web bundle in www/ (CALC v${VERSION})`);
