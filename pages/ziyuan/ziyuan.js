var e = require("../../@babel/runtime/helpers/defineProperty"), t = require("../../@babel/runtime/helpers/regeneratorRuntime"), r = require("../../@babel/runtime/helpers/objectSpread2"), a = require("../../@babel/runtime/helpers/asyncToGenerator"), i = require("../../282A3891DCEBA85F4E4C50961CA52B42.js").request, n = require("../../CCB15D45DCEBA85FAAD73542C6E52B42.js").MyNavigate, s = {
    1: "./icons/math.svg",
    3: "./icons/phonics.svg",
    4: "./icons/reading.svg",
    5: "./icons/stories.svg",
    6: "./icons/bedtime.svg",
    7: "./icons/quiz.svg",
    8: "./icons/words.svg"
};

Page({
    data: {
        resources: [],
        status: "loading",
        added: !1,
        guide: "",
        accountQrUrl: "https://pic.nbuu.net/huiben/gzh.jpg",
        qrFailed: !1
    },
    onLoad: function() {
        return this.loadResources();
    },
    onShow: function() {
        this.refreshAdded();
    },
    onHide: function() {
        this.data.guide && this.setData({
            guide: ""
        });
    },
    refreshAdded: function() {
        var e = this;
        "function" == typeof wx.checkIsAddedToMyMiniProgram && wx.checkIsAddedToMyMiniProgram({
            success: function(t) {
                return e.setData({
                    added: !0 === t.added
                });
            },
            fail: function() {
                return e.setData({
                    added: !1
                });
            }
        });
    },
    openGuide: function(e) {
        var t = e.currentTarget.dataset.guide;
        this.setData({
            guide: t,
            qrFailed: !1
        }), "favorite" === t && this.refreshAdded();
    },
    accountQrError: function() {
        this.setData({
            qrFailed: !0
        });
    },
    retryAccountQr: function() {
        this.setData({
            qrFailed: !1
        });
    },
    previewAccount: function() {
        wx.previewImage({
            urls: [ this.data.accountQrUrl ],
            fail: function() {
                return wx.showToast({
                    title: "请直接长按二维码识别",
                    icon: "none"
                });
            }
        });
    },
    closeGuide: function() {
        "favorite" === this.data.guide && this.refreshAdded(), this.setData({
            guide: ""
        });
    },
    loadResources: function() {
        var e = this;
        return a(t().mark(function a() {
            var n, u;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return e.setData({
                        status: "loading"
                    }), t.prev = 1, t.next = 2, i({
                        url: "https://pic.nbuu.net/config/link/pinyin.json"
                    });

                  case 2:
                    if (n = t.sent, Array.isArray(n.data)) {
                        t.next = 3;
                        break;
                    }
                    throw new Error("推荐列表格式错误");

                  case 3:
                    u = n.data.map(function(e) {
                        return r(r({}, e), {}, {
                            icon: s[e.id] || e.url || "",
                            initial: (e.title || "").slice(0, 1)
                        });
                    }), e.setData({
                        resources: u,
                        status: u.length ? "ready" : "empty"
                    }), t.next = 5;
                    break;

                  case 4:
                    t.prev = 4, t.catch(1), e.setData({
                        status: "error"
                    });

                  case 5:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 1, 4 ] ]);
        }))();
    },
    imageError: function(t) {
        var r = t.currentTarget.dataset.index, a = this.data.resources[r], i = a.icon === a.url ? "" : a.url || "";
        this.setData(e({}, "resources[".concat(r, "].icon"), i));
    },
    navigate: function(e) {
        var t = this.data.resources[e.currentTarget.dataset.index];
        t && ("app" === t.type && t.appId && t.appId === getApp().globalData.AppId && "pages/index/index" === t.path ? wx.switchTab({
            url: "/pages/index/index"
        }) : n(t));
    }
});