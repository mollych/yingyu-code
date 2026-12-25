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
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                o.push(j + i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 4:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 6:
                                k[i[++j]] = q;
                                break;

                              case 7:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 8:
                                k[i[++j]] = {};
                                break;

                              case 9:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 10:
                                j += i[++j];
                                break;

                              case 11:
                                k[i[++j]] = n;
                                break;

                              case 12:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 13:
                                k[i[++j]] = null;
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 16:
                                return k[i[++j]];
                                break;

                              case 17:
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

                              case 18:
                                throw k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 28:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 29:
                                o.pop();
                                break;

                              case 30:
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

                              case 31:
                                k[i[++j]] = i[++j];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 33:
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 37:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 38:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 40:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 44:
                                k[i[++j]] = "";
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

__TENCENT_CHAOS_VM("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AUoo5AEoygFKKMIBKMgBTChkQBocKDgQABocGgIAGgAaWChKKFwoXEooXihcSihcKF5KKGIoYEoocihgSiiIASiIAUoobihmSiiIASiGAUooigEohAFKKIIBKHBKKGoojAFKKG4obEoojAEobEoohAEoakoobihoSihkKHBKKGYobEooZCiEAUooaChkSihcKNQBTCjmAUAcGig4IAAcHBwCABwAHFgoSihcKFxKKF4oXEooXCheSiiEASiMAUoohAEoiAFKKG4oYkoojAEoZEooiAEohgFKKIoBKIQBSiiCAShwSihqKIwBSiiIAShySiiIASiEAUooYihySiiMAShqSihsKGpKKGgobEooZCiEAUooaChkSihcKNQBTCjmAUAaHCg4EgAaHBoCABoAGlgoSihcKFxKKF4oXEooXCheSihkKIIBSiiCAShySiiIAShsSihiKGJKKIgBKIYBSiiKASiEAUooggEocEooaiiMAUooaCiGAUoohgEojAFKKIQBKIoBSihiKGxKKGooZkooaihsSihkKIQBSihoKGRKKFwo1AFMKOYBQBwaKDgsABwcHAICHAAcECgoGgIUCiIkAgQUCCIkFCQCBggiJBQkAggIIiQUJAIKWBRKFMQBFMIBShTmARTSAUwUxgEIIiQUFAIMPiQACCIUJBQCDggiFCQUAhAIIhQkFAISGCQARCIUJEQoGiI8IgJECCAQEiwajRAAKCIaPBoCPgQgEiKKHAAoGiI8IgJOAiwagx8AKCIaPBoCRgAiuRoAKBoiPCICbgIsGsYeAigiGjwaAjgAIqMfACgaIjwiAiwCLBqoEQAoIho8GgJ2AhAinAMCKBoiPCICeAIQGqQGAigiGjwaAnoAIoYRACgaIjwiAnwAGsIZACgiGjwaAoABACLnFgAoGiI8IgKEAQAapAcCKCIaPBoCjAECEiLwDAIoGiI8IgKUAQAaoRYCKCIaPBoCmAEAIvYQACgaIkAYHChCKCgWWj6SAQBOnAE4kgEmjgFanAE0jgGOAQ6OAY8i7xgOWOISDEIQEA5Y0yPdG0YeCAAYBAAsBAIcJAJaEB4kKCQYACYmECQOJtcP5ghYSEpIwrIDSJKcA0pI/IkDSODIAkpIsr8ESNS4AkpI9rgCSLDiBEpImPwHSO6vBEpIqL8ESLzbAkpImscESOCWA0pIksAESNKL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", false)(694, [], {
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
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    }
}, [ "require", "Page", "themeId", "themeError", "title", "stage", "basicCount", "extensionCount", "playingId", "words", "data", "length", void 0, "theme", "getTheme", "setData", "appearance", "filter", "audio", "wx", "createInnerAudioContext", "onEnded", "releaseRecording", "_gone", "onError", "_hidden", "invalidateAudio", "src", "stopAudio", "showToast", "icon", "loadTheme", "redirectTo", "url", "onLoad", "stopPreload", "getWords", "map", "decorate", "startPreload", "_preload", "preload", "cancel", null, "find", "phonicsWordId", "Number", "currentTarget", "dataset", "wordId", "wordAudio", "sound", "_playingSource", "retainAudio", "play", "playWord", "stop", "releaseAudio", "imageFailed", "imageError", "retryImage", "onShow", "onHide", "destroy", "onUnload", "includes", "selectStage", "practiceUrl", "mode", "navigateTo", "startPractice", "some", "concat", "encodeURIComponent", "goCard", "stopPullDownRefresh", "onPullDownRefresh" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG word_card/pages/list/index.js:";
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