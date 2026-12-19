# 云阙 · 剑行录

这是可直接部署到 GitHub Pages 的静态游戏项目。

## 上传方法

1. 在 GitHub 新建一个公开仓库。
2. 解压本包，把解压后的所有文件上传到仓库根目录。
3. 打开仓库 `Settings → Pages`。
4. 在 `Build and deployment` 中选择 `Deploy from a branch`、分支 `main`、目录 `/ (root)`，保存。
5. 等待 GitHub Pages 发布完成，打开 GitHub 显示的链接即可进入游戏。

入口文件是 `index.html`。所有脚本和资源都已随包提供，不需要 Node.js 或构建命令。

## 本地测试

双击 `index.html` 可以打开基础页面；完整 WebGL 运行建议使用 GitHub Pages 或任意静态服务器打开。
