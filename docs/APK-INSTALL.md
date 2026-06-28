# Android APK 安装说明

> ExpensePack Agent v1.1.0 — Demo 侧载安装包，非应用商店正式版。

## 下载

从 GitHub Releases 下载：

**https://github.com/Cream5199/vibe-coding/releases**

文件名：`ExpensePackAgent-v1.1.0.apk`

## 安装步骤（安卓手机）

1. 将 APK 传到手机（微信、网盘、数据线均可）
2. 点击 APK 文件开始安装
3. 若提示「未知来源」或「未验证应用」：
   - 在系统设置中允许**来自此来源**的安装
   - 这是未上架商店的 Demo 包，属正常现象
4. 安装完成后打开 **ExpensePack Agent**

## 版本说明

| 项目 | 说明 |
|------|------|
| 版本 | 1.1.0 |
| 包名 | com.expensepack.agent |
| 数据存储 | 仅本机，卸载后可能丢失 |
| 网络 | Demo 无需联网即可使用核心功能 |

## 免责声明

本项目仅用于演示报销资料整理流程，不作为正式财务审批、发票真伪验证或企业报销系统使用。用户应自行核对金额、发票状态和报销说明。

## 开发者本地打包

```bash
npm run apk
```

输出目录：`release/`（已 gitignore，不会提交到仓库）
