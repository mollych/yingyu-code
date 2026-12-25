// __DECOMP_FIX__: VM 裸名 require 转相对路径
(function () {
    try {
        if (typeof require === "function" && !require.__decompShim) {
            var __cr = require;
            var __shim = function (__path) {
                if (typeof __path === "string") {
                    if (__path === "crypto-js" || __path === "crypto-js.js") {
                        return __cr("./crypto-js.js");
                    }
                    if (__path.indexOf("/") < 0 && /\.js$/.test(__path)) {
                        return __cr("./" + __path);
                    }
                }
                return __cr.apply(this, arguments);
            };
            __shim.__decompShim = true;
            require = __shim;
        }
    } catch (__e) {}
})();
var __TENCENT_CHAOS_VM = function() {
    var a = function a(c, d, e) {
        var b = [], f = 0;
        while (f++ < d) {
            b.push(c += e);
        }
        return b;
    };
    var c = function c(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""), j = f.length, b, a, d = 0, e = 0, h = [];
        for (;e < j; e++) {
            a = g[f.charCodeAt(e)];
            ~a && (b = d % 4 ? 64 * b + a : a, d++ % 4) ? h.push(255 & b >> (-2 * d & 6)) : 0;
        }
        return h;
    };
    var d = function d(a) {
        return a >> 1 ^ -(1 & a);
    };
    var b = function b(i) {
        var f = [];
        var g = new Int8Array(c(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var e = 127 & a;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 7;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 14;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 21;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= a << 28;
            f.push(d(e));
        }
        return f;
    };
    var e = [];
    var f;
    var g = a(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(a(51, 10, 1)).concat(a(0, 8, 0)).concat(a(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(a(25, 26, 1));
    var h = b;
    return function g(b, c) {
        var i = h(b);
        var d, a;
        var a = function(b, c, d, g, h) {
            return function r() {
                var k = [ d, g, c, this, arguments, r, i, 0 ];
                var m = void 0;
                var j = b;
                var l = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                l.pop();
                                break;

                              case 1:
                                l.push(j + i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 3:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = m;
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 8:
                                throw k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = {};
                                break;

                              case 19:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 20:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 30:
                                j += i[++j];
                                break;

                              case 31:
                                return k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]] > k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = i[++j];
                                break;

                              case 35:
                                k[i[++j]] = q;
                                break;

                              case 36:
                                k[i[++j]] = --k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]].call(m);
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 44:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = null;
                                break;

                              case 50:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 51:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = "";
                                break;

                              case 53:
                                n = [];
                                for (o = i[++j]; o > 0; o--) n.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], n, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 54:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                j += i[++j];
                                break;

                              case 55:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 57:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (l.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = l.pop();
                        e.pop();
                    }
                }
            };
        };
        return c ? d : a;
    };
}();

function __decomp_instanceof(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(1769, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ "require", "module", "exports", "Array", "from", "String", "length", "fill", null, "isArray", "slice", "sort", "position", void 0, "s", "value", "spans", "start", "audio", "find", "url", "f", "Number", "isInteger", "end", "join", "push", "id", "group", "label", "placed", "tone", "n", "done", "e", "sound", "ipa", "RegExp", "test", "fixed", "blocks", "slots", "buildBlocks", "Math", "random", "floor", "shuffle", "x", "left", "right", "y", "top", "bottom", "dropTarget" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/spelling-blocks.js:";
    var g = f + d[0] + "]";
    var e = c.stack.split("\n");
    if (c.message.indexOf(g) < 0 && c.message.indexOf(f) >= 0) {
        for (var b = 0; b < d.length; b++) e.splice(b + 1, 0, "    throw again (guess)" + f + d[b] + "]");
    } else {
        if (c.message.indexOf(g) < 0) {
            c.message += g;
            e[0] += g;
        }
        for (var b = 0; b < d.length; b++) if (e[b + 1].indexOf(f) < 0) e[b + 1] += f + d[b] + "]";
    }
    c.stack = e.join("\n");
    return c;
})();