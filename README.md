# 山河漫游 · 中国省份探索（升级版）

这是一个可直接部署到 GitHub Pages 的静态网站。

## 文件
- `index.html`：页面结构
- `style.css`：视觉样式与响应式布局
- `script.js`：省份数据、搜索、地区筛选、收藏、详情弹窗与随机探索
- `.nojekyll`：避免 GitHub Pages 对部分文件进行 Jekyll 处理

## 本地预览
直接用浏览器打开 `index.html` 即可。

## 部署到 GitHub Pages
1. 将以上文件上传到仓库根目录。
2. 进入仓库 Settings → Pages。
3. 在 Build and deployment 中选择 Deploy from a branch。
4. Branch 选择 `main`，文件夹选择 `/(root)`，点击 Save。
5. 等待部署完成后访问 GitHub Pages 地址。

## 说明
- 收藏保存在当前浏览器的 localStorage 中，不会跨设备同步。
- 图片使用 Unsplash 在线图片，首次加载需要网络连接。
- 这是静态展示网站，没有后台或用户数据提交功能。
