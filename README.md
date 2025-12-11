# 电商商品列表页与详情页

一个基于 React + Vite + TypeScript 的电商平台项目，实现了商品列表页（支持筛选、排序、分页）和商品详情页（展示商品信息、规格选择、加入购物车）。

## 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI 库**: Ant Design
- **状态管理**: Zustand
- **路由**: React Router
- **数据模拟**: Mock.js

## 功能特性

- ✅ 商品列表页（筛选、排序、分页）
- ✅ 商品详情页（商品信息、规格选择）
- ✅ 购物车功能
- ✅ 响应式设计（支持电脑、平板、手机）
- ✅ 组件化拆分
- ✅ 状态管理

## 安装与运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── components/          # 组件
│   ├── common/         # 通用组件
│   ├── business/       # 业务组件
│   └── pages/          # 页面组件
├── store/              # 状态管理
├── utils/              # 工具函数
├── mock/               # Mock 数据
├── types/              # TypeScript 类型定义
└── App.tsx             # 根组件
```

