(function (root) {
  'use strict';

  var DARK_PALETTE = ['#2DD4BF', '#FB923C', '#60A5FA', '#F472B6', '#A3E635'];
  var LIGHT_PALETTE = ['#0D9488', '#C2410C', '#1D4ED8', '#BE185D', '#4D7C0F'];
  var PRESETS = [
    { label: 'x²', expr: 'x^2' },
    { label: 'sin(x)', expr: 'sin(x)' },
    { label: 'cos(x)', expr: 'cos(x)' },
    { label: 'tan(x)', expr: 'tan(x)' },
    { label: '1/x', expr: '1/x' },
    { label: '√x', expr: '√x' },
    { label: '|x|', expr: '|x|' },
    { label: 'e⁻ˣ²', expr: 'exp(-x^2)' },
    { label: 'log(x)', expr: 'log(x)' }
  ];

  function createGraphStudio(opts) {
    var getLang = opts.getLang;
    var getDeg = opts.getDeg;
    var onToggleDeg = opts.onToggleDeg;
    var engine = root.CalcGraphEngine;

    var el = {
      canvas: document.getElementById('graphCanvas'),
      wrap: document.querySelector('.graph-canvas-wrap'),
      form: document.getElementById('graphForm'),
      expr: document.getElementById('graphExpr'),
      xMin: document.getElementById('graphXMin'),
      xMax: document.getElementById('graphXMax'),
      yMin: document.getElementById('graphYMin'),
      yMax: document.getElementById('graphYMax'),
      angle: document.getElementById('graphAngle'),
      legend: document.getElementById('graphLegend'),
      status: document.getElementById('graphStatus'),
      roots: document.getElementById('graphRoots'),
      tooltip: document.getElementById('graphTooltip'),
      presets: document.getElementById('graphPresets'),
      zoomIn: document.getElementById('graphZoomIn'),
      zoomOut: document.getElementById('graphZoomOut'),
      reset: document.getElementById('graphReset'),
      toggleRoots: document.getElementById('graphToggleRoots'),
      toggleDeriv: document.getElementById('graphToggleDeriv'),
      toggleTrace: document.getElementById('graphToggleTrace'),
      exportBtn: document.getElementById('graphExport')
    };

    if (!el.canvas || !el.wrap) return null;

    var state = {
      hidden: {},
      showRoots: true,
      showDeriv: false,
      traceMode: false,
      lastSeries: [],
      lastErrors: [],
      lastBounds: { xMin: -10, xMax: 10, yMin: -10, yMax: 10 },
      lastRoots: [],
      hoverX: null,
      dragging: false,
      dragStart: null,
      pinchStart: null,
      rafId: 0
    };

    function isAr() { return getLang() === 'ar'; }
    function isLightTheme() {
      var t = document.body.dataset.t;
      return t === 'light' || t === 'white';
    }

    function seriesColors() {
      var base = isLightTheme() ? LIGHT_PALETTE.slice() : DARK_PALETTE.slice();
      var accent = getComputedStyle(document.body).getPropertyValue('--ac').trim();
      if (accent && /^#[0-9a-f]{3,8}$/i.test(accent)) {
        var upper = accent.toUpperCase();
        if (upper !== '#000000' && upper !== '#FFFFFF') base[0] = accent;
      }
      return base;
    }

    function fmtNum(v, maxDigits) {
      if (!Number.isFinite(v)) return '—';
      if (Math.abs(v) < 1e-10) return '0';
      var abs = Math.abs(v);
      if (abs >= 1e6 || abs < 1e-3) return v.toExponential(2);
      return Number(v.toPrecision(maxDigits || 4)).toString();
    }

    function fmtTick(v) {
      if (!Number.isFinite(v) || Math.abs(v) < 1e-10) return '0';
      var abs = Math.abs(v);
      if (abs >= 1e5 || abs < 1e-3) return v.toExponential(1).replace(/\.0e/, 'e');
      return Number(v.toPrecision(5)).toString();
    }

    function readBoundsInput() {
      var rawXMin = el.xMin.value.trim();
      var rawXMax = el.xMax.value.trim();
      if (rawXMin === '' || rawXMax === '') {
        throw new Error(isAr() ? 'أدخل حدود X (الأدنى والأقصى)' : 'Enter both X min and X max');
      }
      var xMin = Number(rawXMin);
      var xMax = Number(rawXMax);
      if (!Number.isFinite(xMin) || !Number.isFinite(xMax) || xMin >= xMax) {
        throw new Error(isAr() ? 'نطاق X غير صالح' : 'Invalid X range');
      }
      var rawYMin = el.yMin.value.trim();
      var rawYMax = el.yMax.value.trim();
      var manualY = rawYMin !== '' || rawYMax !== '';
      var yMin = rawYMin === '' ? null : Number(rawYMin);
      var yMax = rawYMax === '' ? null : Number(rawYMax);
      if (rawYMin !== '' && !Number.isFinite(yMin)) throw new Error(isAr() ? 'قيمة Y الأدنى غير صالحة' : 'Invalid Y min');
      if (rawYMax !== '' && !Number.isFinite(yMax)) throw new Error(isAr() ? 'قيمة Y الأقصى غير صالحة' : 'Invalid Y max');
      if (yMin !== null && yMax !== null && yMin >= yMax) {
        throw new Error(isAr() ? 'نطاق Y غير صالح' : 'Invalid Y range');
      }
      return { xMin: xMin, xMax: xMax, yMin: yMin, yMax: yMax, manualY: manualY };
    }

    function setBoundsInputs(xMin, xMax, yMin, yMax) {
      el.xMin.value = Number(xMin.toPrecision(6)).toString();
      el.xMax.value = Number(xMax.toPrecision(6)).toString();
      el.yMin.value = yMin === null ? '' : Number(yMin.toPrecision(6)).toString();
      el.yMax.value = yMax === null ? '' : Number(yMax.toPrecision(6)).toString();
    }

    function setStatus(message, isError) {
      if (!el.status) return;
      el.status.textContent = message;
      el.status.classList.toggle('is-error', !!isError);
    }

    function renderLegend(colors) {
      if (!el.legend) return;
      el.legend.innerHTML = '';

      state.lastSeries.forEach(function (series, idx) {
        var key = series.inputIndex + ':' + series.expression;
        var hidden = !!state.hidden[key];
        var item = document.createElement('button');
        item.type = 'button';
        item.className = 'graph-legend-item' + (hidden ? ' is-hidden' : '');
        item.setAttribute('aria-pressed', hidden ? 'false' : 'true');
        item.title = isAr() ? 'إخفاء / إظهار الدالة' : 'Toggle function visibility';
        var swatch = document.createElement('i');
        swatch.className = 'graph-legend-swatch';
        swatch.style.background = colors[idx % colors.length];
        var label = document.createElement('span');
        label.dir = 'ltr';
        label.textContent = series.expression;
        item.appendChild(swatch);
        item.appendChild(label);
        item.addEventListener('click', function () {
          state.hidden[key] = !state.hidden[key];
          paint();
          renderLegend(colors);
        });
        el.legend.appendChild(item);
      });

      state.lastErrors.forEach(function (err) {
        var badge = document.createElement('span');
        badge.className = 'graph-legend-item is-error';
        badge.dir = 'ltr';
        badge.textContent = '⚠ ' + err.expression;
        badge.title = err.message;
        el.legend.appendChild(badge);
      });
    }

    function renderRootsPanel(colors) {
      if (!el.roots) return;
      el.roots.innerHTML = '';
      if (!state.showRoots || !state.lastRoots.length) {
        el.roots.hidden = true;
        return;
      }
      el.roots.hidden = false;
      var heading = document.createElement('span');
      heading.className = 'graph-roots-label';
      heading.textContent = isAr() ? 'الجذور المرصودة:' : 'Detected roots:';
      el.roots.appendChild(heading);

      state.lastRoots.slice(0, 12).forEach(function (item) {
        var chip = document.createElement('span');
        chip.className = 'graph-root-chip';
        chip.dir = 'ltr';
        var dot = document.createElement('i');
        dot.style.background = colors[item.seriesIdx % colors.length];
        chip.appendChild(dot);
        chip.appendChild(document.createTextNode('x ≈ ' + fmtNum(item.x, 4)));
        el.roots.appendChild(chip);
      });
    }

    function updateTooltip(pad, pw, ph, bounds, colors) {
      if (!el.tooltip) return;
      if (state.hoverX === null || !state.lastSeries.length) {
        el.tooltip.hidden = true;
        return;
      }
      var x = state.hoverX;
      var rows = [];
      state.lastSeries.forEach(function (series, idx) {
        var key = series.inputIndex + ':' + series.expression;
        if (state.hidden[key]) return;
        var y = series.evaluate(x);
        rows.push({
          expr: series.expression,
          y: y,
          color: colors[idx % colors.length]
        });
      });
      if (!rows.length) {
        el.tooltip.hidden = true;
        return;
      }

      el.tooltip.innerHTML = '';
      var xRow = document.createElement('div');
      xRow.className = 'graph-tooltip-x';
      xRow.textContent = 'x = ' + fmtNum(x, 5) + '  ·  ' + (getDeg() ? 'DEG' : 'RAD');
      el.tooltip.appendChild(xRow);

      rows.forEach(function (row) {
        var line = document.createElement('div');
        line.className = 'graph-tooltip-row';
        var sw = document.createElement('i');
        sw.style.background = row.color;
        var name = document.createElement('span');
        name.textContent = row.expr;
        var val = document.createElement('strong');
        val.textContent = row.y === null ? (isAr() ? 'غير معرّفة' : 'undef') : fmtNum(row.y, 5);
        line.appendChild(sw);
        line.appendChild(name);
        line.appendChild(val);
        el.tooltip.appendChild(line);
      });

      el.tooltip.hidden = false;
      var pxX = pad.l + (x - bounds.xMin) / (bounds.xMax - bounds.xMin) * pw;
      var rectWidth = el.wrap.clientWidth || 300;
      var flipLeft = pxX > rectWidth * 0.58;
      el.tooltip.style.left = flipLeft ? 'auto' : Math.min(rectWidth - 150, Math.max(10, pxX + 12)) + 'px';
      el.tooltip.style.right = flipLeft ? Math.min(rectWidth - 150, Math.max(10, rectWidth - pxX + 12)) + 'px' : 'auto';
    }

    function paint() {
      if (document.body.dataset.mode !== 'graph') return;
      var rect = el.wrap.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;

      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.canvas.width = Math.round(rect.width * dpr);
      el.canvas.height = Math.round(rect.height * dpr);
      var ctx = el.canvas.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Force LTR on canvas so negative axis ticks never flip in Arabic RTL mode.
      ctx.direction = 'ltr';

      var width = rect.width;
      var height = rect.height;
      var cs = getComputedStyle(document.body);
      var surface = cs.getPropertyValue('--graph-bg').trim() || cs.getPropertyValue('--sur').trim() || '#141A22';
      var gridColor = cs.getPropertyValue('--graph-grid').trim() || cs.getPropertyValue('--line').trim() || '#2A3443';
      var axisColor = cs.getPropertyValue('--graph-axis').trim() || cs.getPropertyValue('--mut').trim() || '#94A3B8';
      var ink = cs.getPropertyValue('--tx').trim() || '#F1F5F9';
      var colors = seriesColors();

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = surface;
      ctx.fillRect(0, 0, width, height);

      var bounds = state.lastBounds;
      var xMin = bounds.xMin;
      var xMax = bounds.xMax;
      var yMin = bounds.yMin;
      var yMax = bounds.yMax;
      var xSpan = xMax - xMin;
      var ySpan = yMax - yMin;

      var pad = { l: 50, r: 16, t: 16, b: 30 };
      var pw = width - pad.l - pad.r;
      var ph = height - pad.t - pad.b;

      function px(x) { return pad.l + (x - xMin) / xSpan * pw; }
      function py(y) { return pad.t + (yMax - y) / ySpan * ph; }

      var xTicks = engine.niceTicks(xMin, xMax, Math.max(4, Math.floor(pw / 68)));
      var yTicks = engine.niceTicks(yMin, yMax, Math.max(4, Math.floor(ph / 48)));

      // Grid lines
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      xTicks.forEach(function (xv) {
        var x = Math.round(px(xv)) + 0.5;
        ctx.moveTo(x, pad.t);
        ctx.lineTo(x, pad.t + ph);
      });
      yTicks.forEach(function (yv) {
        var y = Math.round(py(yv)) + 0.5;
        ctx.moveTo(pad.l, y);
        ctx.lineTo(pad.l + pw, y);
      });
      ctx.stroke();

      // Plot border
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.strokeRect(Math.round(pad.l) + 0.5, Math.round(pad.t) + 0.5, Math.round(pw) - 1, Math.round(ph) - 1);

      // Tick labels
      ctx.fillStyle = axisColor;
      ctx.font = '500 11px "IBM Plex Sans Arabic", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      xTicks.forEach(function (xv) {
        var x = px(xv);
        if (x < pad.l + 10 || x > pad.l + pw - 10) return;
        ctx.fillText(fmtTick(xv), x, pad.t + ph + 7);
      });
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      yTicks.forEach(function (yv) {
        var y = py(yv);
        if (y < pad.t + 6 || y > pad.t + ph - 6) return;
        ctx.fillText(fmtTick(yv), pad.l - 7, y);
      });

      // Clip plot region for axes, curves, markers, and crosshair
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad.l, pad.t, pw, ph);
      ctx.clip();

      // Principal axes (x=0, y=0)
      ctx.strokeStyle = axisColor;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      if (xMin <= 0 && xMax >= 0) {
        var x0 = Math.round(px(0)) + 0.5;
        ctx.moveTo(x0, pad.t);
        ctx.lineTo(x0, pad.t + ph);
      }
      if (yMin <= 0 && yMax >= 0) {
        var y0 = Math.round(py(0)) + 0.5;
        ctx.moveTo(pad.l, y0);
        ctx.lineTo(pad.l + pw, y0);
      }
      ctx.stroke();

      // Curves with smooth edge clamping & pole/discontinuity breaks
      var clipTop = yMax + ySpan * 4;
      var clipBottom = yMin - ySpan * 4;

      state.lastSeries.forEach(function (series, idx) {
        var key = series.inputIndex + ':' + series.expression;
        if (state.hidden[key]) return;
        ctx.strokeStyle = colors[idx % colors.length];
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();

        var started = false;
        var prev = null;
        var pts = series.points;

        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          if (!p || !Number.isFinite(p.y)) {
            started = false;
            prev = null;
            continue;
          }

          if (prev && engine.isDiscontinuityJump(series.evaluate, prev, p, ySpan)) {
            started = false;
            prev = null;
          }

          var clampedY = Math.max(clipBottom, Math.min(clipTop, p.y));
          var cx = px(p.x);
          var cy = py(clampedY);

          if (!started) {
            ctx.moveTo(cx, cy);
            started = true;
          } else {
            ctx.lineTo(cx, cy);
          }
          prev = p;
        }
        ctx.stroke();
      });

      // Optional numerical derivative overlay f'(x) (dashed)
      if (state.showDeriv && typeof engine.derivativeAt === 'function') {
        var dSteps = Math.max(200, Math.min(500, Math.round(pw)));
        state.lastSeries.forEach(function (series, idx) {
          var key = series.inputIndex + ':' + series.expression;
          if (state.hidden[key] || !series.usesX) return;
          ctx.strokeStyle = colors[idx % colors.length];
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = 0.72;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          var dStarted = false;
          var dPrev = null;
          for (var di = 0; di <= dSteps; di++) {
            var dx = xMin + xSpan * di / dSteps;
            var dy = engine.derivativeAt(series.evaluate, dx);
            if (dy === null || !Number.isFinite(dy)) { dStarted = false; dPrev = null; continue; }
            if (dPrev !== null && Math.abs(dy - dPrev) > ySpan * 2.2) { dStarted = false; }
            var clampedD = Math.max(clipBottom, Math.min(clipTop, dy));
            if (!dStarted) { ctx.moveTo(px(dx), py(clampedD)); dStarted = true; }
            else ctx.lineTo(px(dx), py(clampedD));
            dPrev = dy;
          }
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.globalAlpha = 1;
        });
      }

      // Root markers
      if (state.showRoots && state.lastRoots.length) {
        state.lastRoots.forEach(function (rt) {
          var rx = px(rt.x);
          var ry = py(0);
          if (ry < pad.t - 6 || ry > pad.t + ph + 6) return;
          ctx.beginPath();
          ctx.arc(rx, ry, 5, 0, Math.PI * 2);
          ctx.fillStyle = surface;
          ctx.fill();
          ctx.lineWidth = 2.2;
          ctx.strokeStyle = colors[rt.seriesIdx % colors.length];
          ctx.stroke();
        });
      }

      // Interactive hover / trace crosshair
      if (state.hoverX !== null && state.hoverX >= xMin && state.hoverX <= xMax) {
        var hx = px(state.hoverX);
        ctx.strokeStyle = axisColor;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(hx, pad.t);
        ctx.lineTo(hx, pad.t + ph);
        ctx.stroke();
        ctx.setLineDash([]);

        state.lastSeries.forEach(function (series, idx) {
          var key = series.inputIndex + ':' + series.expression;
          if (state.hidden[key]) return;
          var hy = series.evaluate(state.hoverX);
          if (hy === null || hy < yMin - ySpan || hy > yMax + ySpan) return;
          var pyHy = py(hy);
          ctx.beginPath();
          ctx.arc(hx, pyHy, 5, 0, Math.PI * 2);
          ctx.fillStyle = colors[idx % colors.length];
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = ink;
          ctx.stroke();
        });
      }

      ctx.restore();
      updateTooltip(pad, pw, ph, bounds, colors);
    }

    function draw() {
      if (document.body.dataset.mode !== 'graph') return;
      var rect = el.wrap.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;

      var colors = seriesColors();
      try {
        var input = readBoundsInput();
        var sampleCount = Math.max(400, Math.min(1400, Math.round(rect.width * 2)));
        var detailed = engine.sampleManyDetailed(el.expr.value, {
          xMin: input.xMin,
          xMax: input.xMax,
          degrees: getDeg(),
          points: sampleCount,
          allowConstant: true
        });

        var autoY = engine.computeAutoYRange(detailed.series);
        var yMin = input.yMin !== null ? input.yMin : autoY.yMin;
        var yMax = input.yMax !== null ? input.yMax : autoY.yMax;
        if (yMin >= yMax) throw new Error(isAr() ? 'نطاق Y غير صالح' : 'Invalid Y range');

        state.lastSeries = detailed.series;
        state.lastErrors = detailed.errors;
        state.lastBounds = { xMin: input.xMin, xMax: input.xMax, yMin: yMin, yMax: yMax };

        // Detect roots for each valid curve
        var detectedRoots = [];
        if (state.showRoots) {
          detailed.series.forEach(function (series, idx) {
            var key = series.inputIndex + ':' + series.expression;
            if (state.hidden[key] || !series.usesX) return;
            try {
              var found = engine.findRoots(series.expression, {
                xMin: input.xMin,
                xMax: input.xMax,
                degrees: getDeg(),
                points: 900
              });
              found.roots.forEach(function (r) {
                detectedRoots.push({ x: r.x, y: r.y, seriesIdx: idx, expr: series.expression });
              });
            } catch (e) { /* Ignore root failures for curves without clean crossings */ }
          });
        }
        state.lastRoots = detectedRoots;

        paint();
        renderLegend(colors);
        renderRootsPanel(colors);

        var totalSamples = detailed.series.reduce(function (n, s) { return n + s.validCount; }, 0);
        var statusText = (isAr() ? 'تم رسم ' : 'Plotted ') +
          detailed.series.length + (isAr() ? ' دالة' : (detailed.series.length === 1 ? ' function' : ' functions')) +
          ' · ' + totalSamples + (isAr() ? ' نقطة' : ' samples');
        if (detailed.errors.length) {
          statusText += ' · ' + detailed.errors.length + (isAr() ? ' تعبير غير صالح' : ' invalid');
        }
        if (state.showDeriv && typeof engine.integrate === 'function') {
          var firstVis = detailed.series.find(function (s) { return !state.hidden[s.inputIndex + ':' + s.expression]; });
          if (firstVis) {
            var area = engine.integrate(firstVis.expression, { xMin: input.xMin, xMax: input.xMax, degrees: getDeg(), steps: 400 });
            if (area !== null) {
              statusText += ' · ∫(' + firstVis.expression + ') ≈ ' + fmtNum(area, 4);
            }
          }
        }
        setStatus(statusText, detailed.errors.length > 0 && !detailed.series.length);
        el.canvas.setAttribute('aria-label',
          detailed.series.map(function (r) { return r.expression; }).join(', ') +
          (isAr() ? ' مرسومة على المحاور' : ' plotted on axes'));
      } catch (error) {
        state.lastSeries = [];
        state.lastErrors = [];
        state.lastRoots = [];
        state.hoverX = null;
        if (el.legend) el.legend.innerHTML = '';
        if (el.roots) { el.roots.innerHTML = ''; el.roots.hidden = true; }
        if (el.tooltip) el.tooltip.hidden = true;

        var msg = (error && error.message) ? error.message : (isAr() ? 'تعذر رسم الدالة' : 'Could not plot function');
        setStatus(msg, true);

        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        el.canvas.width = Math.round(rect.width * dpr);
        el.canvas.height = Math.round(rect.height * dpr);
        var ctx = el.canvas.getContext('2d');
        if (ctx) {
          var cs = getComputedStyle(document.body);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.fillStyle = cs.getPropertyValue('--graph-bg').trim() || cs.getPropertyValue('--sur').trim() || '#141A22';
          ctx.fillRect(0, 0, rect.width, rect.height);
          ctx.fillStyle = cs.getPropertyValue('--mut').trim() || '#94A3B8';
          ctx.font = '500 13px "IBM Plex Sans Arabic", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(msg, rect.width / 2, rect.height / 2);
        }
      }
    }

    function scheduleDraw() {
      if (state.rafId) return;
      state.rafId = requestAnimationFrame(function () {
        state.rafId = 0;
        draw();
      });
    }

    function zoomBy(factor, centerX, centerY) {
      var b = state.lastBounds;
      var cx = centerX !== undefined ? centerX : (b.xMin + b.xMax) / 2;
      var cy = centerY !== undefined ? centerY : (b.yMin + b.yMax) / 2;
      var nxMin = cx - (cx - b.xMin) * factor;
      var nxMax = cx + (b.xMax - cx) * factor;
      if (nxMax - nxMin < 1e-4 || nxMax - nxMin > 1e8) return;
      var hasManualY = el.yMin.value.trim() !== '' || el.yMax.value.trim() !== '';
      var nyMin = hasManualY ? cy - (cy - b.yMin) * factor : null;
      var nyMax = hasManualY ? cy + (b.yMax - cy) * factor : null;
      setBoundsInputs(nxMin, nxMax, nyMin, nyMax);
      scheduleDraw();
    }

    function pointerToMath(clientX, clientY) {
      var rect = el.canvas.getBoundingClientRect();
      var pad = { l: 50, r: 16, t: 16, b: 30 };
      var pw = rect.width - pad.l - pad.r;
      var ph = rect.height - pad.t - pad.b;
      var lx = clientX - rect.left;
      var ly = clientY - rect.top;
      if (pw <= 0 || ph <= 0) return null;
      var b = state.lastBounds;
      return {
        x: b.xMin + ((lx - pad.l) / pw) * (b.xMax - b.xMin),
        y: b.yMax - ((ly - pad.t) / ph) * (b.yMax - b.yMin),
        inside: lx >= pad.l && lx <= pad.l + pw && ly >= pad.t && ly <= pad.t + ph,
        pw: pw,
        ph: ph
      };
    }

    function buildPresets() {
      if (!el.presets) return;
      el.presets.innerHTML = '';
      PRESETS.forEach(function (preset) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'graph-preset-chip';
        btn.dir = 'ltr';
        btn.textContent = preset.label;
        btn.addEventListener('click', function () {
          var lines = el.expr.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
          var existingIdx = lines.indexOf(preset.expr);
          if (existingIdx >= 0) {
            lines.splice(existingIdx, 1);
          } else if (lines.length < 5) {
            lines.push(preset.expr);
          } else {
            lines[lines.length - 1] = preset.expr;
          }
          el.expr.value = lines.length ? lines.join('\n') : preset.expr;
          draw();
        });
        el.presets.appendChild(btn);
      });
    }

    // Event bindings
    if (el.form) el.form.addEventListener('submit', function (e) { e.preventDefault(); draw(); });
    if (el.angle) {
      el.angle.addEventListener('click', function () {
        if (onToggleDeg) onToggleDeg();
        draw();
      });
    }
    if (el.zoomIn) el.zoomIn.addEventListener('click', function () { zoomBy(0.65); });
    if (el.zoomOut) el.zoomOut.addEventListener('click', function () { zoomBy(1.5); });
    if (el.reset) {
      el.reset.addEventListener('click', function () {
        setBoundsInputs(-10, 10, null, null);
        state.hidden = {};
        state.hoverX = null;
        draw();
      });
    }
    if (el.toggleRoots) {
      el.toggleRoots.addEventListener('click', function () {
        state.showRoots = !state.showRoots;
        el.toggleRoots.classList.toggle('is-active', state.showRoots);
        el.toggleRoots.setAttribute('aria-pressed', state.showRoots ? 'true' : 'false');
        draw();
      });
    }
    if (el.toggleDeriv) {
      el.toggleDeriv.addEventListener('click', function () {
        state.showDeriv = !state.showDeriv;
        el.toggleDeriv.classList.toggle('is-active', state.showDeriv);
        el.toggleDeriv.setAttribute('aria-pressed', state.showDeriv ? 'true' : 'false');
        draw();
      });
    }
    if (el.toggleTrace) {
      el.toggleTrace.addEventListener('click', function () {
        state.traceMode = !state.traceMode;
        el.toggleTrace.classList.toggle('is-active', state.traceMode);
        el.toggleTrace.setAttribute('aria-pressed', state.traceMode ? 'true' : 'false');
        el.canvas.classList.toggle('is-trace', state.traceMode);
        if (!state.traceMode) { state.hoverX = null; paint(); }
      });
    }
    if (el.exportBtn) {
      el.exportBtn.addEventListener('click', function () {
        try {
          var link = document.createElement('a');
          link.download = 'calc-graph.png';
          link.href = el.canvas.toDataURL('image/png');
          link.click();
        } catch (e) {
          setStatus(isAr() ? 'تعذر تصدير الصورة' : 'Could not export image', true);
        }
      });
    }

    // Mouse / Touch pan & trace crosshair
    el.canvas.addEventListener('pointerdown', function (e) {
      if (!e.isPrimary) return;
      var pt = pointerToMath(e.clientX, e.clientY);
      if (!pt || !pt.inside) return;
      el.canvas.setPointerCapture(e.pointerId);
      if (state.traceMode) {
        state.hoverX = pt.x;
        paint();
        return;
      }
      state.dragging = true;
      state.dragStart = {
        clientX: e.clientX,
        clientY: e.clientY,
        bounds: Object.assign({}, state.lastBounds),
        pw: pt.pw,
        ph: pt.ph
      };
    });

    el.canvas.addEventListener('pointermove', function (e) {
      var pt = pointerToMath(e.clientX, e.clientY);
      if (state.traceMode && pt && pt.inside) {
        state.hoverX = pt.x;
        paint();
        return;
      }
      if (state.dragging && state.dragStart) {
        var ds = state.dragStart;
        var dxRatio = (e.clientX - ds.clientX) / ds.pw;
        var dyRatio = (e.clientY - ds.clientY) / ds.ph;
        var xSpan = ds.bounds.xMax - ds.bounds.xMin;
        var ySpan = ds.bounds.yMax - ds.bounds.yMin;
        var hasManualY = el.yMin.value.trim() !== '' || el.yMax.value.trim() !== '';
        var nxMin = ds.bounds.xMin - dxRatio * xSpan;
        var nxMax = ds.bounds.xMax - dxRatio * xSpan;
        var nyMin = hasManualY ? ds.bounds.yMin + dyRatio * ySpan : null;
        var nyMax = hasManualY ? ds.bounds.yMax + dyRatio * ySpan : null;
        setBoundsInputs(nxMin, nxMax, nyMin, nyMax);
        scheduleDraw();
        return;
      }
      if (e.pointerType === 'mouse' && pt && pt.inside) {
        state.hoverX = pt.x;
        paint();
      } else if (state.hoverX !== null && e.pointerType === 'mouse') {
        state.hoverX = null;
        paint();
      }
    });

    function endPointer() {
      state.dragging = false;
      state.dragStart = null;
    }
    el.canvas.addEventListener('pointerup', endPointer);
    el.canvas.addEventListener('pointercancel', endPointer);
    el.canvas.addEventListener('pointerleave', function () {
      if (!state.dragging) {
        state.hoverX = null;
        paint();
      }
    });

    // Wheel zoom centered on cursor
    el.canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      var pt = pointerToMath(e.clientX, e.clientY);
      var factor = e.deltaY > 0 ? 1.18 : 0.85;
      zoomBy(factor, pt ? pt.x : undefined, pt ? pt.y : undefined);
    }, { passive: false });

    // Pinch zoom for touch devices
    el.canvas.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) {
        state.dragging = false;
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        state.pinchStart = { dist: Math.hypot(dx, dy) };
      }
    }, { passive: true });
    el.canvas.addEventListener('touchmove', function (e) {
      if (e.touches.length === 2 && state.pinchStart && state.pinchStart.dist > 10) {
        e.preventDefault();
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        var dist = Math.hypot(dx, dy);
        var ratio = state.pinchStart.dist / Math.max(10, dist);
        if (Math.abs(ratio - 1) > 0.04) {
          zoomBy(Math.max(0.7, Math.min(1.4, ratio)));
          state.pinchStart.dist = dist;
        }
      }
    }, { passive: false });
    el.canvas.addEventListener('touchend', function (e) {
      if (e.touches.length < 2) state.pinchStart = null;
    });

    // Observe container resize automatically
    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(function () {
        if (document.body.dataset.mode === 'graph') scheduleDraw();
      });
      ro.observe(el.wrap);
    } else {
      window.addEventListener('resize', function () {
        if (document.body.dataset.mode === 'graph') scheduleDraw();
      });
    }

    buildPresets();

    return {
      draw: draw,
      paint: paint,
      syncAngle: function (deg) {
        if (el.angle) el.angle.textContent = deg ? 'DEG' : 'RAD';
      }
    };
  }

  root.CalcGraphStudio = { create: createGraphStudio };
})(typeof window !== 'undefined' ? window : globalThis);
