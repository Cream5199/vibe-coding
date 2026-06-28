# ExpensePack Agent

A foldable-screen expense package workflow demo built with React, TypeScript, Tailwind CSS and Capacitor-ready architecture.

**ExpensePack Agent** 是一个面向折叠屏 / 大屏工作台场景的报销资料包整理 Demo，用于展示从费用录入、自动汇总、风险提醒到导出资料包的完整流程。

---

## 项目背景

在普通手机上处理报销任务时，用户往往需要在多个 App 之间频繁切换：找票据截图、查订单、记金额、写说明、再整理成清单。

这个 Demo 尝试用 **四区工作台布局**，把票据/订单参考、费用录入、整理结果和报销清单放在同一个任务空间里，更适合折叠屏展开后的大屏操作，也支持小屏 Tab 切换。

> 本项目为个人作品集 Demo，**不是**某品牌官方项目或正式企业报销系统。

---

## 核心功能

- 新建报销资料包
- 新增 / 编辑 / 删除费用
- 自动计算总金额
- 自动分类汇总
- 缺失发票提醒
- 异常费用提醒
- 生成报销备注
- 复制报销清单
- 导出 CSV / TXT / PDF（CSV 与凭证图片打包为 ZIP）
- 删除资料包
- 本地 localStorage 保存
- 大屏 2×2 工作台布局
- 小屏响应式 Tab 布局

---

## 技术栈

- React 19
- Vite 8
- TypeScript
- Tailwind CSS v4
- React Router（HashRouter，兼容 Capacitor WebView）
- localStorage 本地持久化
- JSZip（ZIP 导出）
- Capacitor 8（Android 打包就绪）

---

## 下载安装（Android 用户）

**普通用户请下载 APK，不要 Download ZIP。**

| 用户类型 | 推荐方式 |
|----------|----------|
| 安卓用户想直接试用 | [GitHub Releases](https://github.com/Cream5199/vibe-coding/releases) 下载 `ExpensePackAgent-v1.1.0.apk` |
| 开发者 / 看源码 | Clone 仓库或 Code → Download ZIP，本地 `npm run dev` |

安装说明详见：[docs/APK-INSTALL.md](./docs/APK-INSTALL.md)

> Demo 侧载包，未上架应用商店。安装时若提示「未知来源」，需在系统设置中允许安装。

---

## 本地运行（开发者）

```bash
npm install
npm run dev
```

浏览器访问 `http://localhost:5173`。

生产构建：

```bash
npm run build
npm run preview
```

---

## Android 打包（可选，本地侧载测试）

需要 JDK 21 与 Android SDK。项目内脚本会读取 `android/keystore.properties`（**勿提交 Git**）：

```bash
# 复制示例并填写本地签名信息
cp android/keystore.properties.example android/keystore.properties

npm run apk
```

输出：`release/ExpensePackAgent-release.apk`

---

## 当前版本边界

当前版本是 **Demo**，不是正式财务系统，**不包含**：

- 企业审批流
- 发票真伪验证
- 后端服务
- 登录注册
- 自动读取第三方 App 订单
- 自动读取微信 / 淘宝 / 美团
- 自动 OCR

---

## Roadmap

- AI 文本识别
- OCR
- ~~Android APK Release~~（v1.1.0 已通过 GitHub Releases 提供侧载 APK）
- 在线网页 Demo（GitHub Pages / Vercel）
- 更好的 PDF / 打印页
- 更完善的本地数据管理

---

## 免责声明

本项目仅用于演示报销资料整理流程，**不作为**正式财务审批、发票真伪验证或企业报销系统使用。用户应自行核对金额、发票状态和报销说明。

---

## License

[MIT](./LICENSE) — Copyright (c) 2026 Cream5199

---

## 文档

- [Android APK 安装说明](./docs/APK-INSTALL.md)
- [GitHub Releases 发布步骤](./docs/GITHUB-RELEASE.md)
- [作品集说明与 PRD 摘要](./docs/portfolio-overview.md)
- [字段限制补丁 PRD](./docs/PRD-v3.2-field-limits.md)
