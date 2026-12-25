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
                var l = void 0;
                var j = b;
                var o = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = l;
                                break;

                              case 1:
                                k[i[++j]] = q;
                                break;

                              case 2:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 3:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 4:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 6:
                                o.push(j + i[++j]);
                                break;

                              case 7:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = null;
                                break;

                              case 9:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                j += i[++j];
                                break;

                              case 13:
                                return k[i[++j]];
                                break;

                              case 14:
                                throw k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], m, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 17:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 19:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], m, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 20:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] = i[++j];
                                break;

                              case 25:
                                k[i[++j]] = {};
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]] = "";
                                break;

                              case 28:
                                o.pop();
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 34:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 35:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                return k[i[++j]];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (o.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === o.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = o.pop();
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

__TENCENT_CHAOS_VM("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", false)(1050, [], {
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
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    }
}, [ "concat", "url", "then", "code", null, "data", "Error", "message", void 0, "require", "request", "module", "exports", "getBooks", "encodeURIComponent", "getBook", "getPage", "getPageKnowledge", "getUnitKnowledge", "length", "getKnowledge", "getKnowledgeTopics", "getTopicKnowledge", "getPoint", "getRule" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-diandu/utils/api.js:";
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