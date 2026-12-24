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
                var o = void 0;
                var j = b;
                var n = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 2:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = q;
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 5:
                                n.push(j + i[++j]);
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                return k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = {};
                                break;

                              case 9:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 10:
                                k[i[++j]] = null;
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 14:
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

                              case 15:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 16:
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 17:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = i[++j];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(o);
                                break;

                              case 21:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 23:
                                j += i[++j];
                                break;

                              case 24:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 25:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 26:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 27:
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 32:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 33:
                                throw k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 35:
                                n.pop();
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 41:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 42:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]][i[++j]];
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
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 47:
                                k[i[++j]] = "";
                                break;

                              case 48:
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
                                } catch (v) {}
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (n.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = n.pop();
                        e.pop();
                    }
                }
            };
        };
        return c ? d : a;
    };
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(384, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise;
    },
    set Promise(_Promise) {
        Promise = _Promise;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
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
    }
}, [ "require", "getApp", "request", "Page", "id", "title", "type", "appId", "path", "current", "subjects", "data", "loadPictureBookLink", "catch", void 0, "onLoad", "currentTarget", "dataset", "index", "MyNavigate", "openSubject", "pictureBookLink", "Promise", "resolve", "pictureBookRequest", "url", "method", "then", "Array", "isArray", "find", "String", "Error", "finally", null, "mark", "wrap", "prev", "next", "openingPictureBooks", "abrupt", "sent", "wx", "showToast", "icon", "finish", "stop", "openPictureBooks", "globalData", "token", "onShareAppMessage", "query", "imageUrl", "onShareTimeline" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages/index/index.js:";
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