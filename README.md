# 中国 · 省份探索（GitHub Pages 版）

这是一个纯静态网站项目，可直接通过 GitHub Pages 免费发布。

## 项目文件
- `index.html`：网页主体
- `style.css`：奶油白、浅橘色卡片样式及手机适配
- `script.js`：省份数据、搜索、地区筛选、详情、收藏和地区视图
- `.nojekyll`：告诉 GitHub Pages 不使用 Jekyll 处理静态文件

## 发布到 GitHub Pages

### 1. 创建 GitHub 仓库
1. 登录 https://github.com/
2. 点击右上角 `+` → `New repository`
3. 仓库名称可填写 `china-province-explorer`
4. 选择 `Public`，点击 `Create repository`

### 2. 上传网站文件
1. 在新仓库页面点击 `Add file` → `Upload files`
2. 将本项目中的 `index.html`、`style.css`、`script.js` 和 `.nojekyll` 上传。
3. 点击 `Commit changes` 保存。

注意：请上传这四个文件本身到仓库根目录，不要只上传 ZIP 压缩包，也不要多套一层项目文件夹。

### 3. 开启 GitHub Pages
1. 进入仓库 `Settings` → `Pages`
2. 在 `Build and deployment` 下，`Source` 选择 `Deploy from a branch`
3. `Branch` 选择 `main`，目录选择 `/(root)`
4. 点击 `Save`

等待 GitHub Pages 发布完成，页面会显示网站地址，通常格式为：

`https://你的GitHub用户名.github.io/china-province-explorer/`

## 更新网站
修改本地文件后，重新上传对应文件并提交（Commit changes），GitHub Pages 会自动重新发布。

## 说明
- 不需要安装依赖、构建工具或服务器。
- 收藏保存在当前浏览器的 localStorage 中，不会跨设备同步。
- “地区视图”是地区分类浏览，不是精确行政区地图。
- 字体使用 Google Fonts；网络不可用时会回退到系统字体。
