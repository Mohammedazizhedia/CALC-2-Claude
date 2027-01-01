(function (root) {
  'use strict';

  function fail(message) {
    throw new Error(message || 'Invalid graph request');
  }

  function stripAssignment(raw) {
    var s = String(raw || '').trim();
    return s.replace(/^(?:y|f\d*\s*\(\s*x\s*\)|g\d*\s*\(\s*x\s*\)|h\d*\s*\(\s*x\s*\))\s*=\s*/i, '').trim();
  }

  function compileFunction(expression, options) {
    options = options || {};
    var evaluator = root.CalcExpressionEngine;
    if (!evaluator) fail('Expression engine unavailable');

    var source = stripAssignment(expression);
    if (!source) fail('Expression is empty');
    if (source.length > 220) fail('Expression is too long');

    var compiled = null;
    if (typeof evaluator.compile === 'function') {
      compiled = evaluator.compile(source, { degrees: options.degrees !== false, allowVars: true });
      if (!options.allowConstant && !compiled.usesX) {
        fail('Function must contain x');
      }
      return {
        source: source,
        usesX: compiled.usesX,
        at: function (x) {
          if (!Number.isFinite(x)) return null;
          try {
            var value = compiled.evaluate(x);
            return Number.isFinite(value) && Math.abs(value) < 1e100 ? value : null;
          } catch (error) {
            return null;
          }
        }
      };
    }

    fail('Expression compiler unavailable');
  }

  function validateRange(options) {
    var rawMin = options.xMin;
    var rawMax = options.xMax;
    var xMin = rawMin === undefined ? -10 : Number(rawMin);
    var xMax = rawMax === undefined ? 10 : Number(rawMax);
    if (rawMin === '' || rawMax === '' || !Number.isFinite(xMin) || !Number.isFinite(xMax) || xMin >= xMax) {
      fail('Invalid X range');
    }
    if (xMax - xMin > 1e9) fail('X range is too wide');
    return { xMin: xMin, xMax: xMax };
  }

  function isDiscontinuityJump(at, prev, curr, estimatedSpan) {
    if (!prev || !curr) return false;
    var dy = Math.abs(curr.y - prev.y);
    if (dy <= estimatedSpan * 0.9) return false;

    // Check midpoint: if midpoint diverges further or is undefined, it's a pole/asymptote.
    var midX = (prev.x + curr.x) / 2;
    var midY = at(midX);
    if (midY === null) return true;
    var minY = Math.min(prev.y, curr.y);
    var maxY = Math.max(prev.y, curr.y);
    if (midY < minY - dy * 0.1 || midY > maxY + dy * 0.1) return true;

    // Opposite signs with a steep jump and midpoint larger in magnitude than endpoints signals a pole.
    if ((prev.y < 0 && curr.y > 0) || (prev.y > 0 && curr.y < 0)) {
      var leftProbe = at(prev.x + (curr.x - prev.x) * 0.25);
      var rightProbe = at(prev.x + (curr.x - prev.x) * 0.75);
      if (leftProbe === null || rightProbe === null) return true;
      if (Math.abs(leftProbe) > Math.abs(prev.y) && Math.abs(rightProbe) > Math.abs(curr.y)) {
        return true;
      }
    }
    return dy > estimatedSpan * 2.5;
  }

  function sample(expression, options) {
    options = options || {};
    var fn = compileFunction(expression, options);
    var range = validateRange(options);
    var xMin = range.xMin;
    var xMax = range.xMax;
    var count = Math.max(100, Math.min(2000, Math.floor(Number(options.points) || 720)));
    var points = [];
    var finiteYs = [];
    var validCount = 0;

    for (var i = 0; i <= count; i++) {
      var x = xMin + (xMax - xMin) * i / count;
      var y = fn.at(x);
      if (y !== null) {
        validCount++;
        finiteYs.push(y);
        points.push({ x: x, y: y });
      } else {
        points.push(null);
      }
    }

    if (!validCount) fail('No valid samples in the selected range');

    return {
      expression: fn.source,
      usesX: fn.usesX,
      xMin: xMin,
      xMax: xMax,
      points: points,
      validCount: validCount,
      evaluate: fn.at
    };
  }

  function splitExpressions(expressions) {
    return String(expressions || '')
      .split(/[\n;]+/)
      .map(function (item) { return item.trim(); })
      .filter(Boolean);
  }

  function sampleMany(expressions, options) {
    var list = splitExpressions(expressions);
    if (!list.length) fail('Enter at least one function');
    if (list.length > 5) fail('A maximum of five functions can be plotted together');
    return list.map(function (expr) { return sample(expr, options); });
  }

  function sampleManyDetailed(expressions, options) {
    var list = splitExpressions(expressions);
    if (!list.length) fail('Enter at least one function');
    if (list.length > 5) fail('A maximum of five functions can be plotted together');

    var series = [];
    var errors = [];
    list.forEach(function (expr, index) {
      try {
        var result = sample(expr, options);
        result.inputIndex = index;
        series.push(result);
      } catch (error) {
        errors.push({
          index: index,
          expression: expr,
          message: error && error.message ? error.message : 'Invalid function'
        });
      }
    });

    if (!series.length && errors.length) {
      fail(errors[0].expression + ': ' + errors[0].message);
    }

    return { series: series, errors: errors };
  }

  function computeAutoYRange(seriesList) {
    var ys = [];
    seriesList.forEach(function (series) {
      series.points.forEach(function (p) {
        if (p && Number.isFinite(p.y)) ys.push(p.y);
      });
    });
    if (!ys.length) return { yMin: -10, yMax: 10 };

    ys.sort(function (a, b) { return a - b; });
    var n = ys.length;
    var q05 = ys[Math.floor((n - 1) * 0.05)];
    var q25 = ys[Math.floor((n - 1) * 0.25)];
    var q75 = ys[Math.floor((n - 1) * 0.75)];
    var q95 = ys[Math.floor((n - 1) * 0.95)];
    var iqr = q75 - q25;

    var low = q05;
    var high = q95;
    // Clamp extreme asymptote tails using IQR when the bulk of data is well-behaved.
    if (iqr > 1e-9) {
      low = Math.max(ys[0], Math.min(q05, q25 - iqr * 2.5));
      high = Math.min(ys[n - 1], Math.max(q95, q75 + iqr * 2.5));
      if (high - low > iqr * 12) {
        low = q25 - iqr * 2.5;
        high = q75 + iqr * 2.5;
      }
    } else if (ys[n - 1] - ys[0] < 1e-9) {
      // Constant function: center around value with comfortable padding.
      var c = ys[0];
      return { yMin: c - 4, yMax: c + 4 };
    } else {
      low = ys[0];
      high = ys[n - 1];
    }

    var span = high - low;
    if (!Number.isFinite(span) || span < 1e-9) {
      return { yMin: low - 4, yMax: high + 4 };
    }

    var pad = span * 0.1;
    var yMin = low - pad;
    var yMax = high + pad;

    // Ensure the x-axis stays visible when the curve is close to 0.
    if (yMin > 0 && yMin < span * 0.35) yMin = -pad * 0.5;
    if (yMax < 0 && -yMax < span * 0.35) yMax = pad * 0.5;

    return { yMin: yMin, yMax: yMax };
  }

  function niceStep(range, targetTicks) {
    if (!Number.isFinite(range) || range <= 0) return 1;
    var rough = range / Math.max(2, targetTicks || 6);
    var mag = Math.pow(10, Math.floor(Math.log10(rough)));
    var norm = rough / mag;
    var mult = norm <= 1.2 ? 1 : norm <= 2.2 ? 2 : norm <= 3.5 ? 2.5 : norm <= 7.5 ? 5 : 10;
    return mult * mag;
  }

  function niceTicks(min, max, targetTicks) {
    if (!Number.isFinite(min) || !Number.isFinite(max) || min >= max) return [];
    var step = niceStep(max - min, targetTicks);
    var start = Math.ceil(min / step - 1e-9) * step;
    var ticks = [];
    var guard = 0;
    for (var v = start; v <= max + step * 1e-9 && guard < 100; v += step, guard++) {
      var clean = Math.abs(v) < step * 1e-9 ? 0 : Number(v.toPrecision(10));
      ticks.push(clean);
    }
    return ticks;
  }

  function findRoots(expression, options) {
    options = options || {};
    var fn = compileFunction(expression, options);
    var range = validateRange(options);
    var xMin = range.xMin;
    var xMax = range.xMax;
    var count = Math.max(100, Math.min(10000, Math.floor(Number(options.points) || 1200)));
    var tolerance = Number(options.tolerance === undefined ? 1e-8 : options.tolerance);
    if (!Number.isFinite(tolerance) || tolerance <= 0 || tolerance > 1e-2) {
      fail('Invalid root tolerance');
    }

    var roots = [];
    var step = (xMax - xMin) / count;
    var samples = new Array(count + 1);
    var finiteYs = [];

    for (var i = 0; i <= count; i++) {
      var sx = xMin + i * step;
      var sy = fn.at(sx);
      samples[i] = sy === null ? null : { x: sx, y: sy };
      if (sy !== null) finiteYs.push(sy);
    }

    finiteYs.sort(function (a, b) { return a - b; });
    var span = finiteYs.length > 1 ? Math.max(1, finiteYs[Math.floor(finiteYs.length * 0.9)] - finiteYs[Math.floor(finiteYs.length * 0.1)]) : 10;

    function add(x, y) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (Math.abs(y) > Math.max(1e-6, tolerance * 100)) return;
      var cleanX = Math.abs(x) < tolerance * 10 ? 0 : x;
      var minDist = Math.max(tolerance * 20, step * 0.15);
      if (roots.every(function (r) { return Math.abs(r.x - cleanX) > minDist; })) {
        roots.push({ x: cleanX, y: Math.abs(y) < tolerance * 10 ? 0 : y });
      }
    }

    for (var idx = 0; idx <= count; idx++) {
      var curr = samples[idx];
      if (!curr) continue;
      if (Math.abs(curr.y) <= tolerance) {
        add(curr.x, curr.y);
      }
      if (idx === 0) continue;
      var prev = samples[idx - 1];
      if (!prev) continue;

      if ((prev.y < 0 && curr.y > 0) || (prev.y > 0 && curr.y < 0)) {
        if (isDiscontinuityJump(fn.at, prev, curr, span)) continue;
        var lo = prev.x;
        var hi = curr.x;
        var flo = prev.y;
        var fhi = curr.y;
        var mid = lo;
        var fmid = null;
        var valid = true;

        for (var j = 0; j < 64 && hi - lo > tolerance; j++) {
          mid = (lo + hi) / 2;
          fmid = fn.at(mid);
          if (fmid === null || Math.abs(fmid) > Math.max(Math.abs(flo), Math.abs(fhi)) * 10 + span) {
            valid = false;
            break;
          }
          if (Math.abs(fmid) <= tolerance) break;
          if ((flo < 0 && fmid > 0) || (flo > 0 && fmid < 0)) {
            hi = mid;
            fhi = fmid;
          } else {
            lo = mid;
            flo = fmid;
          }
        }
        if (valid && fmid !== null && Math.abs(fmid) <= Math.max(1e-5, tolerance * 100)) {
          add(mid, fmid);
        }
      }
    }

    roots.sort(function (a, b) { return a.x - b.x; });
    return {
      expression: fn.source,
      xMin: xMin,
      xMax: xMax,
      roots: roots,
      scannedIntervals: count,
      tolerance: tolerance
    };
  }

  function derivativeAt(fn, x) {
    if (!Number.isFinite(x)) return null;
    var h = Math.max(1e-6, Math.abs(x) * 1e-6);
    var left = fn(x - h);
    var right = fn(x + h);
    if (left === null || right === null) return null;
    var slope = (right - left) / (2 * h);
    return Number.isFinite(slope) && Math.abs(slope) < 1e100 ? slope : null;
  }

  function integrate(expression, options) {
    options = options || {};
    var fn = compileFunction(expression, Object.assign({}, options, { allowConstant: true }));
    var range = validateRange(options);
    var a = range.xMin;
    var b = range.xMax;
    var n = Math.max(40, Math.min(2000, Math.floor(Number(options.steps) || 400)));
    if (n % 2 !== 0) n++;
    var h = (b - a) / n;
    var sum = 0;
    for (var i = 0; i <= n; i++) {
      var x = a + i * h;
      var y = fn.at(x);
      if (y === null || Math.abs(y) > 1e12) return null;
      var weight = (i === 0 || i === n) ? 1 : (i % 2 === 0 ? 2 : 4);
      sum += weight * y;
    }
    var result = (h / 3) * sum;
    return Number.isFinite(result) ? result : null;
  }

  var api = {
    stripAssignment: stripAssignment,
    compileFunction: compileFunction,
    sample: sample,
    sampleMany: sampleMany,
    sampleManyDetailed: sampleManyDetailed,
    computeAutoYRange: computeAutoYRange,
    niceStep: niceStep,
    niceTicks: niceTicks,
    isDiscontinuityJump: isDiscontinuityJump,
    findRoots: findRoots,
    derivativeAt: derivativeAt,
    integrate: integrate
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CalcGraphEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
