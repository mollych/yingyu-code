try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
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
                var n = void 0;
                var j = b;
                var o = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 3:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 4:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 8:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 9:
                                o.pop();
                                break;

                              case 10:
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = q;
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 16:
                                o.push(j + i[++j]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 18:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 21:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 22:
                                return k[i[++j]];
                                break;

                              case 23:
                                j += i[++j];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 26:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 30:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 31:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 33:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 35:
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = "";
                                break;

                              case 39:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = null;
                                break;

                              case 41:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 42:
                                throw k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 44:
                                k[i[++j]] = i[++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = {};
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 48:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(1713, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    }
}, [ "require", "bookName", "getProgress", "Page", "loading", "error", null, "book", "chapters", "pages", "filter", "resumePage", "data", "_id", "id", "load", void 0, "onLoad", "String", "bookId", "setData", "pageId", "onShow", "mark", "wrap", "prev", "next", "getBook", "sent", "_gone", "abrupt", "map", "includes", "status", "ready", "_pages", "name", "parent_id", "wx", "setNavigationBarTitle", "series", "title", "catch", "message", "finish", "stop", "currentTarget", "dataset", "filterPages", "navigateTo", "concat", "encodeURIComponent", "url", "openPage", "index", "reviewUnit", "find", "startReading", "onUnload" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-diandu/pages/book/index.js:";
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