# 新年倒计时

按访问者设备的本地时区倒数至下一年 1 月 1 日零点。页面在最后一秒仍显示 1，零点显示“新年快乐”，随后进入烟花。后台标签页恢复时会按当前时间重新计算。

- 直接打开 `/?fireworks=1` 预览烟花。部署到子目录后，参数接在该目录后，如 `/NewYearClock/?fireworks=1`。
- 若浏览器拦截自动播放，点击页面或按键可再次尝试。网络音效加载失败不影响烟花显示。
- 系统开启“减少动态效果”时，倒计时页面会停用飘雪。

## 本地运行和验证

使用 Node.js 24 和 pnpm 10。执行 `pnpm install --frozen-lockfile` 后运行 `pnpm dev`。使用 `pnpm test` 检查跨年边界，使用 `pnpm lint` 和 `pnpm build` 检查并构建应用。

默认构建到根路径。GitHub Pages 工作流会把 `BASE_URL` 设为仓库子路径，Vite 入口、烟花脚本和本地媒体将使用同一个前缀。可在 PowerShell 中复现子路径部署。

```powershell
$env:BASE_URL = '/NewYearClock/'
pnpm build
pnpm preview
```

烟花效果基于 [Caleb Miller](https://cmiller.tech/) 的作品，原始脚本位于 `public/fireworks/`。
