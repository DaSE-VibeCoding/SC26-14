# 知径：个人知识图谱驱动的 AI 学习系统

DaSE 2026 暑期学校 SC26-14 小组项目。

知径是一个面向研究领域学习的本地 Web 系统，用于把学习目标拆解为阶段化 Topic Map，并在论文检索、论文卡片、任务推进和知识图谱之间建立联系。

## 演示视频

[查看最新演示视频](https://github.com/DaSE-VibeCoding/SC26-14/releases/latest)

## 主要功能

- 根据研究领域和学习目标生成阶段化学习路径
- 浏览 Topic Map，并在 Topic 工作台中管理任务和资料
- 管理论文库、论文卡片及论文关系图
- 保存学习项目、动态记录和个人知识图谱
- 支持兼容 OpenAI Chat Completions 的模型服务及 Tavily 检索
- 未配置 API Key 时仍可浏览本地演示项目

## 环境要求

- Node.js 18 或更高版本
- Chrome、Edge 或 Safari 等现代浏览器
- 可选：模型 API Key 和 Tavily API Key，用于在线规划、检索和卡片生成

## 快速启动

```bash
git clone https://github.com/DaSE-VibeCoding/SC26-14.git
cd SC26-14
npm start
```

浏览器访问：

```text
http://localhost:4173
```

项目当前没有第三方 npm 依赖，因此不需要先执行 `npm install`。

## API 配置

复制配置示例：

```bash
cp .env.example .env
```

然后按需填写：

```dotenv
DEEPSEEK_API_KEY=your_deepseek_api_key
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-v4-flash
TAVILY_API_KEY=your_tavily_api_key
TAVILY_API_URL=https://api.tavily.com/search
PORT=4173
```

也可以启动系统后在“设置”页面填写配置。真实 `.env` 和本地设置文件不会提交到 GitHub。

未配置 API Key 时，在线学习规划、聚合检索、AI 卡片生成、项目重规划和 AI 合并功能不可用，但本地演示数据仍可正常浏览。

## 演示项目

仓库内置 `data/projects/agent-memory` 演示项目，可用于展示：

- 项目概览和学习进度
- 阶段化 Topic Map
- Topic 学习工作台
- 论文库与论文知识卡片
- 论文关系图和动态记录

## 常用命令

启动系统：

```bash
npm start
```

执行 JavaScript 语法检查：

```bash
npm run check
```

## 目录结构

```text
SC26-14/
├── index.html
├── styles.css
├── app.js
├── server.mjs
├── package.json
├── .env.example
├── skills/
│   └── domain-research-planner/
└── data/
    └── projects/
        └── agent-memory/
```

## 数据与安全

- `.env`、API Key、运行日志和本地设置均已加入忽略规则。
- 仓库只保留一个经过筛选的公开演示项目。
- 系统运行过程中会直接更新 `data/projects` 下的项目数据，重要数据请自行备份。
