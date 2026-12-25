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
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 2:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 4:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = l;
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 9:
                                o.pop();
                                break;

                              case 10:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 11:
                                return k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 13:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 14:
                                k[i[++j]] = null;
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                return k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 19:
                                throw k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = i[++j];
                                break;

                              case 23:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 24:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], m);
                                break;

                              case 25:
                                o.push(j + i[++j]);
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 27:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 28:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 31:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 32:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 33:
                                k[i[++j]] = "";
                                break;

                              case 34:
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
                                break;

                              case 35:
                                k[i[++j]] = q;
                                break;

                              case 36:
                                k[i[++j]] = {};
                                break;

                              case 37:
                                j += i[++j];
                                break;

                              case 38:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 41:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]][i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(755, [], {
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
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
}, [ "require", "Page", "isLoading", "error", "book_id", "book_name", "version_name", "book_cover", "units", "info", "wordCount", "currentStage", "data", "bookID", "id", "decode", "title", "bookName", "setData", "stage", "Number", "resource", "cover", "wx", "setNavigationBarTitle", "concat", "init", void 0, "onLoad", "mark", "wrap", "prev", "next", "getBook", "sent", "_gone", "catch", "message", "stop", null, "retry", "coverFailed", "coverError", "getWords", "length", "onShow", "switchTab", "url", "goToWordbook", "redirectTo", "change_book", "navigateTo", "currentTarget", "dataset", "tap_unit", "onUnload", "encodeURIComponent", "path", "onShareAppMessage", "query", "onShareTimeline" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lesson/pages/book/index.js:";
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