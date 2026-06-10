# GitHub 与 Vercel 上线步骤

日期：2026-06-10

## 1. 创建 GitHub 仓库

1. 打开 GitHub。
2. 新建仓库。
3. 仓库名建议：

```text
world-cup-prediction-site
```

4. 选择 Private 或 Public 都可以。
5. 不要勾选自动创建 README、`.gitignore` 或 License，因为本地项目已经有这些文件。

## 2. 绑定远程仓库

GitHub 创建仓库后，会给你一个地址，形如：

```text
https://github.com/你的用户名/world-cup-prediction-site.git
```

在本项目目录运行：

```bash
git remote add origin https://github.com/你的用户名/world-cup-prediction-site.git
git push -u origin codex/world-cup-prediction-site
```

如果你想让默认分支叫 `main`，可以运行：

```bash
git branch -M main
git push -u origin main
```

## 3. 导入 Vercel

1. 打开 Vercel。
2. 选择 Add New Project。
3. 导入刚刚的 GitHub 仓库。
4. 配置保持默认即可，项目已包含 `vercel.json`。

Vercel 应识别为：

```text
Framework: Vite
Build Command: npm run build
Output Directory: dist
```

## 4. 环境变量

当前版本可以不填环境变量，因为：

- 天气使用 Open-Meteo，无需 Key。
- 赛程代理默认使用 TheSportsDB 测试 Key `3`。

后续如果有正式 Key，可以在 Vercel 环境变量里配置：

```text
THESPORTSDB_API_KEY=
API_FOOTBALL_KEY=
FOOTBALL_DATA_KEY=
ODDS_API_KEY=
PUBLIC_SITE_URL=
```

## 5. 部署后检查

部署完成后打开 Vercel 给的网址，检查：

- 首页是否显示冠军概率榜。
- 首页是否显示真实赛程数据源。
- 点进比赛详情页是否能看到天气、冷门预警、模型权重。
- 访问 `/api/football-snapshot` 是否返回 JSON。

## 6. 常见问题

如果部署后页面有内容但赛程不更新：

- 打开 `/api/football-snapshot` 看是否返回 JSON。
- 如果返回空数组，可能是 TheSportsDB 临时没有数据或接口限流。
- 页面会自动回退本地种子数据，不会空白。

如果 Vercel 构建失败：

```bash
npm test
npm run build
```

先在本地确认这两个命令通过，再重新部署。
