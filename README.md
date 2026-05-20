# WEB-share

HTML 预览管理工具 — 用于集中管理和预览项目中所有的 HTML 文件。

## 功能

- Build 时自动生成文件列表
- 左侧列表展示所有 HTML 文件，支持搜索和标签筛选
- 右侧 iframe 实时预览选中文件
- 支持 `.jsx` 文件预览

## 开发

```bash
npm install
npm run dev      # 开发服务器 http://localhost:42069
npm run build    # 构建生产版本
npm run preview  # 预览生产构建
```

## 部署

本项目配置了 GitHub Actions，自动部署到 GitHub Pages。

### 首次部署步骤

1. **创建 GitHub 仓库**（如果没有的话）
   ```bash
   # 在 GitHub 创建空仓库，例如 your-username/web-share
   ```

2. **添加 GitHub remote**
   ```bash
   git remote add origin https://github.com/your-username/web-share.git
   ```

3. **推送到 GitHub**
   ```bash
   git push origin master
   ```

4. **开启 GitHub Pages**
   - 进入仓库 **Settings → Pages**
   - Source 选择 **Deploy from a branch**
   - Branch 选择 **gh-pages** / **root**
   - 点击 Save

5. **等待 Action 执行完毕**
   - 进入仓库 **Actions** 标签查看部署状态
   - 完成后访问 `https://your-username.github.io/web-share/`

### 手动触发部署

```bash
git push origin master
```

自动触发，无需额外操作。

## 目录结构

```
public/html-files/    # 放入需要预览的 HTML 文件
public/fileList.json  # 自动生成，无需手动修改
src/                  # React 源码
scripts/
  generate-file-list.js  # 构建时生成文件列表
```
