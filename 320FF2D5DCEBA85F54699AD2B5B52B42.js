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
var a = function(a) {
    return a && "undefined" != typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a;
};

var __TENCENT_CHAOS_VM = function() {
    var b = function b(c, d, e) {
        var a = [], f = 0;
        while (f++ < d) {
            a.push(c += e);
        }
        return a;
    };
    var d = function d(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""), j = f.length, b, a, c = 0, e = 0, g = [];
        for (;e < j; e++) {
            a = h[f.charCodeAt(e)];
            ~a && (b = c % 4 ? 64 * b + a : a, c++ % 4) ? g.push(255 & b >> (-2 * c & 6)) : 0;
        }
        return g;
    };
    var e = function e(a) {
        return a >> 1 ^ -(1 & a);
    };
    var c = function c(i) {
        var f = [];
        var g = new Int8Array(d(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var b = 127 & a;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 7;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 14;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 21;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= a << 28;
            f.push(e(b));
        }
        return f;
    };
    var f = [];
    var g;
    var h = b(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(b(51, 10, 1)).concat(b(0, 8, 0)).concat(b(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(b(25, 26, 1));
    var i = c;
    return function h(c, d) {
        var j = i(c);
        var e, b;
        var b = function(c, d, e, h, i) {
            return function s() {
                var l = [ e, h, d, this, arguments, s, j, 0 ];
                var o = void 0;
                var k = c;
                var p = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 1:
                                l[j[++k]] = -l[j[++k]];
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 5:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 9:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 10:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]] / l[j[++k]];
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 14:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 15:
                                k += j[++k];
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 19:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 21:
                                l[j[++k]] = j[++k];
                                break;

                              case 22:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 23:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 25:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (v) {}
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 27:
                                p.pop();
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]] <= l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = a(l[j[++k]]);
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]] = null;
                                break;

                              case 32:
                                l[j[++k]] = {};
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = "";
                                break;

                              case 36:
                                l[j[++k]] = o;
                                break;

                              case 37:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 38:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 39:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]] - j[++k];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 45:
                                return l[j[++k]];
                                break;

                              case 46:
                                throw l[j[++k]];
                                break;

                              case 47:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (w) {}
                                l[j[++k]][j[++k]] = l[j[++k]];
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (x) {}
                                break;

                              case 48:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 49:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 50:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 51:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 53:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 54:
                                p.push(k + j[++k]);
                                break;

                              case 55:
                                l[j[++k]] = l[j[++k]] * l[j[++k]];
                                break;

                              case 56:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 57:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 58:
                                l[j[++k]] = r;
                                break;

                              case 59:
                                l[j[++k]] = l[j[++k]] in l[j[++k]];
                                break;

                              case 60:
                                l[j[++k]] = "";
                                break;

                              case 61:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 62:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 63:
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (p.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = p.pop();
                        f.pop();
                    }
                }
            };
        };
        return d ? e : b;
    };
}();

function __decomp_instanceof(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(5261, [], {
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
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean;
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise;
    },
    set Promise(_Promise) {
        Promise = _Promise;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get requirePlugin() {
        return "undefined" == typeof requirePlugin ? void 0 : requirePlugin;
    },
    set requirePlugin(_requirePlugin) {
        requirePlugin = _requirePlugin;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    }
}, [ "String", "replace", "RegExp", "toLowerCase", "trim", void 0, "split", "filter", "Boolean", "length", "Array", "fill", "Math", "max", "call", "Promise", "wx", "getSetting", "authSetting", "authorize", "scope", "success", "showModal", "title", "content", "confirmText", "confirm", "openSetting", "Error", "fail", "require", null, "module", "exports", "buildTargetSentence", "targetSentence", "recognizedText", "targetWord", "overall", "level", "coverage", "order", "target", "char", "dims", "expectedText", "reduce", "forEach", "includes", "min", .55, .35, .1, .45, .25, .2, .8, "round", "scoreSpeech", "clearTimeout", "requirePlugin", "getRecordRecognitionManager", "Number", "duration", "lang", "then", "onStart", "result", "onStop", "text", "raw", "onError", "retcode", "concat", "msg", "setTimeout", "stop", "start", "message", "readOnce", "isReady", "createSpeechRecognizer", "ensureRecordAuth" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/speech-score.js:";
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