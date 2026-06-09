# 世界杯智能预测中心

一个面向 2026 世界杯的预测网页原型，主打冠军概率、赛程时间、单场预测、球员状态、天气倾向、冷门预警、模型权重和赛前预测记录。

## 本地运行

```bash
npm install
npm run dev
```

打开本地地址：

```text
http://127.0.0.1:5173/
```

## 常用命令

```bash
npm test
npm run build
```

## 部署

这是 Vite 静态站，构建命令是：

```bash
npm run build
```

构建输出目录是：

```text
dist
```

详细部署说明见：

```text
docs/deployment.md
```

## 数据说明

当前版本使用本地种子数据展示完整体验。后续真实数据建议：

- 天气：Open-Meteo
- 足球赛程、阵容、伤停、球员数据、赔率：API-FOOTBALL
- 备用赛程/比分：football-data.org

真实 API Key 不应直接放在前端代码里，正式上线时需要通过服务器代理或平台函数读取环境变量。
