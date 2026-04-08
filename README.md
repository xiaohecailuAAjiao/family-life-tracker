# 家庭生活记账

一个温馨的家庭生活记录管理系统，帮助家庭成员记录日常生活和开销。

## 技术栈

- **前端**: Vue 3 + Vite + TailwindCSS + Element Plus + ECharts
- **后端**: Express.js + Sequelize ORM
- **数据库**: MySQL 8.x
- **认证**: JWT (JSON Web Token)

## 快速开始

### 环境要求

- Node.js >= 18
- MySQL >= 8.0

### 1. 安装依赖

```bash
# 安装前后端依赖
cd client && npm install && cd ../server && npm install && cd ..
```

### 2. 配置数据库

1. 创建 MySQL 数据库: `family_life_tracker`
2. 复制环境变量文件: `cp .env.example .env`
3. 编辑 `.env` 填写你的 MySQL 连接信息

### 3. 启动项目

```bash
# 终端1 - 启动后端服务 (端口 3000)
cd server && npm run dev

# 终端2 - 启动前端开发服务 (端口 5173)
cd client && npm run dev
```

### 4. 访问系统

打开浏览器访问 http://localhost:5173

**默认账号**: `admin` / `123456`

## 功能模块

- 用户登录认证（默认管理员账号）
- 主页仪表盘（功能模块导航）
- 日常开支记录管理（CRUD、分类筛选、统计图表）

## 项目结构

```
├── client/          # 前端 Vue 3 项目
│   └── src/
│       ├── api/     # API 请求封装
│       ├── views/   # 页面组件
│       ├── stores/  # Pinia 状态管理
│       └── ...
├── server/          # 后端 Express 项目
│   └── src/
│       ├── routes/  # 路由层
│       ├── services/# 业务逻辑层
│       ├── models/  # 数据模型
│       └── ...
└── .env.example     # 环境变量模板
```
