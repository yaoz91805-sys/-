# WorkBuddy 工作日

极简、本地优先的工作日消费 PWA。数据保存在当前浏览器设备中，无需账户。

## 本地运行

```bash
pnpm install
pnpm dev
```

生产构建：

```bash
pnpm build
pnpm preview
```

## 部署到 Vercel

1. 将此文件夹推送到 GitHub 仓库。
2. 在 Vercel 选择 **Add New → Project** 并导入仓库。
3. Framework Preset 选择 **Vite**（通常会自动识别）。
4. Build Command 使用 `pnpm build`，Output Directory 使用 `dist`。
5. 点击 Deploy。`vercel.json` 已配置 SPA 路由回退。

## iPhone 安装

用 Safari 打开部署后的 HTTPS 地址，点击“分享”→“添加到主屏幕”→“添加”。

## 数据说明

- 浏览器存储键：`workbuddy-v1`
- 数据结构带 `version` 字段，便于以后迁移。
- 清除 Safari 网站数据会删除本机账单，请定期使用 Me → Export CSV 备份。
