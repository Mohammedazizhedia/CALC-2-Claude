const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const workflow=fs.readFileSync('.github/workflows/build-apk.yml','utf8');

test('product identity is CALC only and BFB.Ai remains the in-app signature',()=>{
  assert.match(html,/<title>CALC<\/title>/);
  assert.match(html,/data-brand','CALC'/);
  assert.match(html,/<strong class="bfb-signature">BFB\.Ai<\/strong>/);
  assert.match(html,/<span class="bfb-tagline">Built For Benefits<\/span>/);
  assert.match(workflow,/npx cap init CALC com\.mohammed\.calculator/);
  assert.doesNotMatch(workflow,/npx cap init (?:الحاسبة|Calculator|Calculator Plus)/);
});

test('black and white are accent palettes, not appearance modes',()=>{
  assert.match(html,/black:\{l:\['#000000','#FFFFFF'/);
  assert.match(html,/white:\{l:\['#FFFFFF','#080808'/);
  assert.match(html,/black:'أسود\|Black',white:'أبيض\|White'/);
  assert.match(html,/seg\('sMode',\[\['system',t\('system'\)\],\['light',t\('light'\)\],\['dark',t\('dark'\)\]\]/);
  assert.match(html,/black=S\.accent==='black',white=S\.accent==='white'/);
  assert.match(html,/body\[data-t="black"\],body\[data-t="white"\]\{background:var\(--bg\)!important;color:var\(--tx\)!important\}/);
  assert.match(html,/body\[data-t="black"\] \.k,body\[data-t="white"\] \.k\{background:var\(--key\)!important\}/);
});

test('normal, matte and glossy are an independent finish setting',()=>{
  assert.match(html,/id="sFinish"/);
  assert.match(html,/\['normal',t\('finishNormal'\)\],\['matte',t\('finishMatte'\)\],\['gloss',t\('finishGloss'\)\]/);
  assert.match(html,/body\[data-finish="matte"\]/);
  assert.match(html,/body\[data-finish="gloss"\]/);
});
