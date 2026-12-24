try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../../@babel/runtime/helpers/objectSpread2"), t = require("../../2B18C224DCEBA85F4D7EAA239C262B42.js"), r = require("../../1090DD73DCEBA85F76F6B57428362B42.js"), a = require("../../BFBD71F2DCEBA85FD9DB19F565462B42.js"), n = require("../../2AA9D611DCEBA85F4CCFBE1653562B42.js"), i = require("../../../22ACE0C0DCEBA85F44CA88C7CAC52B42.js"), o = function(e) {
    return "extension" === e.stage ? "extension" : "basic";
}, s = function(e) {
    return r.getTheme(e.theme) ? "/word_card/pages/list/index?theme=".concat(encodeURIComponent(e.theme), "&stage=").concat(o(e)) : "/word_card/pages/home/index";
}, u = i({
    returnLabel: "返回图鉴",
    emptyMessage: "这个分类暂时没有可练习的单词",
    loadWords: function(t) {
        var n = r.getTheme(t.theme);
        if (!n) throw Error("没有找到这个主题，请返回图鉴重新选择。");
        var i = o(t), s = a.appearance(n.id);
        return {
            title: "".concat(n.title, " · ").concat("basic" === i ? s.basicLabel : s.extensionLabel),
            words: r.getWords(n.id, {
                stage: i
            }).map(function(t, r) {
                var i = a.decorate(t, r, n.id);
                return e(e({}, i), {}, {
                    id: t.phonicsWordId,
                    img: i.picture
                });
            })
        };
    },
    loadDetail: function(e) {
        return n.getDetail(e);
    },
    sharePath: function(e) {
        return a.practiceUrl(e.theme, o(e), "spelling") || s(e);
    },
    returnPath: s
});

Page(e(e({}, u), {}, {
    data: e(e({}, u.data), {}, {
        customHeading: !0
    }),
    onLoad: function(e) {
        return this.setData({
            nav: t(wx)
        }), u.onLoad.call(this, e);
    },
    onResize: function() {
        this.setData({
            nav: t(wx)
        });
    }
}));