const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const app=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('styles.css','utf8');
const source=html+'\n'+css+'\n'+app;
const icon = fs.readFileSync('icon.svg', 'utf8');

test('premium settings expose shape, density, motion and typography controls', () => {
  for (const id of ['sShape', 'sDensity', 'sMotion', 'sFontSize']) {
    assert.match(source, new RegExp('id="' + id + '"'));
  }
  for (const key of ['calcShape', 'calcDensity', 'calcMotion', 'calcFontSize']) {
    assert.ok(source.includes(key), key + ' preference must persist');
  }
});

test('the calculator uses a flat, readable visual baseline without 3D depth controls', () => {
  assert.doesNotMatch(source, /id="sDepth"/);
  assert.doesNotMatch(source, /Depth & 3D effects|التأثيرات ثلاثية الأبعاد/);
  assert.match(source, /font-size:clamp\(1\.85rem/);
  assert.match(source, /voiceStatus/);
  assert.match(source, /prefers-reduced-motion/);
});

test('the Figma-generated CALC vector launcher icon uses the approved new brand geometry', () => {
  assert.match(icon, /<svg width="1024" height="1024"/);
  assert.match(icon, /#191A23/);
  assert.match(icon, /#090B12/);
  assert.match(icon, /#8C69DD/);
  assert.match(icon, /#C4FF38/);
  assert.match(icon, /<linearGradient/);
  assert.match(icon, /clipPath/);
});

test('the Figma calculator layout exposes brand, mode switch and section navigation', () => {
  for (const id of ['brand-icon', 'historyShortcut', 'tabs']) {
    assert.ok(html.includes(id), id + ' must be present');
  }
  for (const mode of ['std', 'sci', 'graph', 'conv', 'tools']) {
    assert.match(html, new RegExp('data-m="' + mode + '"'));
  }
  assert.ok(app.includes("selectMode('history')"));
  assert.ok(app.includes("selectMode(b.dataset.m)"));
});


test('mobile calculator keeps all scientific and standard key rows above the navigation bar', () => {
  assert.match(css, /grid-template-rows:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /grid-template-rows:repeat\(5,minmax\(0,1fr\)\)/);
  assert.match(css, /\.k\{min-height:0;height:100%/);
  assert.match(css, /bottom-nav\{position:relative;inset:auto/);
  assert.match(css, /header::before\{content:none!important/);
});

test('settings sheet remains scrollable within short mobile viewports', () => {
  assert.match(css, /max-height:calc\(100dvh - env\(safe-area-inset-top,0px\) - 8px\)/);
  assert.match(css, /overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain/);
  assert.match(html, /id="settingsClose"/);
  assert.ok(app.includes("$('set').addEventListener('click',openSettings)"));
  assert.ok(app.includes("$('settingsClose').addEventListener('click',closeSettings)"));
});

test('Capacitor web bundle includes the CALC brand icon referenced by the header', () => {
  const workflow = fs.readFileSync('.github/workflows/build-apk.yml', 'utf8');
  assert.match(html, /src="icon\.svg"/);
  assert.match(workflow, /graph-engine\.js icon\.svg icon-light\.svg www\//);
});


test('light theme semantic text and result colors maintain strong contrast', () => {
  assert.match(app, /l:\{bg:'#F6F2FC',sur:'#FFFFFF',sv:'#ECE5F8',tx:'#1E1233',mut:'#5B4B7A',line:'#D8CCEE'/);  
  assert.match(css, /body\[data-t="light"\] \.out,[\s\S]*?color:#26384D/);
  assert.match(css, /body\[data-t="light"\] \.hist-expression,[\s\S]*?color:#34465B/);
});

test('calculator modes are available side by side in the footer, with compact active calculator chrome', () => {
  assert.match(html, /data-m="std"[\s\S]*?data-i="std"[\s\S]*?data-m="sci"[\s\S]*?data-i="sci"/);
  assert.doesNotMatch(html, /id="standardModeButton"|id="scientificModeButton"/);
  assert.match(app, /var navMode=mode;/);
  assert.match(css, /grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
  assert.match(css, /body\[data-mode="std"\] \.brand-copy,[\s\S]*?body\[data-mode="sci"\] \.brand-copy\{display:none\}/);
  assert.match(css, /body\[data-mode="std"\] \.bottom-nav button span,[\s\S]*?display:none/);
});

test('Android calculator activity can appear above keyguard without requesting keyguard dismissal', () => {
  const activity = fs.readFileSync('native/android/MainActivity.java', 'utf8');
  const tile = fs.readFileSync('native/android/CalculatorQuickTileService.java', 'utf8');
  const workflow = fs.readFileSync('.github/workflows/build-apk.yml', 'utf8');
  assert.match(activity, /setShowWhenLocked\(true\)/);
  assert.match(activity, /setTurnScreenOn\(true\)/);
  assert.doesNotMatch(activity, /requestDismissKeyguard|KeyguardManager/);
  assert.match(tile, /startActivityAndCollapse/);
  assert.match(workflow, /android:showWhenLocked="true"/);
  assert.match(workflow, /android:turnScreenOn="true"/);
});


test('approved violet prism icon is the only packaged CALC brand source', () => {
  assert.match(icon, /#191A23/);
  assert.match(icon, /#8C69DD/);
  assert.match(icon, /#C4FF38/);
  assert.doesNotMatch(icon, /#091426|#39E6CF|#EBCB91/);
});


test('lock-screen Quick Settings launch is declared and uses the system tile launch contract', () => {
  const tile = fs.readFileSync('native/android/CalculatorQuickTileService.java', 'utf8');
  const activity = fs.readFileSync('native/android/MainActivity.java', 'utf8');
  const workflow = fs.readFileSync('.github/workflows/build-apk.yml', 'utf8');
  assert.match(tile, /extends TileService/);
  assert.match(workflow, /QS_TILE/);
  assert.match(workflow, /BIND_QUICK_SETTINGS_TILE/);
  assert.match(tile, /if \(isLocked\(\)\)\s*\{\s*startActivity\(intent\);\s*return;/);
  assert.match(tile, /startActivityAndCollapse\(pending\)/);
  assert.match(tile, /startActivityAndCollapse\(intent\)/);
  assert.match(tile, /PendingIntent\.FLAG_UPDATE_CURRENT \| PendingIntent\.FLAG_IMMUTABLE/);
  assert.match(workflow, /android:name="\.CalculatorQuickTileService"[\s\S]*?BIND_QUICK_SETTINGS_TILE[\s\S]*?QS_TILE/);
  assert.match(activity, /setShowWhenLocked\(true\)/);
  assert.match(activity, /setTurnScreenOn\(true\)/);
  assert.doesNotMatch(activity, /requestDismissKeyguard|KeyguardManager/);
});


test('Figma visual defaults follow the device theme and restore persisted appearance choices', () => {
  assert.match(app, /S\.theme=\['system','light','dark'\]\.indexOf\(ls\('calcTheme'\)\)>=0\?ls\('calcTheme'\):'system'/);
  assert.match(app, /S\.accent=PAL\[ls\('calcAccent'\)\]\?ls\('calcAccent'\):'default'/);
  for (const key of ['calcSkin', 'calcAccent', 'calcFont', 'calcShape', 'calcDensity', 'calcMotion', 'calcFontSize', 'calcLang', 'calcFinish', 'calcHaptics', 'calcVoiceControls']) {
    assert.ok(app.includes(key), key + ' must be loaded and persisted');
  }
  assert.match(app, /var mq=window\.matchMedia\('\(prefers-color-scheme: dark\)'\)/);
  assert.match(app, /if\(S\.theme==='system'\)applyTheme\(\)/);
});


test('voice-controls preference hides both voice actions and their status row', () => {
  assert.match(app, /document\.body\.dataset\.voiceControls=S\.voiceControls\?'on':'off'/);
  assert.match(css, /body\[data-voice-controls="off"\] \.mic,[\s\S]*?\.voice-status\{display:none!important\}/);
});

test('approved CALC dark visual system uses the Figma navy and teal palette, not legacy gold styling', () => {
  assert.match(css, /body\[data-skin="calc"\]\[data-t="dark"\]\{[\s\S]*?background:/);
  assert.match(css, /#09101C/);
  assert.match(css, /#8CE8D4/);
  assert.match(css, /linear-gradient\(155deg,#263A53/);
  assert.match(css, /0 5px 0 #0A1422/);
  assert.match(css, /\.bottom-nav button\.on\{[\s\S]*?rgba\(71,209,196/);
  assert.match(css, /\.panel \.seg button\.on\{[\s\S]*?background:var\(--ac\)/);
});


test('final responsive authority keeps tablet and desktop keypad controls compact after every theme override', () => {
  const responsive = css.slice(css.lastIndexOf('/* Final responsive authority'));
  assert.ok(responsive.length > 0, 'final responsive authority must be last in the cascade');
  assert.match(responsive, /font-size:clamp\(\.95rem,1\.25vmin,1\.25rem\)/);
  assert.match(responsive, /flex:0 0 clamp\(104px,15dvh,168px\)/);
  assert.match(responsive, /grid-template-columns:minmax\(190px,\.62fr\) minmax\(0,1\.38fr\)/);
  assert.match(responsive, /@media \(min-width:700px\) and \(orientation:portrait\)/);
  assert.match(responsive, /@media \(min-width:760px\) and \(min-height:500px\) and \(orientation:landscape\)/);
  assert.match(responsive, /@media \(max-height:620px\) and \(orientation:landscape\)/);
  assert.doesNotMatch(responsive, /font-size:clamp\(1\.2rem,5vmin,2rem\)/);
});


test('standard mode doubles the display share and compacts numeric keys while navigation moves beside history', () => {
  assert.ok(html.indexOf('id="historyShortcut"') < html.indexOf('class="mode-menu"'));
  assert.ok(html.indexOf('class="mode-menu"') < html.indexOf('id="modeMenuToggle"'));
  assert.ok(html.indexOf('id="modeMenuToggle"') < html.indexOf('id="modeMenuList"'));
  assert.match(html, /<nav class="bottom-nav"/);
  assert.ok(css.includes('body[data-skin="calc"][data-mode="std"]'));
  assert.ok(css.includes('30dvh'));
  assert.ok(css.includes('body[data-mode="std"] .std .k'));
  assert.ok(css.includes('width:84%;height:82%'));
  assert.ok(css.includes('.bottom-nav{display:none!important}'));
  assert.match(app, /\$\('toolsShortcut'\)\.setAttribute\('aria-label',t\('tools'\)\)/);
  assert.match(app, /modeMenuToggle/);
});


test('mode dropdown is wide and readable and omits the redundant History entry', () => {
  assert.doesNotMatch(html, /data-mode-choice="history"/);
  assert.match(css, /\.mode-menu-list\{[\s\S]*?min-width:220px/);
  assert.match(css, /\.mode-menu-list button\{[\s\S]*?font-size:1rem/);
  assert.match(app, /gear:'<svg[\s\S]*?M12 8\.2a3\.8 3\.8 0 1 0/);
  assert.ok(html.includes('id="historyShortcut"'));
});

test('Standard keys use clearer labels with tighter spacing', () => {
  assert.match(css, /body\[data-mode="std"\] \.std\{gap:3px\}/);
  assert.match(css, /body\[data-mode="std"\] \.std \.k\{[\s\S]*?font-size:clamp\(\.98rem,1\.35vmin,1\.2rem\)/);
});

test('Scientific portrait separates the function and primary key grids without overlap', () => {
  assert.match(css, /body\[data-mode="sci"\] \.sci\{[\s\S]*?grid-template-rows:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /body\[data-mode="sci"\] \.std\{[\s\S]*?grid-template-rows:repeat\(5,minmax\(0,1fr\)\)/);
});

test('Scientific landscape fills the available calculator height in a balanced split', () => {
  assert.match(css, /body\[data-mode="sci"\] #calc\{[\s\S]*?grid-template-rows:minmax\(0,1fr\)/);
  assert.match(css, /body\[data-mode="sci"\] \.screen\{[\s\S]*?height:auto;min-height:0/);
  assert.match(css, /body\[data-mode="sci"\] \.pads\{[\s\S]*?height:100%;min-height:0/);
});


test('mode selector width is increased in its closed header trigger, not only its open menu', () => {
  assert.match(css, /\.brand-row \.mode-trigger\{[\s\S]*?width:126px;min-width:126px/);
  assert.match(css, /\.brand-row \.mode-trigger #modeLabel\{flex:1;text-align:center\}/);
});
test('standard keypad keys fill their cells and use a larger readable label size', () => {
  assert.match(css, /body\[data-mode="std"\] \.std \.k\{[\s\S]*?width:100%;height:100%/);
  assert.match(css, /font-size:clamp\(1\.08rem,2\.2vmin,1\.5rem\)/);
});
test('pure white accent retains the active CALC visual system instead of falling back to legacy styling', () => {
  assert.match(css, /body\[data-skin="calc"\]\[data-t="white"\]\{[\s\S]*?--s-hi:#FFFFFF/);
  assert.match(css, /:is\(\[data-t="dark"\],\[data-t="light"\],\[data-t="white"\]\)/);
  assert.match(css, /body\[data-skin="calc"\]\[data-t="white"\] \.k\{/);
});
test('scientific portrait display fills its allocated row and scientific keys fill their cells', () => {
  assert.match(css, /body\[data-mode="sci"\] #calc\{[\s\S]*?grid-template-rows:minmax\(0,\.9fr\) minmax\(0,1\.1fr\)/);
  assert.match(css, /body\[data-mode="sci"\] \.screen\{[\s\S]*?height:100%;min-height:0;max-height:none/);
  assert.match(css, /body\[data-mode="sci"\] \.sci \.k,[\s\S]*?width:100%;height:100%/);
});
test('scientific landscape display stretches through the full calculator height', () => {
  assert.match(css, /@media\(min-width:700px\) and \(orientation:landscape\)\{[\s\S]*?body\[data-mode="sci"\] \.screen\{[\s\S]*?height:100%;min-height:0;max-height:none/);
});


test('header width rule targets the actual closed mode trigger and the trigger exists in the header', () => {
  assert.match(html, /<header class="app-header">[\s\S]*?class="ib mode-trigger" id="modeMenuToggle"/);
  assert.match(css, /\.brand-row \.top-actions \.mode-menu \.mode-trigger\{[\s\S]*?flex:0 0 126px;width:126px/);
});
test('standard keypad dimensions are enlarged in both portrait and landscape', () => {
  const rules = css.slice(css.lastIndexOf('/* Corrective pass v2'));
  assert.match(rules, /body\[data-mode="std"\] \.std \.k\{[\s\S]*?width:100%;height:100%/);
  assert.match(rules, /font-size:clamp\(1\.08rem,2\.2vmin,1\.5rem\)/);
});
test('white accent fully recolors the active CALC skin controls and keypad', () => {
  const rules = css.slice(css.lastIndexOf('/* Corrective pass v2'));
  assert.match(rules, /body\[data-skin="calc"\]\[data-t="white"\]\{[\s\S]*?--bg:#FFFFFF/);
  assert.match(rules, /body\[data-skin="calc"\]\[data-t="white"\] \.mode-menu-list/);
  assert.match(rules, /body\[data-skin="calc"\]\[data-t="white"\] \.panel/);
  assert.match(rules, /body\[data-skin="calc"\]\[data-t="white"\] \.k\.eq/);
});


test('scientific portrait uses a content-sized display row and gives all remaining height to both key grids', () => {
  const finalRules = css.slice(css.lastIndexOf('/* Portrait scientific spacing correction'));
  assert.match(finalRules, /grid-template-rows:\s*minmax\(0,\s*clamp\(160px,\s*22dvh,\s*260px\)\)\s*minmax\(0,\s*1fr\)/);
  assert.match(finalRules, /#calc > \.screen[\s\S]*?height:\s*100%;[\s\S]*?flex:\s*none/);
  assert.match(finalRules, /#calc > \.pads[\s\S]*?grid-row:\s*2;[\s\S]*?height:\s*100%;[\s\S]*?flex:\s*none/);
  assert.match(finalRules, /\.pads > \.sci[\s\S]*?flex:\s*0 1 36%/);
  assert.match(finalRules, /\.pads > \.std[\s\S]*?flex:\s*1 1 0/);
});

test('approved calculator prism icon remains identical and unfiltered in light and white themes', () => {
  assert.match(html, /<img class="brand-icon" src="icon\.svg"/);
  const finalRules = css.slice(css.lastIndexOf('/* The approved prism mark is theme-invariant'));
  assert.match(finalRules, /data-t="light".*data-t="white"/);
  assert.match(finalRules, /filter:\s*none/);
  assert.match(finalRules, /mix-blend-mode:\s*normal/);
  assert.match(icon, /#191A23/);
  assert.match(icon, /#8C69DD/);
  assert.match(icon, /#C4FF38/);
});


test('scientific landscape uses a full-height display and explicit four/five-row keypad grids', () => {
  const rules = css.slice(css.lastIndexOf('/* Landscape scientific layout'));
  assert.match(rules, /orientation:\s*landscape/);
  assert.match(rules, /#calc[\s\S]*?grid-template-columns:\s*minmax\(150px,\s*\.62fr\)\s*minmax\(0,\s*1\.38fr\)/);
  assert.match(rules, /#calc > \.screen[\s\S]*?height:\s*100%;[\s\S]*?flex:\s*none/);
  assert.match(rules, /#calc > \.pads[\s\S]*?display:\s*grid[\s\S]*?height:\s*100%/);
  assert.match(rules, /\.pads > \.sci[\s\S]*?grid-template-rows:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(rules, /\.pads > \.std[\s\S]*?grid-template-rows:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(rules, /\.pads > \.sci \.k,[\s\S]*?height:\s*100%;[\s\S]*?min-height:\s*0/);
});
