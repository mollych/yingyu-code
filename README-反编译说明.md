# 反编译说明 — 英语单词自然拼读小程序

- 源包：`C:\Users\rongzhigang\AppData\Roaming\Tencent\xwechat\radium\users\a2f22fecb3bc7c3b194ca26c63566338\applet\packages\wxf7ee41b04a07cc7b\22`
- AppID：`wxf7ee41b04a07cc7b`
- 最终项目：`D:\cmm\Project\english-code`（可直接导入微信开发者工具）
- 中间产物与复用脚本：`D:\cmm\Project\english-code-work`

## 处理流程

1. **解密**：7 个 `.wxapkg` 均为 `V1MMWX` 加密，用 PBKDF2-HMAC-SHA1 + AES-CBC + XOR（key 为 AppID 倒数第二字符 `7`）复刻 `UnpackMiniApp.exe` 算法解密，共 547 个文件。
2. **解包**：使用修复版 `wxappUnpacker3`（`D:\cmm\Project\mini-code\tools`）逐个解主包与 6 个分包，并合并为一个项目。
3. **组装与修复**：分 7 类定向修复（见下）。
4. **校验**：JS 135 个、JSON 61 个全部语法通过；52 个页面四件套齐全；57 个 WXSS 语法与组件选择器全部合法；静态资源无缺失引用。

## 已应用的修复

| 类别 | 说明 |
|---|---|
| `app.json` 分包 | 主包 4 页 + 8 个分包共 48 页，按 `root` 前缀重新分配，保留官方 `WechatSI` 插件声明 |
| 静态资源 | 从各分包解包目录同步 439 个 png/mp3/svg/wav 等资源 |
| VM2 污染 | 清除解包时 vm2 注入的 `VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException`（92 处） |
| 裸名 require | 明文裸名转为相对路径；所有 50 个哈希模块静态预加载进模块表（VM 字节码的动态 require 编译器不可见，必须静态引入） |
| npm 转发 | 根目录 `crypto-js.js` 转发到 `miniprogram_npm/crypto-js/index.js`；关闭 `ignoreDevUnusedFiles` 与代码加固 |
| **公共样式表（本次新增）** | 新版编译器 `v0.5vv_20261130` 把公共样式存为 `__COMMON_STYLESHEETS__['./styles/xxx.wxss']`，页面用 `[2, "./styles/xxx.wxss"]` 引用；原解包工具只认数字型 `_C` 引用导致公共样式被整体丢弃，内页只剩本页少量样式。已修复 `wuWxss.js` 并新增 `recover_wxss_full.js`，把 13 张公共样式表内联进 44 个页面 WXSS |
| 保留目录与组件警告 | 删除解包生成的 `__plugin__` 保留目录（官方 WechatSI 插件由 `app.json` 声明并从微信运行时加载）；把组件 WXSS 中 6 处 `text`/`view` 标签选择器改为类选择器并同步加在 WXML 上 |

## 验证结果（内页样式）

| 页面 | WXML 静态类名 | WXSS 命中 | WXSS 大小 |
|---|---|---|---|
| `pages-zimu/pages/index` | 60 | 60（100%） | 25 KB |
| `pages-yinbiao/pages/yinbiao48/yinbiao48` | 21 | 21（100%） | 13 KB |

全项目 52 个页面无一个样式覆盖率低于 60%。

## 已知限制

- `pages-learning/`、`pages-legacy/` 两个分包的 wxapkg 未被 PC 微信缓存下载，其 12 个页面保留最小占位文件以确保可编译。
- JS 为 `__TENCENT_CHAOS_VM` 字节码形态，可运行但非原始可读源码。

## 导入方式

微信开发者工具 → 导入项目 → 选择 `D:\cmm\Project\english-code` → AppID 填 `wxf7ee41b04a07cc7b` 或使用测试号。
