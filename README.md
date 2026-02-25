# 中国象棋 (Chinese Chess / Xiangqi)

一个使用 React + TypeScript + Vite 构建的中国象棋游戏。

## 功能

- 完整的象棋规则实现
- 棋子移动验证（包括蹩马腿、塞象眼等）
- 回合制对弈
- 可视化合法移动提示
- 胜负判定

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 技术栈

- React 18
- TypeScript
- Vite
- Node.js 22

## 规则说明

- 红方先行
- 点击己方棋子选中，再点击目标位置移动
- 绿色圆点表示可移动位置
- 吃掉对方将/帅即获胜
