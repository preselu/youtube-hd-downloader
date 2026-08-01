# Preface Pallets 落地页 — 部署说明

## 项目简介

静态企业网站（无构建工具、无框架依赖），包含双语功能（英文/日文，默认英文）。

## 文件清单

| 文件 | 说明 |
|------|------|
| `index.html` | 页面结构，英文为默认内容 |
| `styles.css` | 现代企业风样式（深蓝 #123a7c + 橙色 #f0880a） |
| `script.js` | 产品数据(20款)、筛选、分页、双语翻译与切换逻辑 |
| `DEPLOY.md` | 本部署说明 |

## 本地预览（开发）

任选其一：

```bash
# 方式一：Python
python3 -m http.server 8000

# 方式二：Node.js
npx serve .
```

浏览器访问 http://localhost:8000

## 部署到服务器

### 方式一：Nginx（推荐）

1. 将三个文件上传到站点目录，例如 `/var/www/html/preface`
2. Nginx 配置：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/html/preface;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/css application/javascript text/html;
}
```

3. 重载配置：`nginx -s reload`

### 方式二：Apache

1. 上传文件到 `/var/www/html/preface`
2. 确保 `.htaccess` 启用或使用默认目录配置，直接访问即可

### 方式三：静态托管平台

将本目录三个文件直接拖入以下任一平台：

- GitHub Pages / GitLab Pages
- Cloudflare Pages
- Netlify / Vercel
- 阿里云 OSS / 腾讯云 COS（静态网站托管）

## 环境要求

- 无服务器端依赖，任意支持静态文件的 Web 服务器即可
- 浏览器需支持 ES6（`const`、模板字符串、`NodeFilter`）
- 产品图片与外部链接使用原站地址：`https://prefacepallets.com/wp-content/uploads/...`，无需额外资源

## 双语功能说明

- 默认语言：英文；用户可通过导航栏 `EN / 日本語` 切换
- 语言选择持久化在 `localStorage`（键 `pp-lang`）
- 翻译字典位于 `script.js` 顶部 `I18N` 对象，如需新增/修改翻译直接编辑该对象
