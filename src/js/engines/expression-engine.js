(function (root) {
  'use strict';

  var ARABIC_INDIC = '٠١٢٣٤٥٦٧٨٩';
  var EXT_ARABIC_INDIC = '۰۱۲۳۴۵۶۷۸۹';
  var FUNCTIONS = {
    sin: true,
    cos: true,
    tan: true,
    asin: true,
    acos: true,
    atan: true,
    sinh: true,
    cosh: true,
    tanh: true,
    ln: true,
    log: true,
    sqrt: true,
    cbrt: true,
    abs: true,
    exp: true,
    floor: true,
    ceil: true,
    round: true,
    '√': true
  };

  function fail(message) {
    throw new Error(message || 'Invalid expression');
  }

  function normalizeInput(source) {
    var s = String(source == null ? '' : source)
      .replace(/\s+/g, '')
      .replace(/[٠-٩]/g, function (d) { return ARABIC_INDIC.indexOf(d); })
      .replace(/[۰-۹]/g, function (d) { return EXT_ARABIC_INDIC.indexOf(d); })
      .replace(/٬/g, '')
      .replace(/٫/g, '.')
      .replace(/[−–]/g, '-')
      .replace(/[×·]/g, '*')
      .replace(/[÷]/g, '/')
      .replace(/\*\*/g, '^')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3');

    // Convert simple balanced absolute-value bars |expr| into abs(expr).
    if (s.indexOf('|') !== -1) {
      var out = '';
      var open = false;
      for (var i = 0; i < s.length; i++) {
        var ch = s[i];
        if (ch === '|') {
          var prev = i > 0 ? s[i - 1] : '';
          var canClose = open && /[0-9xXπeE)!]/.test(prev);
          if (canClose) {
            out += ')';
            open = false;
          } else {
            out += 'abs(';
            open = true;
          }
        } else {
          out += ch;
        }
      }
      if (open) fail('Unclosed absolute value bar');
      s = out;
    }

    return s;
  }

  function tokenize(source, allowVars) {
    var s = normalizeInput(source);
    var re = allowVars
      ? /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|asin|acos|atan|sinh|cosh|tanh|sqrt|cbrt|floor|ceil|round|sin|cos|tan|abs|exp|ln|log|√|π|[eExX]|[+\-*/^()!%]/gy
      : /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|asin|acos|atan|sinh|cosh|tanh|sqrt|cbrt|floor|ceil|round|sin|cos|tan|abs|exp|ln|log|√|π|e|[+\-*/^()!%]/gy;
    var out = [];
    var m;

    while (re.lastIndex < s.length) {
      m = re.exec(s);
      if (!m) fail('Invalid character in expression');
      var tok = m[0];
      if (allowVars && tok === 'X') tok = 'x';
      if (allowVars && tok === 'E') tok = 'e';
      out.push(tok);
    }

    for (var i = 1; i < out.length; i++) {
      if (/^(?:\d|\.)/.test(out[i - 1]) && /^(?:\d|\.)/.test(out[i])) {
        fail('Malformed number');
      }
    }

    return out;
  }

  function isNumberToken(tok) {
    return tok !== undefined && /^(?:\d|\.)/.test(tok);
  }

  function isFuncToken(tok) {
    return tok !== undefined && Object.prototype.hasOwnProperty.call(FUNCTIONS, tok);
  }

  function startsValue(tok, allowVars) {
    if (tok === undefined) return false;
    return isNumberToken(tok) ||
      tok === 'π' ||
      tok === 'e' ||
      (allowVars && tok === 'x') ||
      tok === '(' ||
      isFuncToken(tok);
  }

  function factorial(n) {
    if (!Number.isInteger(n) || n < 0 || n > 170) {
      fail('Factorial requires an integer from 0 to 170');
    }
    var r = 1;
    for (var i = 2; i <= n; i++) r *= i;
    return r;
  }

  function applyFunc(name, x, degrees) {
    var rad = degrees ? x * Math.PI / 180 : x;
    var toAngle = function (r) { return degrees ? r * 180 / Math.PI : r; };
    switch (name) {
      case 'sin': return Math.sin(rad);
      case 'cos': return Math.cos(rad);
      case 'tan':
        if (Math.abs(Math.cos(rad)) < 1e-12) fail('Undefined tangent');
        return Math.tan(rad);
      case 'asin':
        if (Math.abs(x) > 1) fail('Inverse sine domain error');
        return toAngle(Math.asin(x));
      case 'acos':
        if (Math.abs(x) > 1) fail('Inverse cosine domain error');
        return toAngle(Math.acos(x));
      case 'atan': return toAngle(Math.atan(x));
      case 'sinh': return Math.sinh(x);
      case 'cosh': return Math.cosh(x);
      case 'tanh': return Math.tanh(x);
      case 'ln':
        if (x <= 0) fail('Natural logarithm requires a positive value');
        return Math.log(x);
      case 'log':
        if (x <= 0) fail('Logarithm requires a positive value');
        return Math.log10(x);
      case '√':
      case 'sqrt':
        if (x < 0) fail('Square root requires a non-negative value');
        return Math.sqrt(x);
      case 'cbrt': return Math.cbrt(x);
      case 'abs': return Math.abs(x);
      case 'exp': return Math.exp(x);
      case 'floor': return Math.floor(x);
      case 'ceil': return Math.ceil(x);
      case 'round': return Math.round(x);
    }
    fail('Unknown function');
  }

  function parseAst(source, allowVars) {
    var tokens = tokenize(source, allowVars);
    if (!tokens.length) fail('Expression is empty');
    var p = 0;
    var usesX = false;

    function peek() { return tokens[p]; }
    function take(expected) {
      if (peek() !== expected) fail('Expected ' + expected);
      p++;
      return expected;
    }

    function prefix() {
      var k = peek();
      if (k === undefined) fail('Missing value');
      if (k === '+' || k === '-') {
        p++;
        return { t: 'u', op: k, a: parse(4) };
      }
      if (isNumberToken(k)) {
        p++;
        var n = Number(k);
        if (!Number.isFinite(n)) fail('Invalid number');
        return { t: 'n', v: n };
      }
      if (k === 'π') { p++; return { t: 'n', v: Math.PI }; }
      if (k === 'e') { p++; return { t: 'n', v: Math.E }; }
      if (allowVars && k === 'x') { p++; usesX = true; return { t: 'x' }; }
      if (k === '(') {
        p++;
        var inside = parse(0);
        take(')');
        return inside;
      }
      if (isFuncToken(k)) {
        p++;
        // Allow shorthand √x or √9 without parentheses while keeping strict parens for named functions.
        if (k === '√' && peek() !== '(') {
          var next = peek();
          if (isNumberToken(next) || next === 'π' || next === 'e' || (allowVars && next === 'x')) {
            return { t: 'f', fn: k, a: prefix() };
          }
        }
        take('(');
        var arg = parse(0);
        take(')');
        return { t: 'f', fn: k, a: arg };
      }
      fail('Unexpected token ' + k);
    }

    function parse(min) {
      var left = prefix();
      while (true) {
        var k = peek();
        if (k === '!') {
          if (6 < min) break;
          p++;
          left = { t: 'fact', a: left };
          continue;
        }
        if (k === '%') {
          if (6 < min) break;
          p++;
          left = { t: 'pct', a: left };
          continue;
        }
        var op = k;
        var implicit = false;
        var prec;
        if (k === '+' || k === '-') prec = 1;
        else if (k === '*' || k === '/') prec = 2;
        else if (k === '^') prec = 4;
        else if (startsValue(k, allowVars)) { op = '*'; prec = 2; implicit = true; }
        else break;
        if (prec < min) break;
        if (!implicit) p++;
        var right = parse(op === '^' ? prec : prec + 1);
        left = { t: 'b', op: op, l: left, r: right };
      }
      return left;
    }

    var ast = parse(0);
    if (p !== tokens.length) fail('Unexpected token ' + peek());
    return { ast: ast, usesX: usesX };
  }

  function evalNode(node, x, degrees) {
    var v;
    switch (node.t) {
      case 'n':
        return { value: node.v, percent: false };
      case 'x':
        if (!Number.isFinite(x)) fail('Invalid X value');
        return { value: x, percent: false };
      case 'u':
        v = evalNode(node.a, x, degrees).value;
        return { value: node.op === '-' ? -v : v, percent: false };
      case 'fact':
        v = evalNode(node.a, x, degrees).value;
        return { value: factorial(v), percent: false };
      case 'pct':
        v = evalNode(node.a, x, degrees).value;
        return { value: v / 100, percent: true };
      case 'f':
        v = evalNode(node.a, x, degrees).value;
        var fr = applyFunc(node.fn, v, degrees);
        if (!Number.isFinite(fr)) fail('Result is outside the supported range');
        return { value: fr, percent: false };
      case 'b':
        var left = evalNode(node.l, x, degrees);
        var right = evalNode(node.r, x, degrees);
        var a = left.value;
        var b = right.value;
        if (node.op === '+') v = a + (right.percent ? a * b : b);
        else if (node.op === '-') v = a - (right.percent ? a * b : b);
        else if (node.op === '*') v = a * b;
        else if (node.op === '/') {
          if (b === 0) fail('Division by zero');
          v = a / b;
        } else if (node.op === '^') {
          v = Math.pow(a, b);
        }
        if (!Number.isFinite(v)) fail('Result is outside the supported range');
        return { value: v, percent: false };
    }
    fail('Invalid expression node');
  }

  function compile(source, options) {
    options = options || {};
    var degrees = options.degrees !== false;
    var allowVars = options.allowVars !== false;
    var parsed = parseAst(source, allowVars);

    return {
      source: String(source == null ? '' : source).trim(),
      usesX: parsed.usesX,
      degrees: degrees,
      evaluate: function (x) {
        var result = evalNode(parsed.ast, x, degrees).value;
        if (!Number.isFinite(result)) fail('Invalid result');
        return Math.abs(result) < 1e-12 ? 0 : result;
      }
    };
  }

  function evaluate(source, options) {
    options = options || {};
    var hasX = Object.prototype.hasOwnProperty.call(options, 'x') && options.x !== undefined;
    var compiled = compile(source, { degrees: options.degrees !== false, allowVars: hasX });
    return compiled.evaluate(hasX ? options.x : undefined);
  }

  var api = {
    evaluate: evaluate,
    compile: compile,
    normalizeInput: normalizeInput
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CalcExpressionEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
