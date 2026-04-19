# FIRE · GNE Agent Platform Prototype

Interactive HTML prototype for the FIRE agent platform (Skills / Tools / HarnessFlow / CaseBank / PBR / Review).

## 本地预览

直接用浏览器打开 `index.html` 即可。

也可以起个本地 HTTP server（推荐，避免部分浏览器的 file:// 限制）：

```bash
python3 -m http.server 8000
# 访问 http://localhost:8000
```

## 部署

此目录可直接作为静态站点部署到 GitHub Pages / Vercel / Netlify / Cloudflare Pages。

### GitHub Pages 步骤

1. 把本目录内容推到 GitHub repo 根目录
2. Settings → Pages → Source 选 `main` 分支 `/ (root)` → Save
3. 等 1-2 分钟，访问 `https://<username>.github.io/<repo>/`

## 导航

- **Home** — 入口仪表盘，展示正在运行的 Flow / 待裁决 Review / 最新 Alert
- **Explore (Chat)** — 调查型 agent 会话，5 个剧本场景
- **SkillHub** — Skill 注册中心
- **ToolRegistry** — MCP Tools 目录（read / knowledge / action / admin 四层）
- **HarnessFlow** — 可视化流程编排 + Execution Trace + Saga 补偿
- **Alerts / Review / CaseBank / PBR** — 告警、裁决台、判例库、规则库

所有实体（Alert / Flow / Review / Skill / Tool / Case / PBR）全局互链，点击任何 ID pill 会打开右侧 Drawer 查看详情。
