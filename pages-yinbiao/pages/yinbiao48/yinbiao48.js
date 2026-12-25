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
                var m = void 0;
                var k = c;
                var p = [];
                var r, n, o, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 3:
                                return l[j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 5:
                                l[j[++k]] = m;
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 7:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 9:
                                n = [];
                                for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], n, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 11:
                                throw l[j[++k]];
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = m;
                                return l[j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 15:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 19:
                                l[j[++k]] = "";
                                break;

                              case 20:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 24:
                                p.pop();
                                break;

                              case 25:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 26:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 27:
                                l[j[++k]] = r;
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = null;
                                break;

                              case 31:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 34:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]].call(m);
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 37:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 38:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                n = [];
                                for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], n, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (v) {}
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                break;

                              case 41:
                                k += j[++k];
                                break;

                              case 42:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 45:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 46:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 47:
                                l[j[++k]] = null;
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 48:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 50:
                                l[j[++k]] = {};
                                break;

                              case 51:
                                p.push(k + j[++k]);
                                break;

                              case 52:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 53:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 54:
                                l[j[++k]] = j[++k];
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

__TENCENT_CHAOS_VM("FDICUCQwMgA4JDBS+hcUcgJmFlRyEgKKAXLMGgBiUhZUclLYHGxyBAwUhgFyQCoAFBRkAiJ8BmQ+LHw0LKYfPsIBQqIBxgKoAhCOAgjGAdQCzgFM+ALaAfoB9ALIAoAD1gFISvwCuAKkAjQSljL0DTQsyiSsIhQ0AgA0ADQmHEQcXBxcHF5EHFwcXBxeRBxcHFwcXkQcgAEcxAEcwgFEHMQBHMoBHNgBRBxeHOQBHOoBRBzcARzoARzSAUQc2gEcygEcXkQc0AEcygEc2AFEHOABHMoBHOQBRBzmARxeHN4BRBzEARzUARzKAUQcxgEc6AEcpgFEHOABHOQBHMoBRBzCARzIARxkOBg0HEASABgUGAIAGAAYJhxEHFwcXBxeRBxcHFwcXkQcZhyCARxuRByEARyMARyMAUQcjAEcaByIAUQchgEcigEchAFEHIIBHHAcakQcjAEcahyGAUQcYhyIARxyRBxuHIwBHGZEHIQBHGgcggFEHGgcZByEAUQcaBxkHFwOHNQBDhzmATg0GBxAKAA0FDQCADQANCYcRBxcHFwcXkQcXBxcHF5EHFwcXBxeRBxmHGgcaEQcbhxsHGBEHGwcbhyIAUQchgEcigEchAFEHIIBHHAcakQcjAEcahxkRBxkHGIcYEQccBxsHGBEHIoBHGIcZEQcahxkHIQBRBxoHGQcXA4c1AEOHOYBOBg0HBQcAgI0GBxAEAA0EgQoEjTAIQJAOAA0FDQCEjQANFQcGAIgVDAiAhQmJEQkyAEk8gEk8gFMMCIkIiICFh44ADguHiRaMCIuLgIaaiIIVB4WAggmNkQ2qs0CNobFAjbm3wRaHhY2NgIYTB42JEAiAB5UHiwCCCYkRCSYzwIkhsUCJObfBFoeFiQUAhgmJEQk5gEk8gEk8gFMHjYkQCICHlQeOgIIJiREJIq4AySUtQMkir4EDiTm3wRaHhYkPAIYJiREJOIBJPQBJMwBKCTyAR42JCIEHlQeJgIIJiREJOzFAiSsuwIkir4EDiTm3wRaHhYkIAIYJiREJOIBJOgBJMwBKCTyAR42JCIGHlowLiIiAhwmLkwwIi4cLgIeIgIeIkwwLh5MHBgwTjACJAAYzB8AHDAYThgCJgAwsCwAHBgwTjACOAQoOBiYCAIcMBhOGAJGAigw8h0CHBgwTjACNAAY0hkAHDAYThgCQAIQMPYoAhwYME4wAmwCKBjcEQAcMBhOGAJ2ADC6CgIcGDBOMAJ4ABi6IQAcMBhOGAJ6ADDWAgAcGDBOMAJ8ABj+CwAcMBhOGAJ+ADD6FgAcGDBOMAKCAQAYvB4AHDAYOBo0HAocBhxCNgJAFAY2NjAAQjQCQh42NDQCRAw4IjRiNB42OFQ4HgIcTDgeGAgSFAY0OAoyBjJscgIMToYBchBcThQuAlIihgEuVkAiBDRA8Q2IJ2ROEFxOFC4CUiKGAS5WQCIENECZDuAmChQGFDQu9CX0IyIuLAAYAj5IHi4YEh4S2APnDQoUBhQKGgYaECoKFBgCNBwGGAAgHAZCHAJUHAAcGAJuLCgcGBgWAnQmHkQeXh7gAR7CAUQezgEeygEe5gFEHloe8gEe0gFEHtwBHsQBHtIBRB7CAR7eAR5eRB7gAR7CAR7OAUQeygEe5gEeXkQe8gEe0gEe3AFEHsQBHtIBHsIBRB7eAR7oAR7SAUQe3AEezgEe2AFEHtIBHl4e8gFEHtIBHtwBHsQBRB7SAR7CAR7eAUQe6AEe0gEe3AFEHs4BHtgBHtIBRB5+Hs4BHuQBRB7eAR7qAR7gAQ4eekIQAiAmBhAQAhQMJCYQYBAeJEwYFhBiICgcGAoYBhgiGAQAFBgAbBYAPhIWOBYUEgYWChIGEgoWBhYKMgYyIh4UABgsAEIuAiAmGC4uAhQMGCYuJBIeGDQSpCD9AyIWBAAUFgBsEgI+GBI4EhQYBhIiGAgAMgQAXDAEAhAeCkI4Aig0GDg4AioCKDQ4OAIYNCg4EBA0QjQCLDQANDgCLgwoNDhCOAIwNCg4OAIyDCg0OCI4MgAuAgQMLDguCCAoNCwQNCD2AtobQiQCTCQAJBACSgwyBhA4HiQyUuAVQiYCICwGJiYCFAwSLCZAHAASEggUHBgiEqIbAmgiABISIgBsJgA4HhImCioGKhQ0AjQsBjQANCwGFCwCNigGLFQsLgIUTCwuECIuAhY4MAA4PDgQTCwuPGI0KAYsGiA0EhJcPAgAEBQKQiwCICAGLCwCFgwYICxCLAI6LAAsIAIoDDo8IEIgAiouOiAgAjwMOi4gOCAsOgw6GCAQMjoQEjI0EtYIhQVCLAIgKAYsLAIUDDQoLCQgEDQ+ICA0IJkCvwUUJAI2MgYkVCQQAhwmGEwkEBgcGAIeEAIiEEwkGCJiODIGJAokBiQQEAocJAIiIgAcIhAeHEwGJBwUHAI0JAYcAB4kBgokBiQiJggAKgQAIh4qAC4qAGQaUBYuGiZkGlQuJAIOQiwCCBQmLCwCCgwoFCweLCy4ASxeJiIOIs4BFBICDBIAElASEiwiJiIILCgUEiJMLiQsLiweFhouBiwiEhgAGiYAGCIaAjgkEiIKFAYUGi4UFhYiEgQAEBIAFBYCWhoQFgAWGhAGFiIsIAASAjYMECwSZBIcGgIeJgAWJkwSGhZiFhAsEiISIAAQAkoULAJqLAAsEgYgIioa+BcAbCbQD1AoLBomEBYoTBIQKBokFhQUIioEACAEAiIiBAQaKgAYEhoCXBogAEIQAiAsGhAQAhYCGiwQEAJSLBoQICQSLDQkrw7tARRyAjYWBnJiUhYGXFwWAkQQUjhMVBY4FBYCaHJUFgBSclQwCl4GXkoUABwAaiIAXBgEABAoCkAUAAZCJgIgEgYmJgIeDCwSJjQssAeRCSIaHAAQAiIMLhoQNC6YFpgUNnIQJnJmlAwUcgI0FgZyADIWBkIWAlQWABZyAlwsNhZyckICXiZKREqEmgNK7JcDSsCXA0RKqrMDStqSA0r8lANESpj8B0rurwRKmscEDkqqrwRackJKSgJgJkJEQtwBQt4BQtwBDkLKAUxySkJiMjYWcjAKXgZeNBKpDekeFHICPhYGcj4sFjQszgWwAxQ6AjQgBjoAOiAGQiACVCAAIBgCbiwsIBgYLgJ0Jh5EHl4e4AEewgFEHs4BHsoBHuYBRB5aHvIBHtIBRB7cAR7EAR7SAUQewgEe3gEeXkQe4AEewgEezgFEHsoBHuYBHl5EHsgBHsoBHugBRB7CAR7SAR7YAUQefh7WAR7SAUQe3AEeyAEeekQe0gEe4AEewgFEHkwezgEe5AFEHt4BHuoBHuABDh56QhoCcCoeGigCIAIwBigoAhQ0MCgmKEQoTCjSASjIAQ4oeggwKh40KEI2AnAoMBoaAnICGgAaNAJEKjI0ODQaKmIqKDA0TBguKmI6LCAYGhI6FhYKXgZeXBQkADQU6Az5CBAWChwiAj4kACAkEBQgTAYiIBQgAjQiBiAAFCIGCiIGIiIeCAAmBAAiHAQCJAQEEBgKIhomABACWlgsGhAuLBpcLBwAQhoCThAsGhomACQuEBo+Li40LrMW7QYKFgYWEBIKPBAUMgJKJAYyKh4QJD4eHjQe4xCiBRQsAjQmBiwALiYGCioGKhQWAjRyBhYAGHIGZsEHInJqABYCVAwWABY4NnIWQIoBADYiNgJOFooBAEwGNhYiFooBADYCVgxyFjYQVHIccgJYNgIWNkxUchYSBooBGioW2QICQFgAFhQWAmJyVBYSAlgWkRQAYlJyVBYUFgJkclQWEgJYFq0VAGJSclQWJhZEFswBFuoBFtwBRBbGARboARbSAQ4W3gEOFtwBFHICZjZUcjJyNipSFnI0UpEokwsiGhwAEAI0WCwaEBQsGjQe7gjtBCIgCAAYBABcFgQCEBwKIiIYACQCBAwaIiQCJBogGgIGIiQaEgIWGoEQAmISIiQaBhIiIAgAMAQAEBYKQhQCOhQAFDYCKAw0IDZCNgIqHjQ2NgI8DDQeNjg2FDQQGDZCNgIgNAY2NgIWDBQ0Ngw2FBgQIjY+EiI0EooGvAgQGgocHgIiFgIgFkwGHiAKIAYgNnIWclwyAkpeJB4kBjIkFDICThAGMjowECYCTl40OCQGMiQQODA0OLsrqRM0ZrsdiR0QFApUEBICXiYcRBzm3wQcjqADHL6YA0QchtADHO4CHNjQAkQc5t8EHI6gAxyY/AdEHMiuBByqzQIcmq8EWhASHBwCgAEmEkQSXhLgARLCAUQSzgESygES5gFEEloS8gES0gFEEtwBEsQBEtIBRBLCARLeARJeRBLgARLCARLOAUQSygES5gESXkQS8gES0gES3AFEEsQBEtIBEsIBRBLeARJoEnBEEl4S8gES0gFEEtwBEsQBEtIBRBLCARLeARJoDhJwTBAcEgYQEBQKFCoCNBYGKgASFgZCFgJUFgAWKgJuLBgWKiosAnQmHkQeXh7gAR7CAUQezgEeygEe5gFEHloe8gEe0gFEHtwBHsQBHtIBRB7CAR7eAR5eRB7gAR7CAR7OAUQeygEe5gEeXkQe4AEe5AEewgFEHsYBHugBHtIBRB7GAR7KAR5+RB7WAR7SAR7cAUQeyAEeeh7SAUQe4AEewgEeTEQezgEe5AEe3gFEHuoBHuABHnpCHAIgEAYcHAIUDCgQHGAcHihMKiwcYhIYFioKKgYqNCDTGvkdNBKsBZYFXBokAEYUGhouFBYWXB4IAGokAEAkAB4iLAQAFAQCIiAEBDAEBiIeLAAYAiJILh4YEi4SxSKrEUIsAlQsACwaAlwsECwaGjACXiYSRBLg4wIS5t8EEsDKAkQS+r0EEuLkAhLKtAREEpj8BxLurwQSmsYCRBLywgMSgLgCEsKsA1oaMBISAmAmMEQw3AEw3gEw3AEOMMoBTBoSMGIUECwaGi4UFhYiEBwAGgI+DC4QGjQu0w3FChQ2AiISBjY0EuwC1gIKFmw2AgxyhgE2JGYWcj5mZjRmrSX7JFwYLABCHgIgLhgeHgIWAhguHh4kAC4YHhAcLhAoHDQopgLfJCIeBAAYBAIiJgQEGh4AXBICSjwiECQiWhoSIiIeAEISAiAaIhISAh4MJBoSNCSNGsclNC69D68MXDgIAEoaACoASooBAFgAOoYBCGoEABAcCkAaAAYUNgJSFoYBNlZmFgI0ZqEC8wkKFEAqABQUZAIifAZkPix8NCzJFbE0FDYCPhIGNjQSlyPLKDQSnyPTKEoSACgAShAAOABmogEwUuk0XC4sAEIeAkAYLh4eIABCJgJCIh4mJgJEDDIcJmImIh4yZDIiIgIcHiQATDIiHhweAh4iACoiTDIeKhIGJCwwKusaAAQoGC4mMioKGgYaNjQWNBAeChwSAiIWAhQWTAYSFAoUBhQ=", false)(3456, [], {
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
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    }
}, [ "require", "createAudioSession", "yinbiaolist", "map", "text", "replace", "RegExp", "label", void 0, "Page", "currenttab", "currentyinbiao", "id", "yinbiaotab", "yinbiaosrcid", "continuous", "data", "_hidden", "onLoad", "onShow", "currentTarget", "dataset", "Object", "prototype", "hasOwnProperty", "call", "stopAudio", "setData", "yinbiaotabBar", "Number", "idx", "_gone", "playAudio", "audioPath", "src", "yinbiaoPlay", null, "_earTimer", "clearTimeout", "_session", "stop", "length", "wx", "audio", "obeyMuteSwitch", "markReady", "showToast", "title", "icon", "onEnded", "onError", "onPlay", "play", "setTimeout", "yinbiaoArrPlay", "navigateTo", "concat", "encodeURIComponent", "url", "openAnalysis", "goGame", "goMonster", "onHide", "onUnload", "path", "onShareAppMessage" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-yinbiao/pages/yinbiao48/yinbiao48.js:";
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