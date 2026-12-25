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
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 1:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 4:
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
                                break;

                              case 5:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                break;

                              case 9:
                                return l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 11:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 12:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 16:
                                l[j[++k]] = o;
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 18:
                                l[j[++k]] = "";
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 20:
                                k += j[++k];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                break;

                              case 22:
                                p.push(k + j[++k]);
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = j[++k];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                k += j[++k];
                                break;

                              case 26:
                                l[j[++k]] = new l[j[++k]](l[j[++k]], l[j[++k]]);
                                break;

                              case 27:
                                p.pop();
                                break;

                              case 28:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 30:
                                l[j[++k]] = j[++k];
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 33:
                                l[j[++k]] = r;
                                break;

                              case 34:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(l[j[++k]], m);
                                break;

                              case 35:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 40:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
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

                              case 42:
                                l[j[++k]] = null;
                                break;

                              case 43:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 46:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 47:
                                throw l[j[++k]];
                                break;

                              case 48:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 50:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 51:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 52:
                                l[j[++k]] = {};
                                break;

                              case 53:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 54:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 55:
                                l[j[++k]] = l[j[++k]] > l[j[++k]];
                                break;

                              case 56:
                                l[j[++k]] = l[j[++k]];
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

__TENCENT_CHAOS_VM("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", false)(1229, [], {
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
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "source_type", "RegExp", "test", "reader_url", void 0, "require", "exampleAudioContext", "_exampleWx", "createInnerAudioContext", "_exampleRange", "seekPending", "start", "seek", "onCanplay", "onPlay", "onTimeUpdate", "end", "currentTime", "stopExampleAudio", "onEnded", "onError", "_gone", "_hidden", "showToast", "title", "icon", "ensureExampleAudio", "_exampleRequest", null, "stop", "data", "playingExampleId", "setData", "mark", "wrap", "prev", "next", "abrupt", "examples", "Number", "currentTarget", "dataset", "index", "audio_url", "point_id", "_exampleApp", "ensurePermissionConfig", "catch", "globalData", "isAuto", "includes", "permissionConfigStatus", "stopAutoPlay", "Math", "max", "start_time", "end_time", "startTime", "src", "play", "playExample", "module", "exports", "String", "trim", "replace", "Array", "isArray", "filter", "english", "map", "concat", "length", "push", "slice", "text", "highlight", "exec", "parts", "decorateExamples", "exampleMethods" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/textbook-examples.js:";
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