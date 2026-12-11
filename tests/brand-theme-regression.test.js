const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('app.js','utf8');
const source=html+'\n'+app;
const app=fs.readFileSync('app.js','utf8');
const source=source+'\\n'+app;
const workflow=fs.readFileSync('.github/workflows/build-apk.yml','utf8');

test('product identity is CALC only and BFB.Ai remains the in-app signature',()=>{
  assert.match(source,/<title>CALC<\/title>/);
  assert.match(source,/data-brand','CALC'/);
  assert.match(source,/<strong class="bfb-signature">BFB\.Ai<\/strong>/);
  assert.match(source,/<span class="bfb-tagline">Built For Benefits<\/span>/);
  assert.match(workflow,/npx cap init CALC com\.mohammed\.calculator/);
  assert.doesNotMatch(workflow,/npx cap init (?:الحاسبة|Calculator|Calculator Plus)/);
});

test('black and white are accent palettes, not appearance modes',()=>{
  assert.match(source,/black:\{l:\['#000000','#FFFFFF'/);
  assert.match(source,/white:\{l:\['#FFFFFF','#080808'/);
  assert.match(source,/black:'أسود\|Black',white:'أبيض\|White'/);
  assert.match(source,/seg\('sMode',\[\['system',t\('system'\)\],\['light',t\('light'\)\],\['dark',t\('dark'\)\]\]/);
  assert.match(source,/black=S\.accent==='black',white=S\.accent==='white'/);
  assert.match(source,/body\[data-t="black"\],body\[data-t="white"\]\{background:var\(--bg\)!important;color:var\(--tx\)!important\}/);
  assert.match(source,/body\[data-t="black"\] \.k,body\[data-t="white"\] \.k\{background:var\(--key\)!important\}/);
});

test('normal, matte and glossy are an independent finish setting',()=>{
  assert.match(source,/id="sFinish"/);
  assert.match(source,/\['normal',t\('finishNormal'\)\],\['matte',t\('finishMatte'\)\],\['gloss',t\('finishGloss'\)\]/);
  assert.match(source,/body\[data-finish="matte"\]/);
  assert.match(source,/body\[data-finish="gloss"\]/);
});
