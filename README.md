# Game AI Stock Hub

游戏行业 + AI行业 + A股追踪 一站式资讯聚合平台

🔗 **在线访问**: https://yourusername.github.io/game-ai-stock-hub/

## 功能特性

- 📊 **首页** - 展示最新资讯卡片和统计数据
- 🎮 **游戏行业** - 新游上线、大厂动态、投融资、政策变化
- 🤖 **AI行业** - 大模型进展、应用落地、投融资
- 📈 **A股追踪** - 热点板块、资金流向、涨停个股、潜力股池

## 设计特点

- 🌙 深色主题（深蓝/黑色背景）
- 📱 响应式设计，支持移动端
- 🎴 卡片式布局展示资讯
- 🏷️ 彩色标签分类
- 📊 关键数据指标展示

## 技术栈

- HTML5 + CSS3 + JavaScript
- CSS Grid / Flexbox 布局
- 纯前端实现，无需后端

## 本地开发

```bash
# 克隆仓库
git clone https://github.com/yourusername/game-ai-stock-hub.git
cd game-ai-stock-hub

# 使用任意静态服务器运行
# 例如 Python
python -m http.server 8080

# 或 Node.js
npx serve .
```

## 数据接口

项目预留了数据接口，方便后续接入实时数据：

```javascript
// 从远程 API 获取数据
newsDataAPI.fetchFromAPI('https://api.example.com/news')
  .then(data => console.log(data));

// WebSocket 实时数据
const ws = newsDataAPI.connectWebSocket('wss://api.example.com/ws', (data) => {
  console.log('实时数据:', data);
});
```

## 项目结构

```
game-ai-stock-hub/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── app.js              # 应用逻辑
├── data.js             # 示例数据
├── .github/
│   └── workflows/
│       └── deploy.yml  # GitHub Pages 部署配置
└── README.md           # 项目说明
```

## 部署

项目使用 GitHub Actions 自动部署到 GitHub Pages：

1. 推送代码到 `main` 分支
2. GitHub Actions 自动构建并部署
3. 访问 `https://yourusername.github.io/game-ai-stock-hub/`

## 许可证

MIT License
