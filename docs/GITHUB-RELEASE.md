# GitHub Releases 发布步骤（v1.1.0）

> APK 文件在本地 `release/ExpensePackAgent-v1.1.0.apk`（已 gitignore，需手动上传到 GitHub）。

## 一、在 GitHub 网页创建 Release

1. 打开：https://github.com/Cream5199/vibe-coding/releases
2. 点击 **Create a new release**（或 **Draft a new release**）
3. 填写：
   - **Choose a tag**：输入 `v1.1.0` → 选 **Create new tag: v1.1.0 on publish**
   - **Release title**：`ExpensePack Agent v1.1.0`
   - **Description**（可复制）：

```markdown
## ExpensePack Agent v1.1.0

面向折叠屏 / 大屏的报销资料包整理 Demo（Android 侧载版）。

### 下载
- 安卓用户：下载下方 `ExpensePackAgent-v1.1.0.apk` 安装
- 开发者：查看 Source code 或 Clone 仓库，`npm run dev` 运行

### 说明
- Demo 版，数据仅存本机 localStorage
- 未上架应用商店，安装时可能提示「未知来源」
- 详见 README 免责声明
```

4. 在 **Attach binaries** 区域，拖入本地文件：
   ```
   d:\cursor\test\expense-pack-agent\release\ExpensePackAgent-v1.1.0.apk
   ```
5. 点击 **Publish release**

## 二、发布后验证

- Releases 页能看到 `ExpensePackAgent-v1.1.0.apk` 下载按钮
- README 中的 Releases 链接可正常打开
- 用安卓手机下载安装测试

## 三、以后新版本

1. 改 `package.json` / `appMeta.ts` 版本号
2. 本地 `npm run apk`
3. GitHub Desktop：Commit → Push
4. Releases → **Draft a new release** → 新 tag（如 `v1.2.0`）→ 上传新 APK
