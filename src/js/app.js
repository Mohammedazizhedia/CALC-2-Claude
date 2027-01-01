(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var IC = {
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11v14H9L3 12z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/></svg>',
    swap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M7 4L3 8M7 4l4 4M17 20V4M17 20l-4-4M17 20l4-4"/></svg>'
  };

  var I = {
    ar: {
      title: 'CALC', std: 'عادية', sci: 'علمية', conv: 'محوّل', tools: 'أدوات', history: 'السجل', graph: 'الرسم البياني',
      modesLabel: 'أوضاع الحاسبة', close: 'إغلاق',
      graphCanvasLabel: 'الرسم البياني للدوال', graphTitle: 'استوديو الرسم البياني',
      graphExpression: 'الدوال بدلالة x (كل دالة في سطر، يدعم y= و f(x)= و |x|)',
      graphXMin: 'أقل X', graphXMax: 'أكبر X', graphYMin: 'أقل Y (اختياري)', graphYMax: 'أكبر Y (اختياري)',
      graphDraw: 'ارسم الدالة', graphRootsToggle: 'الجذور', graphTraceToggle: 'تتبع', graphReset: 'إعادة ضبط',
      graphHelp: 'اكتب حتى 5 دوال (مثل x*x أو sin(x) أو 1/x أو |x| أو √x). اسحب للتحريك، واستخدم عجلة الماوس أو الإصبعين للتكبير والتصغير. اضغط على أي دالة في وسيلة الإيضاح لإخفائها أو إظهارها.',
      skin: 'نمط الواجهة', skinCalc: 'CALC', skinIphone: 'iPhone', skinSamsung: 'Samsung',
      historyTitle: 'سجل العمليات', clearHistory: 'مسح السجل', historyEmpty: 'لا توجد عمليات محفوظة بعد',
      historyNoMatch: 'لا توجد نتائج مطابقة للبحث', historySearchPlaceholder: 'ابحث في السجل أو الملاحظات…',
      editExpr: 'تعديل', useResult: 'النتيجة', copyResult: 'نسخ', copied: 'تم النسخ',
      addNote: 'ملاحظة', notePrompt: 'اكتب عنواناً أو ملاحظة للعملية:', exportCsv: 'تصدير CSV',
      clearedUnpinned: 'تم مسح غير المثبتة فقط', memCleared: 'تم مسح الذاكرة', memSaved: 'تم التحديث في الذاكرة',
      lockScreenGroup: 'الفتح السريع من شاشة القفل',
      lockScreenGuide: 'لوضع CALC على شاشة القفل: اسحب شريط الإعدادات السريعة واختر "تعديل" ثم أضف مربع CALC. كما يظهر CALC الآن كتطبيق حاسبة رسمي في اختصارات شاشة القفل (Samsung / Huawei / Android 14+). يعمل فوق القفل بأمان بدون فتح قفل الجهاز.',
      backupGroup: 'النسخ الاحتياطي المحلي (بدون سيرفر)', backupExport: 'تصدير نسخة JSON', backupImport: 'استرجاع نسخة',
      backupSaved: 'تم حفظ النسخة الاحتياطية', backupRestored: 'تم استرجاع النسخة الاحتياطية بنجاح', backupInvalid: 'ملف النسخة الاحتياطية غير صالح',
      ttsUnavailable: 'ميزة القراءة الصوتية غير متاحة على هذا الجهاز', noResult: 'احسب نتيجة أولاً لقراءتها',
      err: 'خطأ', listen: 'تحدث الآن…', nov: 'الأوامر الصوتية غير متاحة على هذا الجهاز',
      verr: 'لم أفهم الأمر. أعد المحاولة ببطء ووضوح.', voiceAmbiguous: 'لم أتأكد من الرقم أو الأمر. أعد نطقه بوضوح.',
      heard: 'سمعت', perm: 'اسمح للتطبيق باستخدام الميكروفون', mic: 'أمر صوتي',
      system: 'تلقائي', light: 'فاتح', dark: 'داكن',
      finish: 'تشطيب الألوان', finishNormal: 'عادي', finishMatte: 'مطفي', finishGloss: 'لامع',
      swap: 'تبديل', sourceValue: 'القيمة المراد تحويلها', sourceUnit: 'وحدة القيمة الأصلية',
      convertedValue: 'القيمة بعد التحويل', targetUnit: 'الوحدة المستهدفة',
      settings: 'مركز الإعدادات', settingsIntro: 'خصص مظهر الحاسبة وطريقة تفاعلك معها.',
      appearanceGroup: 'المظهر والألوان', layoutGroup: 'تجربة الاستخدام والتفاصيل', personalGroup: 'الخط واللغة',
      shape: 'استدارة الأزرار والبطاقات', density: 'كثافة الواجهة', motion: 'الحركة والمؤثرات',
      shapeSoft: 'ناعمة', shapeBalanced: 'متوازنة', shapeRound: 'دائرية',
      densityComfort: 'مريحة', densityCompact: 'مضغوطة',
      motionOn: 'حركة ناعمة', motionOff: 'تقليل الحركة',
      haptics: 'الاهتزاز اللمسي', hapticsOn: 'مفعل', hapticsOff: 'متوقف',
      sound: 'أصوات التفاعل', soundOn: 'مفعلة', soundOff: 'متوقفة',
      voiceControls: 'إظهار أزرار الصوت والميكروفون', voiceOn: 'إظهار', voiceOff: 'إخفاء',
      fontSize: 'حجم الخط', fontSmall: 'صغير', fontNormal: 'متوسط', fontLarge: 'كبير',
      themeMode: 'المظهر', accent: 'اللون الرئيسي', font: 'نوع الخط', language: 'اللغة'
    },
    en: {
      title: 'CALC', std: 'Standard', sci: 'Scientific', conv: 'Converter', tools: 'Tools', history: 'History', graph: 'Graphing',
      modesLabel: 'Calculator modes', close: 'Close',
      graphCanvasLabel: 'Function graph', graphTitle: 'Graph Studio',
      graphExpression: 'Functions of x (one per line, supports y=, f(x)=, |x|)',
      graphXMin: 'X min', graphXMax: 'X max', graphYMin: 'Y min (optional)', graphYMax: 'Y max (optional)',
      graphDraw: 'Plot functions', graphRootsToggle: 'Roots', graphTraceToggle: 'Trace', graphReset: 'Reset',
      graphHelp: 'Enter up to 5 functions (e.g. x*x, sin(x), 1/x, |x|, √x). Drag to pan, scroll or pinch to zoom, and tap any legend pill to toggle visibility.',
      skin: 'Interface style', skinCalc: 'CALC', skinIphone: 'iPhone', skinSamsung: 'Samsung',
      historyTitle: 'Calculation History', clearHistory: 'Clear history', historyEmpty: 'No calculations saved yet',
      historyNoMatch: 'No matching calculations found', historySearchPlaceholder: 'Search expressions or notes…',
      editExpr: 'Edit', useResult: 'Result', copyResult: 'Copy', copied: 'Copied',
      addNote: 'Note', notePrompt: 'Add a label or note for this calculation:', exportCsv: 'Export CSV',
      clearedUnpinned: 'Cleared unpinned items only', memCleared: 'Memory cleared', memSaved: 'Memory updated',
      lockScreenGroup: 'Lock-screen quick access',
      lockScreenGuide: 'To open CALC while locked: pull down Quick Settings, tap Edit, and add the CALC tile. CALC is also declared as a system Calculator app for lock-screen shortcuts (Samsung / Huawei / Android 14+). It runs safely over the lock screen without unlocking your device.',
      backupGroup: 'Local backup (offline)', backupExport: 'Export JSON backup', backupImport: 'Restore backup',
      backupSaved: 'Backup exported', backupRestored: 'Backup restored successfully', backupInvalid: 'Invalid backup file',
      ttsUnavailable: 'Text-to-speech is unavailable on this device', noResult: 'Calculate a result before speaking it',
      err: 'Error', listen: 'Listening…', nov: 'Voice commands are not available on this device',
      verr: "I couldn't understand that command. Try speaking slowly and clearly.",
      voiceAmbiguous: 'I heard more than one possible number or command. Please repeat it clearly.',
      heard: 'Heard', perm: 'Allow microphone access', mic: 'Voice command',
      system: 'Auto', light: 'Light', dark: 'Dark',
      finish: 'Color finish', finishNormal: 'Standard', finishMatte: 'Matte', finishGloss: 'Glossy',
      swap: 'Swap', sourceValue: 'Value to convert', sourceUnit: 'Source unit',
      convertedValue: 'Converted value', targetUnit: 'Target unit',
      settings: 'Settings Studio', settingsIntro: 'Personalize the calculator appearance and interaction.',
      appearanceGroup: 'Appearance & color', layoutGroup: 'Layout & interaction', personalGroup: 'Typography & language',
      shape: 'Button and card shape', density: 'Layout density', motion: 'Motion effects',
      shapeSoft: 'Soft', shapeBalanced: 'Balanced', shapeRound: 'Rounded',
      densityComfort: 'Comfortable', densityCompact: 'Compact',
      motionOn: 'Smooth motion', motionOff: 'Reduce motion',
      haptics: 'Haptic feedback', hapticsOn: 'On', hapticsOff: 'Off',
      sound: 'Key sounds', soundOn: 'On', soundOff: 'Off',
      voiceControls: 'Show microphone and speaker controls', voiceOn: 'Show', voiceOff: 'Hide',
      fontSize: 'Font size', fontSmall: 'Small', fontNormal: 'Normal', fontLarge: 'Large',
      themeMode: 'Appearance', accent: 'Accent color', font: 'Font family', language: 'Language'
    }
  };

  function ls(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { /* Ignore storage errors in restricted contexts */ }
  }

  var S = {
    expr: '',
    prev: '',
    raw: '',
    done: false,
    deg: true,
    lang: 'ar',
    theme: 'system',
    skin: 'calc',
    accent: 'default',
    font: 0,
    shape: 'balanced',
    density: 'comfortable',
    motion: true,
    fontSize: 'normal',
    finish: ls('calcFinish') || 'normal',
    haptics: ls('calcHaptics') !== 'off',
    sound: ls('calcSound') === 'on',
    voiceControls: ls('calcVoiceControls') !== 'off'
  };

  var graphStudio = null;

  function t(k) { return (I[S.lang] && I[S.lang][k]) || I.en[k] || k; }
  function nm(s) { var q = String(s).split('|'); return q.length < 2 ? s : q[S.lang === 'ar' ? 0 : 1]; }

  var toastTimer = null;
  function toast(msg, ms) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('on'); }, ms || 2200);
  }

  /* ---------- Sound & Haptics ---------- */
  var soundContext = null;
  function playSound(kind) {
    if (!S.sound) return;
    try {
      var Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!soundContext) soundContext = new Audio();
      var ctx = soundContext;
      function tone() {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        var now = ctx.currentTime;
        var freq = kind === 'success' ? 740 : kind === 'error' ? 220 : kind === 'clear' ? 360 : 520;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.032, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);
      }
      if (ctx.state === 'suspended') ctx.resume().then(tone).catch(function () {});
      else tone();
    } catch (e) { /* Audio optional */ }
  }

  function haptic(kind) {
    if (!S.haptics) return;
    var cap = (window.Capacitor && Capacitor.Plugins) || {};
    var plugin = cap.CalcHaptics;
    if (plugin && plugin.impact) {
      plugin.impact({ style: kind || 'tap' }).catch(function () {});
      return;
    }
    try {
      if (navigator.vibrate) navigator.vibrate(kind === 'error' ? [18, 35, 18] : kind === 'success' ? 14 : 8);
    } catch (e) { /* Vibration optional */ }
  }

  /* ---------- History ---------- */
  var historyItems = [];
  try {
    historyItems = JSON.parse(ls('calcHistoryV1') || '[]');
    if (!Array.isArray(historyItems)) historyItems = [];
  } catch (e) { historyItems = []; }

  function saveHistory() { ls('calcHistoryV1', JSON.stringify(historyItems)); }

  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(t('copied')); }).catch(function () { toast(text); });
      return;
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast(t('copied'));
    } catch (e) { toast(text); }
  }

  function syncWidgetResult(expression, result) {
    var cap = (window.Capacitor && Capacitor.Plugins) || {};
    if (cap.CalcWidget && typeof cap.CalcWidget.updateLastResult === 'function') {
      cap.CalcWidget.updateLastResult({ expression: String(expression), result: String(result) }).catch(function () {});
    }
  }

  function addHistory(expression, result) {
    if (!expression || !result) return;
    historyItems.unshift({ expression: expression, result: result, at: Date.now(), pinned: false, note: '' });
    if (historyItems.length > 150) historyItems.length = 150;
    saveHistory();
    syncWidgetResult(expression, result);
    if (document.body.dataset.mode === 'history') renderHistory();
  }

  function exportHistoryCsv() {
    if (!historyItems.length) { toast(t('historyEmpty')); return; }
    function esc(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }
    var rows = [['Date', 'Note', 'Expression', 'Result', 'Pinned'].map(esc).join(',')];
    historyItems.forEach(function (item) {
      rows.push([
        new Date(item.at || Date.now()).toISOString(),
        item.note || '',
        item.expression || '',
        item.result || '',
        item.pinned ? 'yes' : 'no'
      ].map(esc).join(','));
    });
    try {
      var blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'calc-history.csv';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    } catch (e) {
      copyText(rows.join('\n'));
    }
  }

  function renderHistory() {
    var host = $('histList');
    if (!host) return;
    host.innerHTML = '';
    var searchEl = $('histSearch');
    var query = searchEl ? searchEl.value.trim().toLowerCase() : '';

    var entries = historyItems.map(function (item, idx) { return { item: item, index: idx }; });
    entries.sort(function (a, b) {
      var pa = a.item.pinned ? 1 : 0;
      var pb = b.item.pinned ? 1 : 0;
      if (pa !== pb) return pb - pa;
      return (b.item.at || 0) - (a.item.at || 0);
    });

    if (query) {
      entries = entries.filter(function (entry) {
        var it = entry.item;
        var hay = (it.expression + ' ' + it.result + ' ' + (it.note || '')).toLowerCase();
        return hay.indexOf(query) !== -1;
      });
    }

    if (!entries.length) {
      var empty = document.createElement('div');
      empty.className = 'hist-empty';
      empty.textContent = historyItems.length ? t('historyNoMatch') : t('historyEmpty');
      host.appendChild(empty);
      return;
    }

    entries.forEach(function (entry) {
      var item = entry.item;
      var index = entry.index;

      var row = document.createElement('div');
      row.className = 'hist-item' + (item.pinned ? ' is-pinned' : '');

      var body = document.createElement('div');
      body.className = 'hist-body';
      body.tabIndex = 0;
      body.setAttribute('role', 'button');

      if (item.note) {
        var noteEl = document.createElement('div');
        noteEl.className = 'hist-note';
        noteEl.textContent = item.note;
        body.appendChild(noteEl);
      }

      var expression = document.createElement('div');
      expression.className = 'hist-expression';
      expression.textContent = item.expression;
      var result = document.createElement('div');
      result.className = 'hist-result';
      result.textContent = '= ' + item.result;
      var date = document.createElement('div');
      date.className = 'hist-date';
      date.textContent = new Date(item.at || Date.now()).toLocaleString(S.lang === 'ar' ? 'ar-EG' : 'en-US');
      body.appendChild(expression);
      body.appendChild(result);
      body.appendChild(date);

      function restore() {
        S.expr = item.expression;
        S.done = false;
        preview();
        render();
        selectMode('std');
        setTimeout(function () {
          var exprEl = $('expr');
          if (exprEl && exprEl.focus) {
            exprEl.focus({ preventScroll: true });
            setCaret(S.expr.length);
          }
        }, 40);
      }

      body.onclick = restore;
      body.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); restore(); }
      };

      var actions = document.createElement('div');
      actions.className = 'hist-actions';

      var editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'hist-chip';
      editBtn.textContent = t('editExpr');
      editBtn.onclick = function (e) { e.stopPropagation(); restore(); };

      var resBtn = document.createElement('button');
      resBtn.type = 'button';
      resBtn.className = 'hist-chip';
      resBtn.textContent = t('useResult');
      resBtn.onclick = function (e) {
        e.stopPropagation();
        var clean = String(item.result || '').replace(/,/g, '');
        S.expr = clean.replace(/-/g, '−');
        S.done = false;
        preview();
        render();
        selectMode('std');
      };

      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'hist-chip';
      copyBtn.textContent = t('copyResult');
      copyBtn.onclick = function (e) {
        e.stopPropagation();
        copyText(String(item.result || '').replace(/,/g, ''));
      };

      var noteBtn = document.createElement('button');
      noteBtn.type = 'button';
      noteBtn.className = 'hist-chip';
      noteBtn.textContent = t('addNote');
      noteBtn.onclick = function (e) {
        e.stopPropagation();
        var nextNote = window.prompt(t('notePrompt'), item.note || '');
        if (nextNote === null) return;
        historyItems[index].note = nextNote.trim().slice(0, 60);
        saveHistory();
        renderHistory();
      };

      var pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = 'hist-icon-btn' + (item.pinned ? ' is-active' : '');
      pinBtn.textContent = item.pinned ? '★' : '☆';
      pinBtn.setAttribute('aria-label', S.lang === 'ar' ? 'تثبيت العملية' : 'Pin calculation');
      pinBtn.setAttribute('aria-pressed', item.pinned ? 'true' : 'false');
      pinBtn.onclick = function (e) {
        e.stopPropagation();
        historyItems[index].pinned = !historyItems[index].pinned;
        saveHistory();
        renderHistory();
      };

      var del = document.createElement('button');
      del.className = 'hist-delete';
      del.type = 'button';
      del.textContent = '×';
      del.setAttribute('aria-label', S.lang === 'ar' ? 'حذف العملية' : 'Delete calculation');
      del.onclick = function (e) {
        e.stopPropagation();
        historyItems.splice(index, 1);
        saveHistory();
        renderHistory();
      };

      actions.appendChild(editBtn);
      actions.appendChild(resBtn);
      actions.appendChild(copyBtn);
      actions.appendChild(noteBtn);
      actions.appendChild(pinBtn);
      actions.appendChild(del);

      row.appendChild(body);
      row.appendChild(actions);
      host.appendChild(row);
    });
  }

  $('histClear').addEventListener('click', function () {
    if (!historyItems.length) return;
    var pinned = historyItems.filter(function (it) { return !!it.pinned; });
    if (pinned.length && pinned.length < historyItems.length) {
      historyItems = pinned;
      toast(t('clearedUnpinned'));
    } else {
      historyItems = [];
    }
    saveHistory();
    renderHistory();
  });
  if ($('histSearch')) $('histSearch').addEventListener('input', renderHistory);
  if ($('histExport')) $('histExport').addEventListener('click', exportHistoryCsv);

  /* ---------- Memory & Ans ---------- */
  var memoryValue = 0;
  try {
    var storedMem = Number(ls('calcMemoryV1'));
    if (Number.isFinite(storedMem)) memoryValue = storedMem;
  } catch (e) { memoryValue = 0; }

  function updateMemoryUI() {
    var hasMem = Math.abs(memoryValue) > 1e-12;
    if ($('memMR')) $('memMR').classList.toggle('is-active', hasMem);
    if ($('memMC')) $('memMC').classList.toggle('is-active', hasMem);
    if ($('memMR')) $('memMR').title = hasMem ? String(memoryValue) : '';
  }

  function currentNumericValue() {
    if (S.done && S.raw !== '') {
      var n = Number(S.raw);
      if (Number.isFinite(n)) return n;
    }
    if (!S.expr) return null;
    try {
      var r = calc(S.expr);
      return Number.isFinite(r) ? r : null;
    } catch (e) { return null; }
  }

  if ($('memBar')) {
    $('memBar').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-mem]');
      if (!btn) return;
      var action = btn.dataset.mem;
      if (action === 'ans') {
        if (S.raw === '') { toast(t('noResult')); return; }
        insert(toExpr(S.raw));
      } else if (action === 'mc') {
        memoryValue = 0;
        ls('calcMemoryV1', '0');
        updateMemoryUI();
        toast(t('memCleared'));
      } else if (action === 'mr') {
        if (Math.abs(memoryValue) <= 1e-12) return;
        insert(toExpr(raw(memoryValue)));
      } else if (action === 'm+' || action === 'm-') {
        var val = currentNumericValue();
        if (val === null) { toast(t('err')); return; }
        memoryValue += action === 'm+' ? val : -val;
        ls('calcMemoryV1', String(memoryValue));
        updateMemoryUI();
        toast(t('memSaved') + ' (' + show(memoryValue) + ')');
      } else if (action === 'copy') {
        var text = S.prev && S.prev !== t('err') ? S.prev.replace(/,/g, '') : S.expr;
        if (text) copyText(text);
      }
      haptic('tap');
    });
  }

  /* ---------- Expression Engine & Cursor-Aware Display ---------- */
  function calc(str) { return window.CalcExpressionEngine.evaluate(str, { degrees: S.deg }); }
  function raw(n) { return String(parseFloat(n.toPrecision(12))); }
  function show(n) {
    var s = raw(n);
    if (/e/i.test(s)) return s;
    var q = s.split('.');
    var neg = q[0][0] === '-';
    if (neg) q[0] = q[0].slice(1);
    q[0] = q[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + q.join('.');
  }
  function toExpr(s) {
    return String(s)
      .replace(/e\+?(-?\d+)/i, function (_, x) { return '×10^(' + x.replace(/-/g, '−') + ')'; })
      .replace(/-/g, '−');
  }
  function preview() {
    S.prev = '';
    if (!S.expr || !/[+−×÷^!%(]|sin|cos|tan|ln|log|√|abs|exp/.test(S.expr.replace(/^−/, ''))) return;
    try { S.prev = show(calc(S.expr)); } catch (e) { /* Wait for complete expression */ }
  }
  function getCaretRange() {
    var el = $('expr');
    if (!el || !S.expr) return { start: S.expr.length, end: S.expr.length };
    if (document.activeElement !== el || typeof el.selectionStart !== 'number') {
      return { start: S.expr.length, end: S.expr.length };
    }
    return { start: Math.min(S.expr.length, el.selectionStart), end: Math.min(S.expr.length, el.selectionEnd) };
  }
  function setCaret(pos) {
    var el = $('expr');
    if (!el || typeof el.setSelectionRange !== 'function') return;
    var clamped = Math.max(0, Math.min((el.value || '').length, pos));
    try { el.setSelectionRange(clamped, clamped); } catch (e) { /* Ignore */ }
  }
  function render(caretPos) {
    var el = $('expr');
    if (el) {
      el.value = S.done ? S.expr + ' =' : (S.expr || '0');
      if (caretPos !== undefined && !S.done) {
        setCaret(caretPos);
      } else {
        el.scrollLeft = el.scrollWidth;
      }
    }
    $('out').textContent = S.prev;
    $('screen').classList.toggle('done', S.done);
  }
  function insert(v) {
    var wasDone = S.done;
    var caret = wasDone ? null : getCaretRange();
    if (wasDone) {
      S.done = false;
      S.expr = /^[+−×÷^%!]/.test(v) ? toExpr(S.raw) : '';
      caret = { start: S.expr.length, end: S.expr.length };
    }
    var before = S.expr.slice(0, caret.start);
    var after = S.expr.slice(caret.end);

    if (v === '.') {
      var segBefore = before.split(/[+−×÷^()]/).pop() || '';
      var segAfter = after.split(/[+−×÷^()]/)[0] || '';
      if (segBefore.indexOf('.') >= 0 || segAfter.indexOf('.') >= 0) return;
      if (!/\d$/.test(before)) v = '0.';
    }
    if (/^[×÷+]$/.test(v)) {
      if (!before) return;
      if (/[+−×÷^]$/.test(before)) before = before.slice(0, -1);
    } else if (v === '−' && /[+−]$/.test(before)) {
      before = before.slice(0, -1);
    }
    S.expr = before + v + after;
    var nextPos = before.length + v.length;
    preview();
    render(nextPos);
  }
  function toggleAngleMode() {
    S.deg = !S.deg;
    var label = S.deg ? 'DEG' : 'RAD';
    var tog = document.querySelector('.tog');
    if (tog) tog.textContent = label;
    if ($('angleBadge')) $('angleBadge').textContent = label;
    if (graphStudio) graphStudio.syncAngle(S.deg);
    updateAngleAccessibility();
    preview();
    render();
  }
  function act(a) {
    if (a === 'clear') { S.expr = ''; S.prev = ''; S.done = false; render(0); return; }
    if (a === 'back') {
      if (S.done) {
        S.done = false;
        preview();
        render(S.expr.length);
        return;
      }
      var caret = getCaretRange();
      var nextPos = caret.start;
      if (caret.start !== caret.end) {
        S.expr = S.expr.slice(0, caret.start) + S.expr.slice(caret.end);
      } else if (caret.start > 0) {
        var before = S.expr.slice(0, caret.start).replace(/(asin|acos|atan|sin|cos|tan|ln|log|sqrt|abs|exp|√)\($|[\s\S]$/, '');
        S.expr = before + S.expr.slice(caret.end);
        nextPos = before.length;
      }
      preview();
      render(nextPos);
      return;
    }
    if (a === 'eq') {
      if (!S.expr) return;
      var wasDone = S.done;
      var expression = S.expr;
      try {
        var r = calc(S.expr);
        S.raw = raw(r);
        S.prev = show(r);
        if (!wasDone) addHistory(expression, S.prev);
      } catch (e) {
        S.raw = '';
        S.prev = t('err');
      }
      S.done = true;
      haptic(S.prev === t('err') ? 'error' : 'success');
      render();
      return;
    }
    if (a === 'deg') {
      toggleAngleMode();
      return;
    }
    render();
  }

  // Allow direct editing/pasting inside #expr without breaking calculator state
  if ($('expr')) {
    $('expr').addEventListener('input', function () {
      var val = this.value.replace(/\s*=\s*$/, '');
      if (S.done) S.done = false;
      S.expr = val === '0' && S.expr === '' ? '' : val.replace(/-/g, '−').replace(/\*/g, '×').replace(/\//g, '÷');
      preview();
      $('out').textContent = S.prev;
      $('screen').classList.toggle('done', false);
    });
    $('expr').addEventListener('click', function () {
      if (S.done) {
        var pos = typeof this.selectionStart === 'number' ? Math.min(S.expr.length, this.selectionStart) : S.expr.length;
        S.done = false;
        preview();
        render(pos);
      }
    });
  }

  function keyName(v) {
    var ar = S.lang === 'ar';
    var names = {
      clear: ar ? 'مسح التعبير' : 'Clear expression',
      back: ar ? 'حذف آخر رمز' : 'Delete last character',
      eq: ar ? 'احسب النتيجة' : 'Calculate result',
      deg: ar ? 'التبديل بين الدرجات والراديان' : 'Toggle degrees and radians',
      '%': ar ? 'النسبة المئوية' : 'Percent',
      '÷': ar ? 'قسمة' : 'Divide',
      '×': ar ? 'ضرب' : 'Multiply',
      '−': ar ? 'طرح' : 'Subtract',
      '+': ar ? 'جمع' : 'Add',
      '.': ar ? 'الفاصلة العشرية' : 'Decimal point',
      'sin(': ar ? 'جيب الزاوية' : 'Sine',
      'cos(': ar ? 'جيب تمام الزاوية' : 'Cosine',
      'tan(': ar ? 'ظل الزاوية' : 'Tangent',
      'asin(': ar ? 'جيب عكسي' : 'Inverse sine',
      'acos(': ar ? 'جيب تمام عكسي' : 'Inverse cosine',
      'atan(': ar ? 'ظل عكسي' : 'Inverse tangent',
      '(': ar ? 'فتح قوس' : 'Open parenthesis',
      ')': ar ? 'إغلاق قوس' : 'Close parenthesis',
      'π': ar ? 'باي' : 'Pi constant',
      'e': ar ? 'ثابت أويلر' : 'Euler constant',
      'ln(': ar ? 'اللوغاريتم الطبيعي' : 'Natural logarithm',
      'log(': ar ? 'اللوغاريتم العشري' : 'Common logarithm',
      '√(': ar ? 'الجذر التربيعي' : 'Square root',
      '^2': ar ? 'تربيع' : 'Square',
      '^': ar ? 'أس' : 'Power',
      '!': ar ? 'مضروب العدد' : 'Factorial',
      '^(−1)': ar ? 'المقلوب' : 'Reciprocal',
      '10^': ar ? 'عشرة أس' : 'Ten to the power',
      'e^': ar ? 'هـ أس' : 'Euler constant to the power'
    };
    return names[v] || v;
  }

  function updateAngleAccessibility() {
    var label = S.lang === 'ar'
      ? (S.deg ? 'وضع الزوايا: درجات' : 'وضع الزوايا: راديان')
      : (S.deg ? 'Angle mode: degrees' : 'Angle mode: radians');
    ['graphAngle', document.querySelector('.tog')].forEach(function (target) {
      var btn = typeof target === 'string' ? $(target) : target;
      if (btn) {
        btn.setAttribute('aria-label', label);
        btn.setAttribute('aria-pressed', S.deg ? 'true' : 'false');
      }
    });
  }

  function mk(host, rows) {
    rows.forEach(function (r) {
      var b = document.createElement('button');
      b.className = 'k ' + (r[2] || '');
      if (r[0][0] === '<') b.innerHTML = r[0];
      else b.textContent = r[0];
      b.dataset.v = r[1];
      b.type = 'button';
      b.setAttribute('aria-label', keyName(r[1]));
      host.appendChild(b);
    });
  }

  mk($('std'), [
    ['C', 'clear', 'cl'], [IC.back, 'back', 'op'], ['%', '%', 'op'], ['÷', '÷', 'op'],
    ['7', '7'], ['8', '8'], ['9', '9'], ['×', '×', 'op'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['−', '−', 'op'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['+', '+', 'op'],
    ['0', '0', 'zero'], ['.', '.'], ['=', 'eq', 'eq']
  ]);
  mk($('sci'), [
    ['sin', 'sin(', 'fn'], ['cos', 'cos(', 'fn'], ['tan', 'tan(', 'fn'], ['(', '(', 'fn'], [')', ')', 'fn'],
    ['sin⁻¹', 'asin(', 'fn'], ['cos⁻¹', 'acos(', 'fn'], ['tan⁻¹', 'atan(', 'fn'], ['π', 'π', 'fn'], ['e', 'e', 'fn'],
    ['ln', 'ln(', 'fn'], ['log', 'log(', 'fn'], ['√', '√(', 'fn'], ['x²', '^2', 'fn'], ['xʸ', '^', 'fn'],
    ['DEG', 'deg', 'fn tog'], ['n!', '!', 'fn'], ['1/x', '^(−1)', 'fn'], ['10ˣ', '10^', 'fn'], ['eˣ', 'e^', 'fn']
  ]);

  var acts = { clear: 1, back: 1, eq: 1, deg: 1 };
  // Prevent keypad and memory buttons from stealing cursor focus away from #expr
  function keepExprCaret(e) {
    if (document.activeElement === $('expr') && e.target.closest('button')) e.preventDefault();
  }
  document.querySelector('.pads').addEventListener('mousedown', keepExprCaret);
  if ($('memBar')) $('memBar').addEventListener('mousedown', keepExprCaret);

  document.querySelector('.pads').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    haptic('tap');
    var v = b.dataset.v;
    acts[v] ? act(v) : insert(v);
    playSound(v === 'eq' ? (S.prev === t('err') ? 'error' : 'success') : v === 'clear' ? 'clear' : 'tap');
  });

  document.addEventListener('keydown', function (e) {
    var mode = document.body.dataset.mode;
    var isExpr = e.target === $('expr');
    if (mode === 'conv' || mode === 'graph' || mode === 'tools' || (!isExpr && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName))) return;
    var k = e.key;
    var map = { '-': '−', '*': '×', '/': '÷', ',': '.' };
    if (isExpr && (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'Home' || k === 'End')) return;
    if (/^[0-9.+()^!%]$/.test(k) || map[k]) { e.preventDefault(); insert(m_or(map, k)); }
    else if (k === 'Enter' || k === '=') { e.preventDefault(); act('eq'); }
    else if (k === 'Backspace') { e.preventDefault(); act('back'); }
    else if (k === 'Escape') act('clear');
  });
  function m_or(map, k) { return map[k] || k; }

  /* ---------- Bilingual Voice Commands & TTS ---------- */
  function voice(txt) {
    var command = window.CalcVoiceCommandEngine && CalcVoiceCommandEngine.parse(txt);
    if (!command) return false;
    if (command.action) {
      if (command.action === 'mode') {
        selectMode(command.value);
        return true;
      }
      if (command.action === 'speak') { speakResult(); return true; }
      act(command.action);
      return true;
    }
    try { calc(command.expression); } catch (e) { return false; }
    S.expr = command.expression;
    S.done = false;
    preview();
    act('eq');
    return S.prev !== t('err');
  }

  function recognizeFallback() {
    var cap = (window.Capacitor && Capacitor.Plugins) || {};
    var P = cap.SpeechRecognition;
    var locales = ['ar-EG', 'en-US'];
    if (P) {
      return P.requestPermissions().then(function (p) {
        if (p && p.speechRecognition && p.speechRecognition !== 'granted') throw 'perm';
        var all = [];
        function attempt(i) {
          return P.start({ language: locales[i], maxResults: 5, prompt: t('listen'), popup: false, partialResults: false })
            .then(function (r) {
              (r && r.matches || []).forEach(function (x) { if (all.indexOf(x) < 0) all.push(x); });
              return i + 1 < locales.length ? attempt(i + 1) : all;
            })
            .catch(function (e) {
              if (i + 1 < locales.length) return attempt(i + 1);
              if (all.length) return all;
              throw e;
            });
        }
        return attempt(0);
      });
    }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return Promise.reject('nov');
    var all = [];
    function attemptBrowser(i) {
      return new Promise(function (resolve, reject) {
        var r = new SR();
        r.lang = locales[i];
        r.maxAlternatives = 5;
        r.onresult = function (e) {
          for (var n = 0; n < e.results[0].length; n++) {
            var x = e.results[0][n].transcript;
            if (all.indexOf(x) < 0) all.push(x);
          }
          resolve(all);
        };
        r.onerror = function () { resolve(all); };
        r.onnomatch = function () { resolve(all); };
        try { r.start(); } catch (e) { reject(e); }
      }).then(function () { return i + 1 < locales.length ? attemptBrowser(i + 1) : all; });
    }
    return attemptBrowser(0).then(function () { if (all.length) return all; throw 'verr'; });
  }

  function hasParsedVoiceCommand(matches) {
    if (!window.CalcVoiceCommandEngine || !Array.isArray(matches)) return false;
    return matches.some(function (match) {
      try { return !!CalcVoiceCommandEngine.parse(match); } catch (e) { return false; }
    });
  }

  function recognize() {
    var cap = (window.Capacitor && Capacitor.Plugins) || {};
    var bilingual = cap.BilingualSpeechRecognition;
    if (!bilingual) return recognizeFallback();
    var listener = null;
    return bilingual.requestPermissions().then(function (p) {
      if (p && p.microphone && p.microphone !== 'granted') throw 'perm';
      return bilingual.addListener('partialResult', function (event) {
        var transcript = event && event.transcript;
        if (transcript) $('voiceStatus').textContent = t('heard') + ': ' + transcript;
      });
    }).then(function (handle) {
      listener = handle;
      return bilingual.start();
    }).then(function (r) {
      var nativeMatches = (r && r.matches) || [];
      if (hasParsedVoiceCommand(nativeMatches)) return nativeMatches;
      return recognizeFallback().then(function (fallbackMatches) {
        var combined = nativeMatches.slice();
        (fallbackMatches || []).forEach(function (m) { if (combined.indexOf(m) < 0) combined.push(m); });
        return combined;
      }).catch(function () { return nativeMatches; });
    }).catch(function (error) {
      if (error === 'perm') throw error;
      return recognizeFallback();
    }).then(function (matches) {
      if (listener && listener.remove) listener.remove();
      return matches;
    }, function (error) {
      if (listener && listener.remove) listener.remove();
      throw error;
    });
  }

  function browserSpeakResult(text, language) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      toast(t('ttsUnavailable'));
      return;
    }
    var attempts = 0;
    function startWhenVoiceReady() {
      var voices = speechSynthesis.getVoices() || [];
      if (!voices.length && attempts < 5) { attempts++; setTimeout(startWhenVoiceReady, 250); return; }
      var prefix = language.toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
      var match = voices.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0; });
      if (!match) { toast(t('ttsUnavailable') + ' (' + language + ')'); return; }
      try {
        speechSynthesis.cancel();
        var utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language;
        utterance.voice = match;
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.onerror = function () { toast(t('ttsUnavailable') + ' (' + language + ')'); };
        speechSynthesis.speak(utterance);
      } catch (e) { toast(t('ttsUnavailable')); }
    }
    startWhenVoiceReady();
  }

  function speakResult() {
    if (!S.done || !S.prev || S.prev === t('err')) { toast(t('noResult')); return; }
    var text = String(S.prev).replace(/,/g, '');
    var language = S.lang === 'ar' ? 'ar-EG' : 'en-US';
    var plugins = (window.Capacitor && Capacitor.Plugins) || {};
    var nativeTts = plugins.CalcTextToSpeech;
    if (nativeTts && typeof nativeTts.speak === 'function') {
      nativeTts.speak({ text: text, language: language }).catch(function (error) {
        var msg = error && error.message ? error.message : String(error || '');
        if (/voice is not installed|engine is unavailable|still initializing|initialization failed|could not start speech output/i.test(msg)) {
          browserSpeakResult(text, language);
        } else {
          toast(t('ttsUnavailable') + ' — ' + msg, 4000);
        }
      });
      return;
    }
    browserSpeakResult(text, language);
  }

  $('speak').addEventListener('click', speakResult);
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = function () {};
  $('mic').addEventListener('click', function () {
    var b = $('mic');
    if (b.classList.contains('on')) return;
    b.classList.add('on');
    $('voiceStatus').textContent = t('listen');
    toast(t('listen'), 4500);
    recognize().then(function (matches) {
      var heard = matches[0] || '';
      var valid = [];
      var seen = {};
      (matches || []).forEach(function (match) {
        var parsed = null;
        try { parsed = window.CalcVoiceCommandEngine && CalcVoiceCommandEngine.parse(match); } catch (e) {}
        if (!parsed) return;
        var key = JSON.stringify(parsed);
        if (!seen[key]) { seen[key] = true; valid.push({ text: match, command: parsed }); }
      });
      if (valid.length === 1 && voice(valid[0].text)) {
        $('voiceStatus').textContent = '✓ ' + valid[0].text;
        toast('🎤 ' + valid[0].text + ' → ' + S.prev, 3000);
      } else if (valid.length > 1) {
        $('voiceStatus').textContent = t('voiceAmbiguous') + ' — ' + valid.slice(0, 3).map(function (x) { return x.text; }).join(' / ');
        toast(t('voiceAmbiguous'), 3500);
      } else {
        $('voiceStatus').textContent = t('verr') + (heard ? ' — ' + heard : '');
        toast(t('verr'), 2500);
      }
    }).catch(function (e) {
      var key = e === 'perm' || e === 'nov' ? e : 'verr';
      var message = t(key);
      var detail = e && e.message ? e.message : (typeof e === 'string' && e !== key && e !== 'verr' ? e : '');
      $('voiceStatus').textContent = message + (detail ? ' — ' + detail : '');
      toast(message, 3500);
    }).then(function () { b.classList.remove('on'); });
  });

  /* ---------- Navigation & Mode Menu ---------- */
  function selectMode(mode) {
    var tab = $('tabs').querySelector('button[data-m="' + mode + '"]');
    if (!tab) return;
    document.body.dataset.mode = mode;
    [].forEach.call($('tabs').children, function (x) { x.classList.toggle('on', x === tab); });
    if (mode === 'history') renderHistory();
    if (mode === 'graph' && graphStudio) graphStudio.draw();
    updateModeMenu();
  }
  window.calcSelectMode = selectMode;

  function updateModeMenu() {
    var mode = document.body.dataset.mode || 'std';
    $('modeLabel').textContent = t(mode);
    [].forEach.call($('modeMenuList').querySelectorAll('[data-mode-choice]'), function (b) {
      b.setAttribute('aria-current', b.dataset.modeChoice === mode ? 'true' : 'false');
    });
  }

  $('tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) selectMode(b.dataset.m);
  });

  function closeModeMenu(restoreFocus) {
    $('modeMenuList').hidden = true;
    $('modeMenuToggle').setAttribute('aria-expanded', 'false');
    if (restoreFocus) $('modeMenuToggle').focus();
  }

  function openModeMenu(focusLast) {
    var menu = $('modeMenuList');
    menu.hidden = false;
    $('modeMenuToggle').setAttribute('aria-expanded', 'true');
    var items = menu.querySelectorAll('[role="menuitem"]:not([disabled])');
    if (items.length) items[focusLast ? items.length - 1 : 0].focus();
  }

  $('modeMenuToggle').addEventListener('click', function () {
    if ($('modeMenuList').hidden) openModeMenu(false);
    else closeModeMenu(false);
  });
  $('modeMenuToggle').addEventListener('keydown', function (e) {
    if ($('modeMenuList').hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      openModeMenu(e.key === 'ArrowUp');
    }
  });
  $('modeMenuList').addEventListener('keydown', function (e) {
    var items = Array.prototype.slice.call($('modeMenuList').querySelectorAll('[role="menuitem"]:not([disabled])'));
    if (!items.length) return;
    var index = items.indexOf(document.activeElement);
    var next = index;
    if (e.key === 'ArrowDown') next = (index + 1) % items.length;
    else if (e.key === 'ArrowUp') next = (index - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else if (e.key === 'Escape') { e.preventDefault(); closeModeMenu(true); return; }
    else if (e.key === 'Tab') { closeModeMenu(false); return; }
    else return;
    e.preventDefault();
    items[next].focus();
  });
  $('modeMenuList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-mode-choice]');
    if (!b) return;
    selectMode(b.dataset.modeChoice);
    closeModeMenu(true);
  });
  $('historyShortcut').addEventListener('click', function () { selectMode('history'); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.mode-menu') && !$('modeMenuList').hidden) closeModeMenu(false);
  });

  /* ---------- Theme, Palette & Typography ---------- */
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  // Precision Instrument color system (unified across icon, dark, light, black & white)
  var PAL = {
    default: { l: ['#0D9488', '#FFFFFF', '#E6F7F5', '#0F766E'], d: ['#2DD4BF', '#052522', '#172E31', '#5EEAD4'] },
    amber:   { l: ['#C2410C', '#FFFFFF', '#FFEDD5', '#9A3412'], d: ['#FB923C', '#2B1103', '#2E1F16', '#FDBA74'] },
    cobalt:  { l: ['#1D4ED8', '#FFFFFF', '#DBEAFE', '#1E40AF'], d: ['#60A5FA', '#091E3A', '#17253B', '#93C5FD'] },
    emerald: { l: ['#047857', '#FFFFFF', '#D1FAE5', '#065F46'], d: ['#34D399', '#052E1E', '#132B24', '#6EE7B7'] },
    rose:    { l: ['#BE123C', '#FFFFFF', '#FFE4E6', '#9F1239'], d: ['#FB7185', '#3B0815', '#2F1921', '#FDA4AF'] },
    black:   { l: ['#000000', '#FFFFFF', '#181818', '#FFFFFF'], d: ['#000000', '#FFFFFF', '#181818', '#FFFFFF'] },
    white:   { l: ['#FFFFFF', '#0A0A0A', '#F2F4F7', '#0A0A0A'], d: ['#FFFFFF', '#0A0A0A', '#F2F4F7', '#0A0A0A'] }
  };
  var AN = {
    default: 'فيروزي|Teal',
    amber: 'كهرماني|Amber',
    cobalt: 'أزرق|Cobalt',
    emerald: 'زمردي|Emerald',
    rose: 'وردي|Rose',
    black: 'أسود|Black',
    white: 'أبيض|White'
  };
  var NEU = {
    l: { bg: '#F4F6F9', sur: '#FFFFFF', elev: '#FFFFFF', sv: '#E9EDF2', tx: '#0F172A', mut: '#475569', line: '#D5DCE4', lineStrong: '#BCC6D3', clbg: '#FEE2E2', cltx: '#B91C1C' },
    d: { bg: '#0D1117', sur: '#141A22', elev: '#1C2430', sv: '#1B232E', tx: '#F1F5F9', mut: '#94A3B8', line: '#283241', lineStrong: '#38465A', clbg: '#2E171D', cltx: '#FDA4AF' },
    b: { bg: '#000000', sur: '#09090B', elev: '#121215', sv: '#141417', tx: '#FFFFFF', mut: '#B4B4BC', line: '#2A2A30', lineStrong: '#3E3E47', clbg: '#331217', cltx: '#FCA5A5' },
    w: { bg: '#FFFFFF', sur: '#FFFFFF', elev: '#F8FAFC', sv: '#F1F3F5', tx: '#0A0A0A', mut: '#404550', line: '#D4D8DF', lineStrong: '#B4BBC6', clbg: '#FFE4E6', cltx: '#B91C1C' }
  };
  var FS = 'system-ui,-apple-system,"Noto Sans Arabic",Roboto,sans-serif';
  var FONTS = [
    ['"IBM Plex Sans Arabic",' + FS, 'IBM Plex'],
    ['"Cairo",' + FS, 'Cairo'],
    ['"Tajawal",' + FS, 'Tajawal'],
    ['"Amiri",serif', 'Amiri'],
    [FS, 'النظام|System']
  ];

  function applyTheme() {
    var dk = S.theme === 'system' ? mq.matches : S.theme === 'dark';
    var black = S.accent === 'black';
    var white = S.accent === 'white';
    var k = black ? 'b' : white ? 'w' : (dk ? 'd' : 'l');
    var n = NEU[k];
    var a = PAL[S.accent][dk ? 'd' : 'l'];
    var st = document.body.style;

    document.body.dataset.t = black ? 'black' : white ? 'white' : (dk ? 'dark' : 'light');
    document.body.dataset.skin = S.skin;
    document.body.dataset.finish = S.finish;
    document.body.dataset.shape = S.shape;
    document.body.dataset.density = S.density;
    document.body.dataset.motion = S.motion ? 'on' : 'off';
    document.documentElement.style.setProperty('--ui-scale', S.fontSize === 'small' ? 0.92 : S.fontSize === 'large' ? 1.1 : 1);

    var vars = {
      '--bg': n.bg,
      '--sur': n.sur,
      '--sur-elev': n.elev,
      '--key': n.sv,
      '--fnbg': n.sv,
      '--line': n.line,
      '--line-strong': n.lineStrong,
      '--tx': n.tx,
      '--mut': n.mut,
      '--clbg': n.clbg,
      '--cltx': n.cltx,
      '--ac': a[0],
      '--eqtx': a[1],
      '--opbg': a[2],
      '--ac2': a[3]
    };
    for (var p in vars) st.setProperty(p, vars[p]);
    st.fontFamily = FONTS[S.font][0];

    var useLightIcon = white || (!black && !dk);
    var brandLockup = document.querySelector('.brand-lockup');
    if (brandLockup) brandLockup.dataset.iconVariant = useLightIcon ? 'light' : 'dark';
    var metaTheme = document.querySelector('meta[name=theme-color]');
    if (metaTheme) metaTheme.content = n.bg;

    if (graphStudio && document.body.dataset.mode === 'graph') graphStudio.paint();
  }

  if (mq.addEventListener) mq.addEventListener('change', function () { if (S.theme === 'system') applyTheme(); });

  /* ---------- Settings Studio ---------- */
  function seg(id, items, cur, fn) {
    var h = $(id);
    if (!h) return;
    h.innerHTML = '';
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = it[1];
      b.className = it[0] === cur ? 'on' : '';
      b.setAttribute('aria-pressed', it[0] === cur ? 'true' : 'false');
      b.onclick = function () { fn(it[0]); };
      h.appendChild(b);
    });
  }

  function buildSettings() {
    seg('sMode', [['system', t('system')], ['light', t('light')], ['dark', t('dark')]], S.theme, function (v) { S.theme = v; ls('calcTheme', v); applyTheme(); buildSettings(); });
    seg('sFinish', [['normal', t('finishNormal')], ['matte', t('finishMatte')], ['gloss', t('finishGloss')]], S.finish, function (v) { S.finish = v; ls('calcFinish', v); applyTheme(); buildSettings(); });
    seg('sSkin', [['calc', t('skinCalc')], ['iphone', t('skinIphone')], ['samsung', t('skinSamsung')]], S.skin, function (v) { S.skin = v; ls('calcSkin', v); applyTheme(); buildSettings(); });

    var d = $('sAcc');
    d.innerHTML = '';
    Object.keys(PAL).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot' + (k === S.accent ? ' on' : '');
      b.style.background = k === 'white' ? '#FFFFFF' : PAL[k].l[0];
      b.setAttribute('aria-label', nm(AN[k]));
      b.setAttribute('aria-pressed', k === S.accent ? 'true' : 'false');
      b.onclick = function () { S.accent = k; ls('calcAccent', k); applyTheme(); buildSettings(); };
      d.appendChild(b);
    });

    seg('sShape', [['soft', t('shapeSoft')], ['balanced', t('shapeBalanced')], ['round', t('shapeRound')]], S.shape, function (v) { S.shape = v; ls('calcShape', v); applyTheme(); buildSettings(); });
    seg('sDensity', [['comfortable', t('densityComfort')], ['compact', t('densityCompact')]], S.density, function (v) { S.density = v; ls('calcDensity', v); applyTheme(); buildSettings(); });
    seg('sMotion', [[true, t('motionOn')], [false, t('motionOff')]], S.motion, function (v) { S.motion = v; ls('calcMotion', v ? 'on' : 'off'); applyTheme(); buildSettings(); });
    seg('sHaptics', [[true, t('hapticsOn')], [false, t('hapticsOff')]], S.haptics, function (v) { S.haptics = v; ls('calcHaptics', v ? 'on' : 'off'); buildSettings(); });
    seg('sSound', [[true, t('soundOn')], [false, t('soundOff')]], S.sound, function (v) { S.sound = v; ls('calcSound', v ? 'on' : 'off'); buildSettings(); });
    seg('sVoice', [[true, t('voiceOn')], [false, t('voiceOff')]], S.voiceControls, function (v) { S.voiceControls = v; ls('calcVoiceControls', v ? 'on' : 'off'); applyVoiceControls(); buildSettings(); });
    seg('sFont', FONTS.map(function (f, i) { return [i, nm(f[1])]; }), S.font, function (i) { S.font = i; ls('calcFont', i); applyTheme(); buildSettings(); });
    seg('sFontSize', [['small', t('fontSmall')], ['normal', t('fontNormal')], ['large', t('fontLarge')]], S.fontSize, function (v) { S.fontSize = v; ls('calcFontSize', v); applyTheme(); buildSettings(); });
    seg('sLang', [['ar', 'العربية'], ['en', 'English']], S.lang, function (v) { S.lang = v; ls('calcLang', v); applyLang(); });
  }

  function applyVoiceControls() {
    document.body.dataset.voiceControls = S.voiceControls ? 'on' : 'off';
    $('mic').setAttribute('aria-hidden', S.voiceControls ? 'false' : 'true');
    $('speak').setAttribute('aria-hidden', S.voiceControls ? 'false' : 'true');
    $('voiceStatus').setAttribute('aria-hidden', S.voiceControls ? 'false' : 'true');
  }

  var settingsReturnFocus = null;
  function openSettings() {
    try {
      buildSettings();
      settingsReturnFocus = document.activeElement;
      $('sheet').hidden = false;
      var appRoot = document.querySelector('main.app');
      appRoot.inert = true;
      appRoot.setAttribute('aria-hidden', 'true');
      $('settingsClose').focus({ preventScroll: true });
    } catch (error) {
      console.error('CALC settings failed to open', error);
      toast((S.lang === 'ar' ? 'تعذر فتح الإعدادات: ' : 'Settings error: ') + (error && error.message ? error.message : String(error)), 4500);
    }
  }

  function closeSettings() {
    if ($('sheet').hidden) return;
    $('sheet').hidden = true;
    var appRoot = document.querySelector('main.app');
    appRoot.inert = false;
    appRoot.removeAttribute('aria-hidden');
    var target = settingsReturnFocus && settingsReturnFocus.isConnected ? settingsReturnFocus : $('set');
    settingsReturnFocus = null;
    if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
  }

  $('set').addEventListener('click', openSettings);
  $('settingsClose').addEventListener('click', closeSettings);
  $('sheet').addEventListener('click', function (e) { if (e.target === $('sheet')) closeSettings(); });
  document.addEventListener('keydown', function (e) {
    if ($('sheet').hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeSettings(); return; }
    if (e.key !== 'Tab') return;
    var panel = document.querySelector('#sheet .panel');
    var focusable = Array.prototype.slice.call(panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.getAttribute('aria-hidden') !== 'true' && el.getClientRects().length > 0; });
    if (!focusable.length) { e.preventDefault(); $('settingsClose').focus(); return; }
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    var active = document.activeElement;
    if (!panel.contains(active)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return; }
    if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  });

  window.calcHandleBack = function () {
    if (!$('sheet').hidden) { closeSettings(); return true; }
    if ($('mic').classList.contains('on')) {
      $('mic').classList.remove('on');
      $('voiceStatus').textContent = '';
      var plugins = (window.Capacitor && Capacitor.Plugins) || {};
      if (plugins.BilingualSpeechRecognition && plugins.BilingualSpeechRecognition.stop) plugins.BilingualSpeechRecognition.stop().catch(function () {});
      if (plugins.SpeechRecognition && plugins.SpeechRecognition.stop) plugins.SpeechRecognition.stop().catch(function () {});
      return true;
    }
    if (window.speechSynthesis && speechSynthesis.speaking) { speechSynthesis.cancel(); return true; }
    if (document.body.dataset.mode !== 'std') { selectMode('std'); return true; }
    return false;
  };

  /* ---------- Converter ---------- */
  var CC = window.CalcConverter;
  var C = CC.categories;
  var ci = 0;
  var last = 'A';

  function labels() {
    [].forEach.call($('cats').children, function (b, i) { b.textContent = nm(C[i][0]); });
    ['uA', 'uB'].forEach(function (id) {
      [].forEach.call($(id).options, function (o, j) { o.textContent = nm(C[ci][1][j][0]); });
    });
  }
  function fill(sel, i) {
    sel.innerHTML = '';
    C[ci][1].forEach(function (_, j) {
      var o = document.createElement('option');
      o.value = j;
      sel.appendChild(o);
    });
    sel.value = i;
  }
  function setCat(i) {
    ci = i;
    fill($('uA'), 0);
    fill($('uB'), 1);
    [].forEach.call($('cats').children, function (b, k) {
      b.classList.toggle('on', k === i);
      b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
    });
    labels();
    last = 'A';
    $('vA').value = '1';
    conv();
  }
  function conv() {
    var s = last;
    var d = s === 'A' ? 'B' : 'A';
    var x = $('v' + s).value;
    if (String(x || '').trim() === '') { $('v' + d).value = ''; return; }
    try { $('v' + d).value = CC.format(CC.convert(x, ci, Number($('u' + s).value), Number($('u' + d).value))); }
    catch (e) { $('v' + d).value = ''; }
  }
  C.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.onclick = function () { setCat(i); };
    b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
    $('cats').appendChild(b);
  });
  $('vA').oninput = function () { last = 'A'; conv(); };
  $('vB').oninput = function () { last = 'B'; conv(); };
  $('uA').onchange = conv;
  $('uB').onchange = conv;
  $('swap').innerHTML = IC.swap;
  $('swap').onclick = function () {
    var a = $('uA').value;
    $('uA').value = $('uB').value;
    $('uB').value = a;
    conv();
  };

  /* ---------- Offline Smart Tools (fixed localized result labels!) ---------- */
  var ST = window.CalcSmartTools;
  var activeTool = 'percent';
  var TOOL_DEFS = {
    percent: { ar: 'النسبة المئوية', en: 'Percentage', fields: [['value', 'القيمة|Value', '100'], ['percent', 'النسبة %|Percentage %', '10']], run: function (v) { return ST.percentageOf(v.value, v.percent); } },
    increase: { ar: 'زيادة نسبة', en: 'Percentage Increase', fields: [['value', 'القيمة|Value', '100'], ['percent', 'النسبة %|Percentage %', '10']], run: function (v) { return ST.adjustByPercent(v.value, v.percent, 'increase'); } },
    decrease: { ar: 'خفض نسبة', en: 'Percentage Decrease', fields: [['value', 'القيمة|Value', '100'], ['percent', 'النسبة %|Percentage %', '10']], run: function (v) { return ST.adjustByPercent(v.value, v.percent, 'decrease'); } },
    discount: { ar: 'حساب الخصم', en: 'Discount', fields: [['price', 'السعر الأصلي|Original price', '1000'], ['percent', 'نسبة الخصم %|Discount %', '15']], run: function (v) { return ST.discount(v.price, v.percent); } },
    tax: { ar: 'الضريبة المضافة', en: 'VAT / Tax', fields: [['net', 'السعر قبل الضريبة|Net amount', '1000'], ['rate', 'نسبة الضريبة %|Tax rate %', '14']], run: function (v) { return ST.tax(v.net, v.rate); } },
    profit: { ar: 'الربح والهامش', en: 'Profit & Margin', fields: [['cost', 'التكلفة|Cost', '80'], ['sellingPrice', 'سعر البيع|Selling price', '100']], run: function (v) { return ST.profit(v.cost, v.sellingPrice); } },
    marginPrice: { ar: 'سعر البيع حسب الهامش', en: 'Price from Target Margin', fields: [['cost', 'التكلفة|Cost', '80'], ['targetMargin', 'هامش الربح المستهدف %|Target margin %', '20']], run: function (v) { return ST.priceFromMargin(v.cost, v.targetMargin); } },
    installment: { ar: 'حاسبة الأقساط', en: 'Installment Estimator', fields: [['principal', 'إجمالي السعر|Purchase price', '12000'], ['downPayment', 'المقدم|Down payment', '2000'], ['annualRate', 'الفائدة السنوية %|Annual rate %', '12'], ['months', 'عدد الشهور|Number of months', '12']], run: function (v) { return ST.installment({ principal: v.principal, downPayment: v.downPayment, annualRate: v.annualRate, months: v.months }); } },
    compound: { ar: 'الادخار والفائدة المركبة', en: 'Compound Savings', fields: [['principal', 'المبلغ الابتدائي|Initial amount', '10000'], ['monthlyContribution', 'إضافة شهرية|Monthly deposit', '500'], ['annualRate', 'العائد السنوي %|Annual rate %', '15'], ['years', 'عدد السنوات|Years', '5']], run: function (v) { return ST.compoundInterest({ principal: v.principal, monthlyContribution: v.monthlyContribution, annualRate: v.annualRate, years: v.years }); } },
    splitBill: { ar: 'تقسيم الفاتورة', en: 'Split Bill', fields: [['total', 'إجمالي الفاتورة|Bill total', '600'], ['tipPercent', 'الخدمة / الإكرامية %|Tip %', '12'], ['people', 'عدد الأفراد|People', '4']], run: function (v) { return ST.splitBill({ total: v.total, tipPercent: v.tipPercent, people: v.people }); } },
    unitPrice: { ar: 'مقارنة سعر الوحدة', en: 'Unit Price Compare', fields: [['priceA', 'سعر العرض أ|Offer A price', '45'], ['qtyA', 'كمية أ (جم/مل/قطعة)|Offer A qty', '500'], ['priceB', 'سعر العرض ب|Offer B price', '82'], ['qtyB', 'كمية ب (جم/مل/قطعة)|Offer B qty', '1000']], run: function (v) { return ST.unitPriceCompare(v); } },
    tiles: { ar: 'حساب البلاط والسيراميك', en: 'Tiles Estimator', fields: [['roomLength', 'طول الغرفة (م)|Room length (m)', '4'], ['roomWidth', 'عرض الغرفة (م)|Room width (m)', '5'], ['tileLengthCm', 'طول البلاطة (سم)|Tile length (cm)', '60'], ['tileWidthCm', 'عرض البلاطة (سم)|Tile width (cm)', '60'], ['wastePercent', 'نسبة الهدر %|Waste %', '10'], ['tilesPerBox', 'عدد البلاط بالكرتونة|Tiles per box', '4']], run: function (v) { return ST.tileEstimate(v); } },
    paint: { ar: 'حساب الدهان', en: 'Paint Estimator', fields: [['area', 'مساحة الحوائط (م²)|Wall area (m²)', '60'], ['coats', 'عدد الأوجه|Coats', '2'], ['coveragePerLiter', 'تغطية اللتر (م²/لتر)|Coverage (m²/L)', '10']], run: function (v) { return ST.paintEstimate(v); } },
    quadratic: { ar: 'حل معادلة تربيعية', en: 'Quadratic Solver', fields: [['a', 'معامل x² (a)|Coefficient a', '1'], ['b', 'معامل x (b)|Coefficient b', '-5'], ['c', 'الثابت (c)|Constant c', '6']], run: function (v) { return ST.quadratic(v.a, v.b, v.c); } },
    linear2x2: { ar: 'حل معادلتين في مجهولين', en: '2×2 Linear Solver', fields: [['a1', 'a₁ (معامل x)|a₁', '2'], ['b1', 'b₁ (معامل y)|b₁', '1'], ['c1', 'c₁ (الناتج)|c₁', '5'], ['a2', 'a₂ (معامل x)|a₂', '1'], ['b2', 'b₂ (معامل y)|b₂', '-1'], ['c2', 'c₂ (الناتج)|c₂', '1']], run: function (v) { return ST.solveLinear2x2(v); } },
    bases: { ar: 'الأنظمة العددية للمبرمجين', en: 'Base Converter', fields: [['value', 'القيمة|Value', '255'], ['fromBase', 'النظام|Base', '10', 'select', [['10', 'DEC (10)'], ['16', 'HEX (16)'], ['2', 'BIN (2)'], ['8', 'OCT (8)']]], ['second', 'قيمة ثانية (اختياري)|Second value (optional)', ''], ['op', 'عملية منطقية|Bitwise op', 'none', 'select', [['none', '—'], ['and', 'AND'], ['or', 'OR'], ['xor', 'XOR']]]], run: function (v) { return ST.baseConvert(v.value, v.fromBase, v.second, v.op); } },
    date: { ar: 'المدة بين تاريخين', en: 'Date Duration', fields: [['start', 'من تاريخ|Start date', '2026-01-01', 'date'], ['end', 'إلى تاريخ|End date', '2026-12-28', 'date']], run: function (v) { return ST.durationBetween(v.start, v.end); } }
  };

  var RESULT_LABELS = {
    base: 'القيمة الأساسية|Base value',
    percent: 'النسبة|Percentage',
    amount: 'قيمة النسبة|Percentage amount',
    change: 'قيمة التغيير|Change',
    result: 'الناتج|Result',
    original: 'السعر الأصلي|Original price',
    discount: 'قيمة الخصم|Discount amount',
    final: 'السعر بعد الخصم|Final price',
    net: 'قبل الضريبة|Before tax',
    rate: 'نسبة الضريبة|Tax rate',
    tax: 'قيمة الضريبة|Tax amount',
    gross: 'بعد الضريبة|After tax',
    cost: 'التكلفة|Cost',
    sellingPrice: 'سعر البيع|Selling price',
    profit: 'صافي الربح|Profit',
    markupPercent: 'نسبة الزيادة على التكلفة|Markup',
    marginPercent: 'هامش الربح|Profit margin',
    targetMargin: 'هامش الربح المستهدف|Target margin',
    principal: 'إجمالي السعر|Purchase price',
    downPayment: 'المقدم|Down payment',
    financedAmount: 'المبلغ الممول|Financed amount',
    annualRate: 'الفائدة السنوية|Annual rate',
    months: 'عدد الشهور|Months',
    monthlyPayment: 'القسط الشهري|Monthly installment',
    totalPaid: 'إجمالي المدفوع|Total paid',
    financingCost: 'تكلفة التمويل|Financing cost',
    totalContributed: 'إجمالي المودَع|Total contributed',
    interestEarned: 'الأرباح المكتسبة|Interest earned',
    finalBalance: 'الرصيد النهائي|Final balance',
    tipAmount: 'قيمة الخدمة|Tip amount',
    grandTotal: 'الإجمالي النهائي|Grand total',
    perPerson: 'نصيب الفرد|Per person',
    unitPriceA: 'سعر الوحدة أ|Unit price A',
    unitPriceB: 'سعر الوحدة ب|Unit price B',
    betterOffer: 'العرض الأفضل|Better offer',
    savingsPercent: 'نسبة التوفير %|Savings %',
    areaSqm: 'المساحة (م²)|Area (m²)',
    tilesExact: 'بلاط بدون هدر|Exact tiles',
    tilesWithWaste: 'بلاط شامل الهدر|Tiles with waste',
    boxesNeeded: 'عدد الكراتين|Boxes needed',
    totalPaintArea: 'إجمالي المساحة المدهونة (م²)|Total painted area (m²)',
    litersNeeded: 'اللترات المطلوبة|Liters needed',
    gallonsApprox: 'جالونات تقريباً|Approx. gallons',
    discriminant: 'المميز (Δ)|Discriminant (Δ)',
    root1: 'الجذر الأول (x₁)|Root 1 (x₁)',
    root2: 'الجذر الثاني (x₂)|Root 2 (x₂)',
    rootType: 'نوع الجذور|Root type',
    determinant: 'المحدد (Δ)|Determinant (Δ)',
    xValue: 'قيمة x|x value',
    yValue: 'قيمة y|y value',
    solutionType: 'حالة الحل|Solution type',
    decimal: 'عشري (DEC)|Decimal (DEC)',
    hex: 'ست عشري (HEX)|Hex (HEX)',
    binary: 'ثنائي (BIN)|Binary (BIN)',
    octal: 'ثماني (OCT)|Octal (OCT)',
    years: 'سنوات|Years',
    days: 'أيام|Days',
    totalDays: 'إجمالي الأيام|Total days',
    weeks: 'أسابيع|Weeks'
  };

  function toolName(k) { var d = TOOL_DEFS[k]; return S.lang === 'ar' ? d.ar : d.en; }
  function toolLabel(s) { var a = String(s).split('|'); return a.length < 2 ? s : a[S.lang === 'ar' ? 0 : 1]; }
  function toolNumber(n) {
    if (n === null || n === undefined) return '—';
    if (typeof n !== 'number') return String(n);
    return new Intl.NumberFormat(S.lang === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 2 }).format(n);
  }
  function renderToolTabs() {
    var host = $('toolcats');
    host.innerHTML = '';
    Object.keys(TOOL_DEFS).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = toolName(k);
      b.className = k === activeTool ? 'on' : '';
      b.setAttribute('aria-pressed', k === activeTool ? 'true' : 'false');
      b.onclick = function () { activeTool = k; renderToolTabs(); renderToolForm(); };
      host.appendChild(b);
    });
  }
  function renderToolForm() {
    var d = TOOL_DEFS[activeTool];
    var host = $('toolbox');
    host.innerHTML = '';
    var h = document.createElement('h2');
    h.textContent = toolName(activeTool);
    host.appendChild(h);
    var form = document.createElement('form');
    form.id = 'smartToolForm';
    var fields = document.createElement('div');
    fields.className = 'toolfields';
    d.fields.forEach(function (f) {
      var wrap = document.createElement('div');
      wrap.className = 'toolfield';
      var label = document.createElement('label');
      label.htmlFor = 'st-' + f[0];
      label.textContent = toolLabel(f[1]);
      var input;
      if (f[3] === 'select' && Array.isArray(f[4])) {
        input = document.createElement('select');
        f[4].forEach(function (opt) {
          var o = document.createElement('option');
          o.value = opt[0];
          o.textContent = opt[1];
          input.appendChild(o);
        });
        input.value = f[2];
      } else {
        input = document.createElement('input');
        input.type = f[3] || 'text';
        input.value = f[2];
        if (input.type === 'text') { input.inputMode = activeTool === 'bases' ? 'text' : 'decimal'; input.autocomplete = 'off'; }
      }
      input.id = 'st-' + f[0];
      input.name = f[0];
      wrap.appendChild(label);
      wrap.appendChild(input);
      fields.appendChild(wrap);
    });
    var submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'toolsubmit';
    submit.textContent = S.lang === 'ar' ? 'احسب النتيجة' : 'Calculate';
    form.appendChild(fields);
    form.appendChild(submit);
    form.onsubmit = function (e) { e.preventDefault(); runSmartTool(); };
    host.appendChild(form);
    $('toolresult').innerHTML = '';
  }
  function runSmartTool() {
    var host = $('toolresult');
    try {
      var d = TOOL_DEFS[activeTool];
      var v = {};
      d.fields.forEach(function (f) { v[f[0]] = $('st-' + f[0]).value; });
      var result = d.run(v);
      host.innerHTML = '';
      Object.keys(result).forEach(function (k) {
        if (k === 'formula' || k === 'method' || k === 'direction' || k === 'sign' || k === 'start' || k === 'end') return;
        var row = document.createElement('div');
        row.className = 'resultrow';
        var label = document.createElement('span');
        label.textContent = toolLabel(RESULT_LABELS[k] || k);
        var value = document.createElement('strong');
        value.textContent = result[k] === null ? '—' : (typeof result[k] === 'number' ? toolNumber(result[k]) : String(result[k]));
        row.appendChild(label);
        row.appendChild(value);
        host.appendChild(row);
      });
      if (result.formula || result.method) {
        var note = document.createElement('div');
        note.className = 'toolnote';
        note.textContent = (result.formula ? (S.lang === 'ar' ? 'المعادلة: ' : 'Formula: ') + result.formula : '') + (result.method ? ' — ' + result.method : '');
        host.appendChild(note);
      }
      if (activeTool === 'installment') {
        var note2 = document.createElement('div');
        note2.className = 'toolnote';
        note2.textContent = S.lang === 'ar'
          ? 'تقدير حسابي على أساس فائدة شهرية متناقصة ثابتة، ولا يشمل الرسوم أو التأمين.'
          : 'Estimate using a fixed monthly reducing-balance rate; fees and insurance are excluded.';
        host.appendChild(note2);
      }
    } catch (e) {
      host.textContent = (S.lang === 'ar' ? 'راجع المدخلات: ' : 'Check inputs: ') + (e && e.message ? e.message : 'Invalid input');
    }
  }
  function initSmartTools() {
    if (!ST) { $('toolbox').textContent = 'Smart Tools engine unavailable'; return; }
    renderToolTabs();
    renderToolForm();
  }

  /* ---------- Language ---------- */
  function applyLang() {
    var ar = S.lang === 'ar';
    document.querySelector('header').setAttribute('data-brand', 'CALC');
    document.documentElement.lang = S.lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    [].forEach.call(document.querySelectorAll('[data-i]'), function (e) { e.textContent = t(e.dataset.i); });
    document.title = t('title');
    [].forEach.call(document.querySelectorAll('.pads button'), function (b) { b.setAttribute('aria-label', keyName(b.dataset.v)); });
    $('set').setAttribute('aria-label', t('settings'));
    $('historyShortcut').setAttribute('aria-label', t('history'));
    $('toolsShortcut').setAttribute('aria-label', t('tools'));
    $('modeMenuList').setAttribute('aria-label', t('modesLabel'));
    $('settingsClose').setAttribute('aria-label', t('close'));
    $('graphCanvas').setAttribute('aria-label', t('graphCanvasLabel'));
    $('mic').setAttribute('aria-label', t('mic'));
    $('speak').setAttribute('aria-label', ar ? 'اقرأ النتيجة صوتيًا' : 'Speak result aloud');
    $('swap').setAttribute('aria-label', t('swap'));
    $('vA').setAttribute('aria-label', t('sourceValue'));
    $('uA').setAttribute('aria-label', t('sourceUnit'));
    $('vB').setAttribute('aria-label', t('convertedValue'));
    $('uB').setAttribute('aria-label', t('targetUnit'));
    if ($('histSearch')) $('histSearch').placeholder = t('historySearchPlaceholder');
    applyTheme();
    applyVoiceControls();
    updateModeMenu();
    updateAngleAccessibility();
    labels();
    renderToolTabs();
    renderToolForm();
    if (document.body.dataset.mode === 'history') renderHistory();
    if (document.body.dataset.mode === 'graph' && graphStudio) graphStudio.draw();
    if (!$('sheet').hidden) buildSettings();
  }

  /* ---------- Local JSON Backup & Restore ---------- */
  function exportBackupJson() {
    var payload = {
      app: 'CALC',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      memory: memoryValue,
      history: historyItems,
      settings: {
        theme: S.theme,
        skin: S.skin,
        accent: S.accent,
        font: S.font,
        shape: S.shape,
        density: S.density,
        motion: S.motion,
        fontSize: S.fontSize,
        finish: S.finish,
        haptics: S.haptics,
        sound: S.sound,
        voiceControls: S.voiceControls,
        lang: S.lang
      }
    };
    try {
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'calc-backup.json';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      toast(t('backupSaved'));
    } catch (e) {
      copyText(JSON.stringify(payload));
    }
  }

  function importBackupJson(rawText) {
    try {
      if (!rawText || rawText.length > 2 * 1024 * 1024) throw new Error('Backup too large');
      var data = JSON.parse(rawText);
      if (!data || data.app !== 'CALC' || data.schemaVersion !== 1 || !Array.isArray(data.history)) {
        throw new Error('Invalid schema');
      }
      historyItems = data.history.slice(0, 150).filter(function (it) {
        return it && typeof it.expression === 'string' && typeof it.result === 'string';
      }).map(function (it) {
        return {
          expression: it.expression.slice(0, 300),
          result: it.result.slice(0, 120),
          at: Number.isFinite(Number(it.at)) ? Number(it.at) : Date.now(),
          pinned: !!it.pinned,
          note: typeof it.note === 'string' ? it.note.slice(0, 60) : ''
        };
      });
      saveHistory();
      if (Number.isFinite(Number(data.memory))) {
        memoryValue = Number(data.memory);
        ls('calcMemoryV1', String(memoryValue));
        updateMemoryUI();
      }
      if (data.settings && typeof data.settings === 'object') {
        var st = data.settings;
        if (['system', 'light', 'dark'].indexOf(st.theme) >= 0) { S.theme = st.theme; ls('calcTheme', st.theme); }
        if (['calc', 'iphone', 'samsung'].indexOf(st.skin) >= 0) { S.skin = st.skin; ls('calcSkin', st.skin); }
        if (PAL[st.accent]) { S.accent = st.accent; ls('calcAccent', st.accent); }
        if (Number.isInteger(st.font) && st.font >= 0 && st.font < FONTS.length) { S.font = st.font; ls('calcFont', st.font); }
        if (['soft', 'balanced', 'round'].indexOf(st.shape) >= 0) { S.shape = st.shape; ls('calcShape', st.shape); }
        if (['comfortable', 'compact'].indexOf(st.density) >= 0) { S.density = st.density; ls('calcDensity', st.density); }
        if (typeof st.motion === 'boolean') { S.motion = st.motion; ls('calcMotion', st.motion ? 'on' : 'off'); }
        if (['small', 'normal', 'large'].indexOf(st.fontSize) >= 0) { S.fontSize = st.fontSize; ls('calcFontSize', st.fontSize); }
        if (['normal', 'matte', 'gloss'].indexOf(st.finish) >= 0) { S.finish = st.finish; ls('calcFinish', st.finish); }
        if (typeof st.haptics === 'boolean') { S.haptics = st.haptics; ls('calcHaptics', st.haptics ? 'on' : 'off'); }
        if (typeof st.sound === 'boolean') { S.sound = st.sound; ls('calcSound', st.sound ? 'on' : 'off'); }
        if (typeof st.voiceControls === 'boolean') { S.voiceControls = st.voiceControls; ls('calcVoiceControls', st.voiceControls ? 'on' : 'off'); }
        if (['ar', 'en'].indexOf(st.lang) >= 0) { S.lang = st.lang; ls('calcLang', st.lang); }
      }
      applyLang();
      renderHistory();
      toast(t('backupRestored'));
    } catch (e) {
      toast(t('backupInvalid'), 3500);
    }
  }

  if ($('backupExport')) $('backupExport').addEventListener('click', exportBackupJson);
  if ($('backupImport') && $('backupFile')) {
    $('backupImport').addEventListener('click', function () { $('backupFile').click(); });
    $('backupFile').addEventListener('change', function () {
      var file = this.files && this.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { importBackupJson(String(reader.result || '')); };
      reader.onerror = function () { toast(t('backupInvalid'), 3500); };
      reader.readAsText(file);
      this.value = '';
    });
  }

  /* ---------- Init ---------- */
  S.lang = ls('calcLang') || ((navigator.language || 'en').slice(0, 2) === 'ar' ? 'ar' : 'en');
  S.theme = ['system', 'light', 'dark'].indexOf(ls('calcTheme')) >= 0 ? ls('calcTheme') : 'system';
  S.skin = ['calc', 'iphone', 'samsung'].indexOf(ls('calcSkin')) >= 0 ? ls('calcSkin') : 'calc';
  S.accent = PAL[ls('calcAccent')] ? ls('calcAccent') : 'default';
  S.font = Math.min(FONTS.length - 1, Math.max(0, parseInt(ls('calcFont'), 10) || 0));
  S.shape = ['soft', 'balanced', 'round'].indexOf(ls('calcShape')) >= 0 ? ls('calcShape') : 'balanced';
  S.density = ls('calcDensity') === 'compact' ? 'compact' : 'comfortable';
  S.motion = ls('calcMotion') !== 'off';
  S.fontSize = ['small', 'normal', 'large'].indexOf(ls('calcFontSize')) >= 0 ? ls('calcFontSize') : 'normal';

  $('set').innerHTML = IC.gear;
  $('mic').innerHTML = IC.mic;

  if (window.CalcGraphStudio) {
    graphStudio = window.CalcGraphStudio.create({
      getLang: function () { return S.lang; },
      getDeg: function () { return S.deg; },
      onToggleDeg: toggleAngleMode
    });
  }

  setCat(0);
  initSmartTools();
  updateMemoryUI();
  applyLang();
  applyVoiceControls();
  updateModeMenu();
  renderHistory();
  render();
})();
