// pages/index/index.js —— 英语主页（由 Chaos VM 字节码还原为原生 JS，功能等价）
var requestModule = require("../../282A3891DCEBA85F4E4C50961CA52B42.js");
var request = requestModule.request;
var MyNavigate = require("../../CCB15D45DCEBA85FAAD73542C6E52B42.js").MyNavigate;

var PICTURE_BOOK_CONFIG_URL = "https://pic.nbuu.net/config/link/pinyin.json";

Page({
    data: {
        subjects: [
            {
                id: "chinese",
                title: "语文",
                type: "app",
                appId: "wxc501ae2239fdde30",
                path: "pages/index/index"
            },
            {
                id: "math",
                title: "数学",
                type: "app",
                appId: "wxd31e580ae7c8ee97",
                path: "pages/index/index"
            },
            {
                id: "english",
                title: "英语",
                current: true
            }
        ]
    },

    onLoad: function () {
        // 预加载绘本链接配置，失败静默
        this.loadPictureBookLink().catch(function () {});
    },

    openSubject: function (e) {
        var index = e.currentTarget.dataset.index;
        var subject = this.data.subjects[index];
        if (subject) {
            MyNavigate(subject);
        }
    },

    loadPictureBookLink: function () {
        return new Promise(function (resolve, reject) {
            var app = getApp();
            var cached = app && app.globalData && app.globalData.pictureBookLink;
            if (cached) {
                resolve(cached);
                return;
            }
            request({ url: PICTURE_BOOK_CONFIG_URL, method: "GET" })
                .then(function (res) {
                    var data = res && res.data;
                    var link;
                    if (Array.isArray(data)) {
                        link = data.length ? data[0] : undefined;
                    } else if (data && typeof data === "object") {
                        link = data.link || data.url || data.pictureBookLink || data.data;
                    } else if (typeof data === "string") {
                        link = data;
                    }
                    if (typeof link === "object" && link !== null && !link.type) {
                        link = link.link || link.url;
                    }
                    if (!link) {
                        reject(new Error("英语绘本链接暂不可用 [DEBUG pages/index/index.js:55]"));
                        return;
                    }
                    if (app && app.globalData) {
                        app.globalData.pictureBookLink = link;
                    }
                    resolve(link);
                })
                .catch(function (err) {
                    reject(err);
                });
        });
    },

    openPictureBooks: function () {
        this.loadPictureBookLink()
            .then(function (link) {
                if (link && typeof link === "object") {
                    MyNavigate(link);
                } else if (typeof link === "string" && link) {
                    MyNavigate({ type: "navigateTo", url: link });
                } else {
                    wx.showToast({ title: "英语绘本链接暂不可用", icon: "none" });
                }
            })
            .catch(function () {
                wx.showToast({ title: "英语绘本链接加载失败，请重试", icon: "none" });
            });
    },

    onShareAppMessage: function () {
        var app = getApp();
        var token = app && app.globalData ? app.globalData.token : "";
        return {
            title: "英语单词自然拼读",
            path: "/pages/index/index?ft=" + token
        };
    },

    onShareTimeline: function () {
        var app = getApp();
        var token = app && app.globalData ? app.globalData.token : "";
        return {
            title: "英语单词自然拼读",
            query: "ft=" + token,
            imageUrl: ""
        };
    }
});
