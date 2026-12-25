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
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 2:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 4:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 5:
                                k[i[++j]] = "";
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = q;
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 10:
                                return k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = i[++j];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 14:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 15:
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

                              case 16:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 24:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 26:
                                o.push(j + i[++j]);
                                break;

                              case 27:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 28:
                                o.pop();
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 35:
                                throw k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 38:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 42:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = null;
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = {};
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 48:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 49:
                                j += i[++j];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 51:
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

                              case 52:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 53:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 55:
                                k[i[++j]] = -k[i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = n;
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

__TENCENT_CHAOS_VM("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", false)(2580, [], {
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
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent;
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent;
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
}, [ "require", "getSightWord", "createAudioController", "playAudio", "safeDestroy", "splitSentenceWithMask", "buildTargetSentence", "Page", "word", "word_mp3", "word_tr", "sentence_notes", "sentence_mp3", "sentence_tr", "reading", "earMode", "sentence_raw", "sentence_target", "followScores", null, "wordScore", "followPanelActive", "data", "decodeURIComponent", "sentence", "setData", "map", void 0, "push", "src", "forEach", "fileID", "earQueue", "earIndex", "onLoad", "player", "playEarNext", "length", "onReady", "stop", "onUnload", "currentTarget", "dataset", "Number", "playsound", "wx", "showToast", "title", "icon", "toggleEarMode", "onFollowPanelOpen", "onFollowPanelClose", "detail", "itemKey", "isNaN", "status", "result", "overall", "concat", "onFollowResult", "navigateTo", "encodeURIComponent", "url", "toPractice" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/pages/sight/sight.js:";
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