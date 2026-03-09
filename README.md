# 🎮 俄罗斯方块 H5 游戏

一个支持手机和电脑的经典俄罗斯方块游戏，使用纯 HTML5 + CSS3 + JavaScript 开发。

## ✨ 特性

- 📱 **响应式设计** - 完美适配手机和电脑
- ⌨️ **双重控制** - 支持键盘和触摸屏操作
- 🎨 **现代UI** - 精美的渐变色和动画效果
- 🎯 **完整功能** - 计分、等级、下一个方块预览
- 🚀 **纯前端** - 无需后端，直接打开即可游玩

## 🎮 操作方法

### 电脑端
- `←` `→` - 左右移动
- `↑` - 旋转方块
- `↓` - 加速下落
- `空格` - 直接落地

### 手机端
- 点击屏幕下方的控制按钮进行操作

## 🚀 快速开始

### 在线游玩
访问 GitHub Pages: [你的用户名].github.io/tetris-game

### 本地运行
1. 克隆仓库
```bash
git clone https://github.com/[你的用户名]/tetris-game.git
cd tetris-game
```

2. 直接打开 `index.html` 文件即可游玩

或者使用本地服务器:
```bash
# Python 3
python -m http.server 8000

# Node.js (需要先安装 http-server)
npx http-server
```

然后访问 `http://localhost:8000`

## 📊 游戏规则

- 消除 1 行得 100 分
- 消除 2 行得 300 分
- 消除 3 行得 500 分
- 消除 4 行得 800 分
- 每消除 10 行升一级，速度加快
- 硬降落（空格键）每格额外获得 2 分

## 🛠️ 技术栈

- HTML5 Canvas
- CSS3 (Flexbox, Grid, Gradients)
- Vanilla JavaScript (ES6+)

## 📄 文件结构

```
tetris-game/
├── index.html      # 主页面
├── style.css       # 样式文件
├── game.js         # 游戏逻辑
└── README.md       # 说明文档
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📝 许可

MIT License

## 🎯 未来计划

- [ ] 添加音效和背景音乐
- [ ] 保存最高分记录
- [ ] 添加难度选择
- [ ] 支持多人对战模式
- [ ] 添加主题切换功能

---

玩得开心！🎉
