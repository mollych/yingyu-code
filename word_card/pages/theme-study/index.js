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
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 1:
                                k[i[++j]] = -k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 3:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 4:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 7:
                                o.pop();
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 14:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 15:
                                k[i[++j]] = q;
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 22:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] = {};
                                break;

                              case 27:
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

                              case 28:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = n;
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 34:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = null;
                                break;

                              case 37:
                                k[i[++j]] = n;
                                break;

                              case 38:
                                throw k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 40:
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

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = i[++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 48:
                                k[i[++j]] = "";
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 51:
                                j += i[++j];
                                break;

                              case 52:
                                o.push(j + i[++j]);
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 55:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 56:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 57:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 58:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 59:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 60:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 61:
                                return k[i[++j]];
                                break;

                              case 62:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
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

__TENCENT_CHAOS_VM("GDACyAE+OjAwIAAQEj4wCBwYEnocUmwClAFYFgIIcGwWZv6RAVgUAAgaEBRGRDIWGi4ueBqyQtRDGiAAVB4KLCAABgAQAlooBhB0FigGGCgCTigAKBACugEEIigQNBBQJgK+AQIgEiAAECYSRhYiKBAQEDRAZsYGUiwEAFQ0ChgYAk4YABg2ArwBTiQYNjYmAqABYCI4Il4i7gEi3gE4IuQBIsgBIr4BOCLGASLCASLkATgiyAEiXiLgATgiwgEizgEiygE4IuYBIl4i2AE4ItIBIuYBIugBOCJeItIBItwBOCLIASLKASLwATgifiLoASLQATgiygEi2gEiygFuInoYEgK0AS4iEhwsABgQAjQwHBAcAgYEGjAcYBw4HEwc5gEc6AE4HMIBHM4BHMoBbhx6IDAuIhocGDICtAEcMBIaLAAYFAI0LhoQGgIIBCIuGmAaOBpMGu4BGt4BOBrkARrIARqSAW4ayAFuGnogLhwwIhoYFgK0ARouEhIsABgoAjQiEhASAhBiECISEgJIIhASMhIaLiIINiYSMhIkGDZ6EhpgAABkAp4BigFgZDYASL4mAjJ4igFgSHh4nH6YClQSCgAUAlQuBhREEC54EJxPijQYHgI0EgYeHgIQJjwSHkQ8RLhs9EN2IAgAEgQAdhoSABAC4gEEGCAQPBYaGHgWvAOMHnge5I4BsFRWEgoQAlZYFgJEFBZUHBQIBhAUABQCbhAGFFocEAYQEBgoAjQyBigoAhAEFjIoeBbWjQHSBgAqAtQBIDYqKjIeIBACiAFEIjZEOiJ4OqRQyBUGbABAcAI6WEgAVFxIKgZwSEgCPBpwAFRccCoGSHBwiAEAGEgCPjZwSEhsAACMAQJAkAFIjAEyjAE2cJABVG6MAWCMATiMAcoBjAHwAYwB6AE4jAHKAYwB3AGMAeYBOIwB0gGMAd4BjAHcAXaQAWwANgIIBHCQATYQNowBcHg2pI4Bpjp2EhYAGgJWJhgSGh4YHoZQuDpURAoASAJUGAZIRBoYeBq4S+4FSkJ6QngWjIsBiAR2GBIAGgLkAQQQIBpAFhgQehZULgoAKAJUMgYoRBYyeBa0AYhOGioAGhIAGhgAdigEABYEAnYmBAQgBAZWFAoQKABsLBAAEAKQAS4sEDYMKhYSJhggEOohAkgkGhoCGiIEWDIELCIAMlgyCiwiAjIsGgAiHAgQFCQaIi4seiIAMgJWKAYyRBYoeBb1BI8CUjIEAFQ0CgBeAlQ+Bl5EWj54WtY3ihFKJHokeB6MTb43YCRmhkNUGAoAHAJmGgYcNBxSIgIaciACFCAcIhRGHhoGHBwcZF4CTFoGXlreZasDJCD+AlS6A7QCpgK0AZQCgAL2A8QD8AHAAUKKAlgoAgIyKBgoAjQmBigoAioEICYoEBIyIHgSiHGiLHgc+EbhDEooeih4Wn3QdRgwAjRUBjAwAgpiflQwMDwANH4weDSsSZJzUogBApQBWGYMVGhmCHCIAWZmooMBZDICTB4GMh68S8gUUhoIADQSdiICoAEgAh4EFBogCBIiFHYUAsgBFgLIAQQiGhQqEhQiIgIuchQAIBQSIiB6Enga2DXeGjR4ZDQCoAEUeDQUDv5BeBLCCNqFAQhyjAEUMmgugAFyUnR8ABhWAqIBRnRWVlgAMmhGdFZSVnwAGEYCggF0VkZGlgEAAFYCSGxGVhBodGx4aKhwqQJ2dHwAFgJUJmx0FiRsJJ8RrDN4EtEDvGkAGAI2JhAYFBg4JlQmGCw8ABh2GEIARgLOAU5IGEZGNALiAQhGNDh2NALkARo8AAhGNBp2GgLIARYCyAEENCoaCEYaNHY0AtQBMgLUAQQaKjQIRjQaMiZIGEZYRgBEJkZUEiZ6Eh5AVGRAaOiBAQ5m3As0IlI6AgRgPBgqArQBGDwqRgLqAQQgOEZgRjhGQEbuAkZAIC4YPCBGGEACtAFGLiogAjRiGAYgQgIEPBg6MhhGLjwqIjoYGAKwAmA6ODpeOu4BOt4BODrkATrIATq+ATg6xgE6wgE65AE4OsgBOl464AE4OsIBOs4BOsoBODrmATpeOugBODrQATrKATraATg6ygE6WjrmATg66AE66gE6yAE4OvIBOl460gE4OtwBOsgBOsoBODrwATp+OugBODrQATrKATraAW46ygFuOnoYNgK0ATw6KhACNGJGBiAuAgYkRi5gLjguTC7mAS7oATguwgEuzgEuygFuLnogRjw6JC4YHgK0AS5GKjACNGIkBiAgAgg8JCBgIDggTCDuASDeATgg5AEgyAEgkgFuIMgBbiB6ICQuRjwgGBYCtAEgJCoqAkgEPDgqMiogJDwIIhgqeiJSJAKuAUgeVBweCAYkHkoeeh5ULgoYNgI0FAY2NgIQBB4UNlQWHlQ+Fng+wg3oBXg86GygL1gqAgJIKioyQEgeAtQBeDbrEPofCBwYEnocSlR6VGQaAkwSBhoSoBIVAF4CPBgGXlQgGBgmAs4BPhgmGALQAQQ4PhhSGDIAGGACNCgGYE4CJGJGKE5OAoYBKEZONgBO4BQCMiIoRk46ThgiIDY4PiBOGDwCPE4GXhoCzgFOXk4mJjgCoAEYSAI0PgZgYAIeBCI+YComOCIiAsgBWDgCAmA4CCYiYDI2Xk4mAB4CWCoGHlpcKgZCQng6inDUXlJ+CAAaPAAGPAB+JAQAVBIKGH4CSn4AfjACcgRUfjBSMDwAMjRUfjB4NKUNuChKEnoSVBgKGBACbBIGEBACNGIUBhAQAgwcFBAiEBwCMhwSBhB6HFQaCmQSAq4BHAYSHPhZ9wQAHAKEAiIGHGAcOBxGHOgBHNABOBzKARzaARzKATgcWhzMARzeATgc2AEc2AEc3gE4HO4BHFoc5AE4HMoBHMIBHMgBMhAiBhxUJhBUEiZ4EvwuiCgIMhA6ejJKHnoeeFqeBrMPACYCVjIGJkQeMnge1neiPUo4ejgAKgLIAUg2KioyQEgeAtQBeDbPFpYaACgCZiAGKDQoUhgCGnIcACYcKBgmRhogBigsLHZAAoIBigECSASMAYgBigFUigGMAQgGQIwBAIwBAmZABowBNIwBdkQCDCw8ACqMAUQsLAIQCIwBLIgBdiwCGEQkABgwAoQBfkQwMAI0YjYGMFQCBmg2VCBUfkSIAWgqjAEsVFQCHmAsKowBVCxUAhwqjAFULFQCGlhoAkR+aCqMAVR+fgIWKowBfix+AiQaLAAqjAF+LCwCLER+aCqMASx+fgIwWCwAKowBfiwsAjIafgIsfgCIASqMASx+fgIiGBYCNCwGMDACCmJULDAwAoYBLFQwNgI8MLRVBDJELFQwCIwBfkQyigFABowBAIwBAooBQAaMAQKMAWgyigFABowBAIwBAowBQAaMAXSKAUAGeooBVBokeBqONukEdhYIABwEAHYaHAAYAuIBBBIWGDwUGhJ4FMYsnFR2QggAPggCdjwEACYEAnYYBAREPABkFgJ2SkQWSvhyrG9UIgoAMgJUJgYyRB4meB7tBeccSiB6IABCAlYmBkJEECZ4EPxUhhEYXgI0PgZeXgIeBFo+Xnha6xbiX1gwAgImMCocJCYYAogBRDw6RBI8eBLjJP8LYHQ4dMoBdNwBdMgBEGxqdHhsnmC4bXoWVBYGABICZjIWEjQaUhACMBg+Ako+AD4SApQCBDQiEng0vjWmJ1IgBABUTApkPgJUFgY+Fp5ijA8AHgJaNgYedB42Bhg2Ak42ADYUApoCTjA2FBQoAqABYCQ4JF4k4AEkwgE4JM4BJMoBJOYBOCRaJOABJNABOCTeASTcASTSATgkxgEk5gEkXjgk4AEkwgEkzgE4JMoBJOYBJF44JOABJNABJN4BOCTcASTSASTGATgk5gEkXiTgATgk0AEk3gEk3AE4JNIBJMYBJOYBOCR+JNIBJMgBbiR6GEICtAEQJEIYAkgEGhYYYBg4GEwYxAEY3gE4GN4BGNYBGL4BOBjSARjIARh6ICoQJBoYGBICtAEYKkIaApwCYhAWGiQCngIcECRgJDgkTCTOASTkATgk3gEk6gEk4AE4JL4BJNIBJMgBbiR6IBAYKhwkGCICtAEkEEIsApwCYkIWGhoCoAIcQhoyGiQQHAgUKBoyHjA2FFQ+Hko4ejhKGnoaVBg2CFAoNlQSBgA+AmYmEj40QlI+AiQqQj4eIAIsGD4CNEAGPj4CHgQuQD5EPi5ESj54SthNmF1KSHpIdhYEABgWAAAaAlQSGBpEHhJ4HrUhox4YGgI8HgYaGgL0AQRMHhp0GkweVDwaVEQ8eESeBOcSGDQCTDIGNDQCqAEEGDI0dCYYMmbgTOYBXtICpAEeiAH8AboCiANIIAyeAVjaAtwC0ALsAYADRtIDyAJ2EAgAGAKgAQQUEBh6FAAyAoQCKAYyYDI4MkYy6AEy0AE4MsoBMtoBMsoBODJaMswBMt4BODLYATLYATLeATgy7gEyWjLkATgyygEywgEyyAEyJCgGMlQaJHgapCvTD3ZwCACWAQQAdnwEAigEBHZCBAZYBAhSKgQKZsBkGjYAZv8DNCBkJgLqATYgJjbmZZQXADAC1AEmOjAqHCQmGAKIAUQ8OkQSPHgSyy7nFVIUCAA0InYaAqABEgIeBCAUEggiGiB2IALIARACyAEEGhQgKiIgGhoCLnIgABIgIhoSeiJ4HrIrwQsIQiBKMhgmEkIALgKKAT4GLlguAgJALkYYPgZAQEAYGgKKAUwGGhoCyAEEHjwaMhpMBh4AHgLCAUwGHnQaTAYYTAJMHgZMEAJgUhQyABgwAvYBUhQwMAKgAQRWPDAyMFIUVlQaMCoeEDAwAsoBGCQCTB4GTFoCYARWHhBUGlYqBjBWVjIAGDAC+AEeVjBCAkxiMAZMKAJgUjAQMhoeVlIAUgJmHgZSNFJSVgIgcjAAEDBSVhB2EAIuTgIuBFY8EEQwVkRWMAhSEFYyGh4GUhhIAkxSBkxMAvoBBB5STHQaHlJURBpKVHpUdhYIABQCHgQYFhREFBhEGBR6GGA0CD4kNCgwLCoQPnowACYCWigGJnQmKAZSKAI8GkICNBp2EgKgARYCHgQgOBYIGhIgdiACyAE0AsgBBBI4IAgaIBIsQgAaVCZCCAYoQgBCAlgoBkJ0JigGVBgmSip6KlIcBABUFgpkEgLKASoGEiqYFcgBZD4CVhYGPha0GvhbSix6LEoqeioAGALuARYkGDYCIBTVEgIyIhYkFHoiGDICNCYGMjICLiYoJjISKBLpJ6RFGEgCNEAGSEgCLAQwQEh4MNgG1CR4JOs14A4YKAI0IAYoKAIQBBogKHga2gz8DVIgAsoBYCRUKiQIBiAkSiR6JDQgZBICoAE0IBI0hlTRAxg+AjQ6Bj4yAgoENjoyVEA2djYCrgEyIAAYOgKwAS4yOjoCsgEEQkA6GCoCNFAGPjgCDAQ0UDgyUEJANBg0ArQBQlA0EAKyAQQ0QDpYOgAYEgI0FAY+JgIMBD4UOCAUNEA6PjI+QlAUMhQuMj4IBjYUSix6LFgqAgIgKioyHiAQAogBRCI2RDoieDrAH5sbAB4CVhoGHkQSGngSoyD0XFI6CABUMAoAEgKOAh46ElQiHmQeAlREBh5E6lP6IVJsApIBWFYKVDxWCHBsVgBWAqYBbHBWWFYEMjxscFZ2VnwAbAJUBDxWbHg87yHUGngQ5luaFVgQAFREEFQ6bng61hyxHwAyAsQBIAYyWhYgBhgYShJ6ElZUZDaIAQAYcAJCjAE2cHBsAACQAQJASHCQATSQAVJwAggIkAFwVCBwjAE2SJABVIQBcEhwdpABbABIAkQEjAGQAUhcSHCMAXhIswG6D3YUCAA2CAJ2KAQALCgAUjooADQYLio6GBQ0EAw+GALUAToMJBY2Ogg+GBZ2JAIeFgJMBBoUFnga2B2YDgBIAlpABkh0SEAGUkACPBgYAjRGBhg8AiRiEEY8PAKGAUYQPDYAPP0tAjI6RhA8VEg6CAZAOhgeAjw6BkBAAs4BTjw6QEBGAqABGBYCNBAGGBgCHgQkEBgqQEYkJALIAVhGAgIYRghAJBgySDw6QABAAmY8BkA0QFI6Ai5yGAAkGEA6JDJIPAZAAEACWDwGQHRIPAZUMEhKLnouugKIAcwCqAHUA6ICzgK2A84BKiIykgFSSAJMGIwBAk6MAQCMAXACUASQAYwBcHRwkAGMAVRKcAgGSHAYcgJMcAZIkAECUgSMAXCQATYCRpABixUAMkqMAXCQARh6AkyQAQZISAJcBIwBkAFINgRGLEjeNwAySowBkAFIGEgCZowBBkhIGABSkAEYADRwUjaUAQAYTAJogAE2TEwCagQkbkwyUoABNiQuJJABcFI0UjRwdpABAgQ+AgQEgAFukAEIcJABgAF2gAECBo4BAmoEkAFuTCpwgAGQAZABAggqcJABVJABAgoIcJABhAEokAFIJFJwMkqMAQaQAQCQAQJsjAEGkAEykAGMAQZEVIoBkAEAkAECbowBBpABdJABjAEGVJABigF6kAEAGgKWAXRwGmAaOBrkARrKARroATga6gEa5AEa3AEybHRwGnpsGCgCSigAKCAC/AEEGCQgGCAC/gEcGCAgAkQEGBwgOiAoGBgYAjQoBhgYAhBiHCgYGAJIKBwYEBogKHgauyW4UmBkOGTEAWTCAWTmAW5k0gFuZMYBZrUJeDT2E9w9eBrtJYZSeB7UO8MoAD4CVl4GPkRaXnhawSCTNmQoAh4mOCgmsRHaSQAWApYBbHAWYBY4FuQBFsoBFugBOBbqARbkARbcATJ0bHAWenRgNmbMThokAAAYAu4BFiQYNgIgFPMiAjIiFiQUeiJKHnoeGEgCNBgGSEgCLgRAGEh4QPILnRB2IAgAEAQAGBYCyAEmIBYeAkoEHgAeUhoQABgSAvwBJBoSEgL+AWIaJBIUAsgBEhoWOhoeEhASJhp6EhgSAkoSABI8ApICBB4iPDo8Eh4YHgI0EgYeHgIQYigSHh4CSBIoHhBEPBJ4RMUirit2RnwAbAJmTnRGbGxWAhRYFgJEGhYqbFYaGgIWYFY4VqLPAlbm3wRWmNICOFb4iwNW9q8EVoSaAzhW7JcDVsCXA1aqswM4VsDKAlb6vQRWmPwHOFburwRWgKMDVsqfAzhWov0DVrj7A1ac0AJeVprHBFaqrwRsGlYyPHRGbAAmAqgBfnAmdFB+cHpQUhAIABpGABosABpIAFIqBABUTAosRgAGZEACJFIQQFKeQqouWDACAjYwKhwaNiQC1AF4Ot0bwyV4EIYv7xRSEhwAGBgCzAEkEhgYAsoBBCAGGDIqJBIgZv8TYDw4PMgBPN4BPNwBbjzKAQAeApACEiIeEEQ8EnhE7wPUOxoaAAAuAp4BMhouNgAm9jkCMiAyGiZ4IIgrvxQASAJGjAGEAUg2AmxImDsCMhCMAYQBSFREEFQ6bng6ygu9MHhO5xTPFgAyAmYYBjIMMjQCICACRBYgKjI0FhYCLkQ0IAgyFjQyNBgGMgAyAooBGAYyAjIgMjQYBjJUJjRKEnoSABwChgIiJhxaEiImHh46FD40eBS+KbtMdhZ8AHQCOgRsFnRwGmxUbBoIFnRsVGwaLCgAGnYafAB0AmZOFhp0dEYCFFhEAERWRCp0RlZWAhZgRgh0VkYybBYadFJ0ApIBWBYEVGwWKnB0FhYClAFYdAZUbHQqcBZ0dEIAGBYCmAEadBYWlgEAMmwadBZ6bBoSABouABoQABpCABo8ABoYABoeAGj2CQ5m6gxKGHoYUnQClAFYGggIcHQaZoJDRE4WeE7iN+cDeBDQQagCdhIcABoC5AEEGBYaQBQSGHoUAB4CWCoGHlpcKgZCQjo0PiQAJgLcARg0JmAmOCa8ASa4ASZeOCZWJvgBJrgBOCZeJlYmSGBIbkjOAQBGAt4BRgBGLkZGJkhgSCAmGDRGSFQQJngQpgHSOWQmAuoBNiAmNuBC8QtWFAo0AoIBWDIAVCYyKgY0MjICPBo0AFQmNAgGMjRkNAJMJgY0JpEm9CZ4EIIE9ycAQAJaSAZAdC5IBnouVCYQVBImeBLLBb8MYBRm9UFSSDAAGCYCNEZIJiYCHARIRiYYJgLgAUZIJiY8ACAYRkgQJlQ4GEIYOABEEhh4ErdBkjI0IlIqAgRgGDgYnvACGMztAhj2uAI4GLDiBBiarwQYjrEDKiIqGBgCsAJgKjgqXiruASreATgq5AEqyAEqvgE4KsYBKsIBKuQBOCrIASpeKuABOCrCASrOASrKATgq5gEqXirQATgq3gEq2gEqygE4Kl4q0gEq3AE4KsgBKsoBKvABCCIYKnoidhoWABICWAQYGhJ0HBgaehx2bCgAVnwAAHQCOkZWdBA8bEZEPDx4PPovzQ1YcAAEQJIBcGadTQAuAlYUBi5EEBR4EMBAiwYAGAJWSAYYRBpIeBqFEP8qABQCWi4GFHQULgZSLgI8GiwCNB5SOAKgARgkAjQqBiQkAh4EJiokKh44JiYCyAFYOAICJDgIHiYkLCwAHlQULAgGLiwALAJYLgYsdBQuBlQQFEoaehpkSAI2OoQBSDr2M8AiCHIYWnaMAQIeVlgAZHQCTGBWdGDqNf9RVBIKGBQCbCIGFBQCNGIQBhQUAgwYEBRqFBgCMhgiBhR6GAAwAlR+BjBENH54NNoikD8YKgLIAUQ2KioYABA6RCoIMhA6ejIAMgKIAigaMnQeKBp6HngWtVHPTh4aTBr6AcwBngLCAW6CAcICVKYD3AK+A9gBvALqA+QBIuoCLKoBygGAAbwCWGwIEBpqbHgayC70PnYiCAAYCAIYEgLIARwiEhQCyAEEFhgSMBIcFnoSUhgWABgaAjQSGBoaAiAEHhIaeB7iJbU+AC4CngEyGi42ACa8KgIyIDIaJnggzhv5I0ouei4YMgI0JgYyMgIgBBImMngSvSW3SRgSApQCPCISEgKWAgQ0PBI6FD40eBSKG+9aeB6bTIUsUjZIAGbBMWQeAlZEBh5Ehh6tVQAwAsgBNjowKhwaNiQC1AF4OtstwTcAGgIAGgAaYCI4IlwiXCJeOCJcIlwiXjgiXCJcIl44IoABIsQBIsIBOCLEASLKASLYATgiXiLkASLqATgi3AEi6AEi0gE4ItoBIsoBIl44ItABIsoBItgBOCLgASLKASLkATgi5gEiXiLoATgi3gEihgEi3gE4ItwBIuYBIuoBOCLaASLCASLEATgi2AEiygEiggE4IuQBIuQBIsIBbiLyATo2GiIsEgA2ADYCADYANmAiOCJcIlwiXjgiXCJcIl44IlwiXCJeOCKAASLEASLCATgixAEiygEi2AE4Il4i5AEi6gE4ItwBIugBItIBOCLaASLKASJeOCLQASLKASLYATgi4AEiygEi5AE4IuYBIl4i5AE4IsoBIs4BIsoBOCLcASLKASLkATgiwgEi6AEi3gE4IuQBIqQBIuoBOCLcASLoASLSAW4i2gFuIsoBOho2IiwuABoAGgIAGgAaYCI4IlwiXCJeOCJcIlwiXjgiXCJcIl44IoABIsQBIsIBOCLEASLKASLYATgiXiLkASLqATgi3AEi6AEi0gE4ItoBIsoBIl44ItABIsoBItgBOCLgASLKASLkATgi5gEiXiLCATgi5gEi8gEi3AE4IsYBIqgBIt4BOCKOASLKASLcATgiygEi5AEiwgE4IugBIt4BIuQBOjYaIiwQADYANgIANgA2YCI4IlwiXCJeOCJcIlwiXjgiXCJcIl44IoABIsQBIsIBOCLEASLKASLYATgiXiLkASLqATgi3AEi6AEi0gE4ItoBIsoBIl44ItABIsoBItgBOCLgASLKASLkATgi5gEiXiLeATgixAEi1AEiygE4IsYBIugBIqYBOCLgASLkASLKATgiwgEiyAEiZDoaNiIsQgAaABoCABoAGmAiOCJcIlwiXjgiXCJcIl44ImIiYCJyOCJgIogBIogBOCJuImYiiAE4IoYBIooBIoQBOCKCASJwImo4IowBIm4ibDgijAEibCKEATgiaiJuImg4ImQicCJmOCJsImQihAE4ImgiZCJcbiLUAW4i5gE6NhoiLDwANgA2AgA2ADZgIjgiXCJcIl44IlwiXCJeOCKEASKMASKEATgiiAEibiJiOCKMASJkIogBOCKGASKKASKEATgiggEicCJqOCKMASKIASJyOCKIASKEASJiOCJyIowBImo4ImwiaiJoOCJsImQihAE4ImgiZCJcbiLUAW4i5gE6GjYiLBgAGgAaAgAaABpgIjgiXCJcIl44IlwiXCJeOCJkIoIBIoIBOCJyIogBImw4ImIiYiKIATgihgEiigEihAE4IoIBInAiajgijAEiaCKGATgihgEijAEihAE4IooBImIibDgiaiJmImo4ImwiZCKEATgiaCJkIlxuItQBbiLmATo2GiIsHgA2ADYCAjYANjQiUhoCNDQyUhwCBGA4KjIcOBwCBioyHDgcAghgPjg+xAE+wgE+5gFuPtIBbj7GASoyHD4+AgoaHAAqMj4cHAIMWD4AKjIcPhwCEEggKjIcICACEioyIDggAhRYHAJEMBwqMiAwMAIWKjIwODACGCoyMDgwAhpEIBwqMjAgIAIcKjIgOCACHioyIDggAiBEOBwqMiA4OAIiGiAAKjI4ICACJBo4ACoyIDg4AiYaIAAqMjggIAIoGjgAKjIgODgCKgIgHCoyOCAgAixEOBwqMiA4OAIuRCAcKjI4ICACMCoyID4gAjIaPgAIMiA+KiIaMjICcDYIPB5CGBq2GAAqIjIaGgJsNgIYMqtSAioiGjIyAowBNggQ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", false)(5043, [], {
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
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "require", "Page", "title", "themeId", "stage", "words", "current", null, "currentWord", "themeError", "loading", "loadError", "picture", "imageFailed", "phonetic", "sound", "playing", "dots", "segments", "letters", "ipaLetters", "activePosition", "canBlend", "blending", "followScore", "followTarget", "data", "length", void 0, "_ticket", "_queue", "getTheme", "theme", "getWords", "wordId", "findIndex", "phonicsWordId", "Number", "audio", "wx", "createInnerAudioContext", "onEnded", "_gone", "_hidden", "playNextRecording", "stopAudio", "onError", "invalidateAudio", "src", "showToast", "icon", "setData", "appearance", "id", "selectWord", "startPreload", "onLoad", "isInteger", "closeFollowRead", "_ipaRanges", "setStorageSync", "resumeKey", "Math", "floor", "GROUP_SIZE", "_autoReadWordId", "localPicture", "map", "active", "highlight", "loadDetail", "mark", "wrap", "prev", "next", "abrupt", "getDetail", "sent", "display_phonetic", "find", "url", "preparePhonics", "playEntryReading", "catch", "stop", "prevWord", "nextWord", "_preload", "preload", "slice", "concat", "cancel", "stopPreload", "navigateBack", "redirectTo", "fail", "backToAtlas", "releaseRecording", "playCardWord", "playWord", "position", "_playingSource", "releaseAudio", "push", "apply", "sort", "tone", "every", "String", "ipa", "replace", "RegExp", "indexOf", "start", "end", "Array", "from", "word", "spans", "some", "text", "index", "shift", "audioSource", "retainAudio", "play", "currentTarget", "dataset", "playSegment", "playBlend", "selectComponent", "closePanel", "openPanel", "openFollowRead", "onFollowPanelOpen", "detail", "status", "itemKey", "result", "overall", "onFollowResult", "navigateTo", "source", "bookId", "groupId", "openPhonics", "imageError", "retryImage", "onShow", "onHide", "destroy", "onUnload", "path", "onShareAppMessage" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG word_card/pages/theme-study/index.js:";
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