# 上线部署说明

日期：2026-06-09

## 推荐部署方式

第一阶段推荐用 Vercel 或 Cloudflare Pages 部署静态站。

项目类型：

- Vite
- React
- TypeScript
- 静态构建输出

构建配置：

```text
Build command: npm run build
Output directory: dist
Install command: npm install
```

## Vercel

适合快速拿到公网链接，连接 Git 仓库后每次提交可以自动部署。

配置：

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

后续如果接 API-FOOTBALL，密钥应放在 Vercel 的 Environment Variables 里，再通过服务端接口读取。

项目已包含 `vercel.json`，导入 Vercel 后通常会自动识别：

```text
framework: vite
buildCommand: npm run build
outputDirectory: dist
```

`api/football-snapshot.ts` 会作为 Vercel Serverless Function 暴露为：

```text
/api/football-snapshot
```

## Cloudflare Pages

适合静态站和后续 Cloudflare Workers/Pages Functions 扩展。

配置：

```text
Framework preset: Vite
Build command: npm run build
Build output directory: dist
```

后续如果要隐藏 API Key，可以用 Cloudflare Pages Functions 或 Workers 做一个数据代理。

## 环境变量清单

正式接真实数据时建议准备：

```text
API_FOOTBALL_KEY=
FOOTBALL_DATA_KEY=
ODDS_API_KEY=
THESPORTSDB_API_KEY=
PUBLIC_SITE_URL=
```

注意：

- 不要把真实 API Key 写进 `src` 里的前端代码。
- `.env` 和 `.env.*` 已经被 `.gitignore` 忽略。
- Vite 中以 `VITE_` 开头的变量会进入前端包，不适合保存私密密钥。
- 私密密钥应该放在服务端、Vercel Functions、Cloudflare Pages Functions 或 Workers 中。

## 上线前检查

上线前至少跑：

```bash
npm test
npm run build
```

页面检查：

- 首页能看到冠军概率榜、今日/明日/本周比赛、预测战绩墙。
- 单场详情页能看到推荐比分、概率、天气倾向、短板突破口、冷门预警、模型权重、赛前更新节点。
- 数据维护页能打开，并提示真实 API Key 不应暴露在前端。

## 后续真实数据接入顺序

1. Open-Meteo 天气已接入比赛详情页。
2. TheSportsDB 世界杯赛程代理已预留，默认可用测试 Key `3`。
3. 接足球比赛结果。
4. 接伤停和首发阵容。
5. 接球员近 3 场状态。
6. 接赔率或市场概率做小比例校准。
7. 加服务器缓存，避免免费 API 额度被刷爆。

## API 代理骨架

项目已经预留：

```text
api/football-snapshot.ts
```

前端会优先请求：

```text
/api/football-snapshot
```

如果请求失败或返回结构不完整，会自动回退本地种子数据。当前代理优先尝试 TheSportsDB 世界杯赛程。正式接 API-FOOTBALL 时，把 `API_FOOTBALL_KEY` 配到部署平台环境变量里，然后在这个代理文件中转换真实接口数据。

## 参考官方文档

- Vite 静态部署：https://vite.dev/guide/static-deploy.html
- Vercel 环境变量：https://vercel.com/docs/environment-variables
- Cloudflare Pages：https://developers.cloudflare.com/pages/
- Cloudflare Pages Bindings/环境变量：https://developers.cloudflare.com/pages/functions/bindings/
