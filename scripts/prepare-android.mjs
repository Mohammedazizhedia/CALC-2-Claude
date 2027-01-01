import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const androidDir = path.join(ROOT, 'android');
const gradlePath = path.join(androidDir, 'app', 'build.gradle');
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(gradlePath) || !fs.existsSync(manifestPath)) {
  console.error('Android project missing. Run `npx cap add android` first.');
  process.exit(1);
}

// 1. Configure protected debug signing if env vars are provided
if (process.env.ANDROID_KEYSTORE_PATH) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  const signingBlock = `    signingConfigs {
        debug {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }`;

  if (!gradle.includes('signingConfigs {')) {
    gradle = gradle.replace(/^(\s*android\s*\{)/m, `$1\n${signingBlock}`);
  } else if (!/signingConfigs\s*\{[^}]*debug\s*\{/s.test(gradle)) {
    gradle = gradle.replace(/^(\s*signingConfigs\s*\{)/m, `$1\n        debug {\n            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))\n            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")\n            keyAlias System.getenv("ANDROID_KEY_ALIAS")\n            keyPassword System.getenv("ANDROID_KEY_PASSWORD")\n        }`);
  }

  if (!/^\s*buildTypes\s*\{/m.test(gradle)) {
    const match = gradle.match(/^\s*android\s*\{/m);
    if (!match) throw new Error('Could not locate android {} block');
    let depth = 0;
    let insertAt = -1;
    for (let i = match.index + match[0].length - 1; i < gradle.length; i++) {
      if (gradle[i] === '{') depth++;
      else if (gradle[i] === '}') {
        depth--;
        if (depth === 0) { insertAt = i; break; }
      }
    }
    if (insertAt < 0) throw new Error('Could not locate end of android {} block');
    gradle = `${gradle.slice(0, insertAt)}\n    buildTypes { debug { signingConfig signingConfigs.debug } }\n${gradle.slice(insertAt)}`;
  } else if (!/buildTypes\s*\{[\s\S]*?debug\s*\{/.test(gradle)) {
    gradle = gradle.replace(/^(\s*buildTypes\s*\{)/m, '$1\n        debug { signingConfig signingConfigs.debug }');
  }

  fs.writeFileSync(gradlePath, gradle);
  console.log('Configured protected debug signing in build.gradle');
}

// 2. Apply CI version metadata
const run = process.env.GITHUB_RUN_NUMBER;
if (run) {
  const pkgVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
  const [major, minor] = pkgVersion.split('.');
  const versionName = `${major}.${minor}.${run}`;
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  gradle = gradle.replace(/^(\s*versionCode\s+)\d+/m, `$1${run}`);
  gradle = gradle.replace(/^(\s*versionName\s+)['"][^'"]+['"]/m, `$1"${versionName}"`);
  fs.writeFileSync(gradlePath, gradle);
  console.log(`Set Android versionCode=${run}, versionName=${versionName}`);
}

// 3. Copy native Java plugins, Quick Settings icon & launcher shortcuts
const javaDst = path.join(androidDir, 'app', 'src', 'main', 'java', 'com', 'mohammed', 'calculator');
const drawableDst = path.join(androidDir, 'app', 'src', 'main', 'res', 'drawable');
const xmlDst = path.join(androidDir, 'app', 'src', 'main', 'res', 'xml');
const layoutDst = path.join(androidDir, 'app', 'src', 'main', 'res', 'layout');
const valuesDst = path.join(androidDir, 'app', 'src', 'main', 'res', 'values');
fs.mkdirSync(javaDst, { recursive: true });
fs.mkdirSync(drawableDst, { recursive: true });
fs.mkdirSync(xmlDst, { recursive: true });
fs.mkdirSync(layoutDst, { recursive: true });
fs.mkdirSync(valuesDst, { recursive: true });

const nativeDir = path.join(ROOT, 'native', 'android');
for (const name of fs.readdirSync(nativeDir)) {
  if (name.endsWith('.java')) fs.copyFileSync(path.join(nativeDir, name), path.join(javaDst, name));
}
fs.copyFileSync(path.join(nativeDir, 'ic_qs_calc.xml'), path.join(drawableDst, 'ic_qs_calc.xml'));
if (fs.existsSync(path.join(nativeDir, 'shortcuts.xml'))) {
  fs.copyFileSync(path.join(nativeDir, 'shortcuts.xml'), path.join(xmlDst, 'shortcuts.xml'));
}
if (fs.existsSync(path.join(nativeDir, 'calc_widget.xml'))) {
  fs.copyFileSync(path.join(nativeDir, 'calc_widget.xml'), path.join(layoutDst, 'calc_widget.xml'));
}
if (fs.existsSync(path.join(nativeDir, 'calc_widget_info.xml'))) {
  fs.copyFileSync(path.join(nativeDir, 'calc_widget_info.xml'), path.join(xmlDst, 'calc_widget_info.xml'));
}

// Widget drawables matching Precision Instrument theme
fs.writeFileSync(
  path.join(drawableDst, 'calc_widget_bg.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#0D1117" />
    <corners android:radius="18dp" />
    <stroke android:width="1dp" android:color="#283241" />
</shape>
`
);
fs.writeFileSync(
  path.join(drawableDst, 'calc_widget_btn.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#1B232E" />
    <corners android:radius="12dp" />
    <stroke android:width="1dp" android:color="#283241" />
</shape>
`
);
fs.writeFileSync(
  path.join(drawableDst, 'calc_widget_btn_accent.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#2DD4BF" />
    <corners android:radius="12dp" />
</shape>
`
);

// Ensure shortcut labels exist in res/values/calc_shortcuts.xml
fs.writeFileSync(
  path.join(valuesDst, 'calc_shortcuts.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="shortcut_sci">Scientific</string>
    <string name="shortcut_graph">Graph Studio</string>
    <string name="shortcut_conv">Converter</string>
    <string name="shortcut_tools">Smart Tools</string>
</resources>
`
);

// 4. Patch AndroidManifest.xml cleanly & idempotently
let manifest = fs.readFileSync(manifestPath, 'utf8');
if (!manifest.includes('android:showWhenLocked="true"')) {
  manifest = manifest.replace(
    'android:name=".MainActivity"',
    'android:name=".MainActivity" android:showWhenLocked="true" android:turnScreenOn="true"'
  );
}
if (!manifest.includes('android.intent.category.APP_CALCULATOR')) {
  manifest = manifest.replace(
    '<category android:name="android.intent.category.LAUNCHER" />',
    '<category android:name="android.intent.category.LAUNCHER" />\n                <category android:name="android.intent.category.APP_CALCULATOR" />'
  );
}
if (!manifest.includes('android.app.shortcuts')) {
  manifest = manifest.replace(
    '</activity>',
    '    <meta-data android:name="android.app.shortcuts" android:resource="@xml/shortcuts" />\n        </activity>'
  );
}
if (!manifest.includes('CalculatorQuickTileService')) {
  manifest = manifest.replace(
    '</application>',
    '    <service android:name=".CalculatorQuickTileService" android:label="CALC" android:icon="@drawable/ic_qs_calc" android:permission="android.permission.BIND_QUICK_SETTINGS_TILE" android:exported="true"><intent-filter><action android:name="android.service.quicksettings.action.QS_TILE" /></intent-filter></service>\n    </application>'
  );
}
if (!manifest.includes('CalcWidgetProvider')) {
  manifest = manifest.replace(
    '</application>',
    '    <receiver android:name=".CalcWidgetProvider" android:exported="true"><intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE" /></intent-filter><meta-data android:name="android.appwidget.provider" android:resource="@xml/calc_widget_info" /></receiver>\n    </application>'
  );
}
if (!manifest.includes('android.permission.RECORD_AUDIO')) {
  manifest = manifest.replace(
    '<application',
    '<uses-permission android:name="android.permission.RECORD_AUDIO" />\n    <queries><intent><action android:name="android.speech.RecognitionService" /></intent></queries>\n    <application'
  );
}
fs.writeFileSync(manifestPath, manifest);
console.log('Native Android plugins, lock-screen calculator intent, shortcuts, widget, and manifest prepared successfully');
