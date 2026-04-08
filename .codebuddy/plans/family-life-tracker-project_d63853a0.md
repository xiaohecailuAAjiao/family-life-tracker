---
name: family-life-tracker-project
overview: 基于 Vue 3 + Express + MySQL 技术栈搭建家庭生活记录系统，实现用户登录认证、主页模块导航、日常开支记录管理功能。
design:
  architecture:
    framework: vue
  styleKeywords:
    - 现代简约 Modern Minimalism
    - 温馨家居 Warm Home Style
    - 圆润卡片 Rounded Cards
    - 柔和渐变 Soft Gradients
    - 微交互 Micro-interactions
    - 清新配色 Fresh Color Palette
  fontSystem:
    fontFamily: PingFang SC, -apple-system, sans-serif
    heading:
      size: 24px
      weight: 600
    subheading:
      size: 18px
      weight: 500
    body:
      size: 14px
      weight: 400
  colorSystem:
    primary:
      - "#4A90D9"
      - "#5BA0E8"
      - "#6BB0F7"
    background:
      - "#F5F7FA"
      - "#FFFFFF"
      - "#EDF2F7"
    text:
      - "#1A202C"
      - "#4A5568"
      - "#A0AEC0"
    functional:
      - "#E53E3E"
      - "#38A169"
      - "#FF9800"
      - "#4A90D9"
todos:
  - id: init-project-structure
    content: 初始化前后端项目骨架：创建 client/ 和 server/ 目录、package.json、TypeScript/Vite/Express 配置文件及 .env.example
    status: completed
  - id: setup-backend-core
    content: 搭建后端核心框架：Express 应用实例、Sequelize MySQL 连接、User/Expense 数据模型定义、JWT 认证中间件、全局错误处理
    status: completed
    dependencies:
      - init-project-structure
  - id: implement-backend-api
    content: 实现后端业务 API：auth 服务（注册/登录/获取用户信息）、expense 服务（CRUD + 分页 + 分类筛选 + 月度统计聚合）
    status: completed
    dependencies:
      - setup-backend-core
  - id: setup-frontend-foundation
    content: 搭建前端基础工程：Vue Router 路由（含守卫）、Pinia Store（user/expense）、Axios 请求拦截器（Token 注入 + 401 跳转）、Element Plus 按需引入
    status: completed
    dependencies:
      - init-project-structure
  - id: implement-login-page
    content: 实现登录/注册页面：Login.vue 双 Tab 切换表单、表单校验、登录态持久化、路由守卫联动
    status: completed
    dependencies:
      - setup-frontend-foundation
      - setup-backend-core
  - id: implement-dashboard-page
    content: 实现主页仪表盘：Dashboard.vue 包含欢迎横幅、功能模块网格（ModuleCard 组件）、底部 TabBar、Header 导航栏组件
    status: completed
    dependencies:
      - setup-frontend-foundation
      - implement-login-page
  - id: implement-expense-page
    content: 实现日常开支管理页：Expense.vue 含新增/编辑弹窗、分类图标选择器、开支列表（日期分组+无限滚动）、筛选器、ECharts 饼图与柱状图统计面板
    status: completed
    dependencies:
      - setup-frontend-foundation
      - implement-backend-api
---

## 产品概述

一个家庭生活记录管理系统，用于帮助家庭成员记录日常生活和开销。当前阶段聚焦于用户认证体系搭建、主页模块导航以及日常开支管理功能。

## 核心功能

### 1. 用户认证模块

- **默认账号**：系统预置管理员账号 `admin`，密码 `123456`（数据库初始化时自动创建 bcrypt 加密密码），不提供注册功能
- **登录功能**：用户名+密码登录，登录成功后服务端签发 JWT Token，前端将 Token 存入 localStorage 并在后续请求中通过 Authorization Header 携带
- **Token 校验**：请求拦截器自动携带 Token，401 状态码时自动跳转登录页
- **登录状态持久化**：页面刷新后通过 Token 自动恢复登录态

### 2. 主页（仪表盘）

- 展示多个功能模块卡片网格布局，每个模块包含图标、名称、简要描述
- 当前可用模块：**日常开支**（可点击进入）
- 预留模块位：未来扩展的模块以灰色/禁用态展示，提示"即将上线"
- 顶部展示欢迎语、当前日期、用户头像/昵称
- 底部导航栏用于快速切换核心入口

### 3. 日常开支模块

- **新增开支**：表单录入 - 金额、分类（餐饮/交通/购物/医疗/教育/娱乐/居住/其他）、消费日期、备注说明
- **开支列表**：按时间倒序展示所有开支记录，支持分页加载
- **筛选统计**：支持按日期范围、分类筛选；展示筛选结果的总金额统计
- **编辑/删除**：对已有开支记录进行修改或删除操作
- **月度概览**：本月各分类支出占比饼图、每日支出趋势柱状图、总支出汇总

## 技术栈选择

| 层级 | 技术选型 | 说明 |
| --- | --- | --- |
| 前端框架 | Vue 3 + Composition API | 响应式组件开发 |
| 构建工具 | Vite | 快速开发与构建 |
| 前端路由 | Vue Router 4 | SPA 路由管理 |
| 状态管理 | Pinia | 轻量级全局状态管理 |
| UI 组件库 | Element Plus | 企业级 Vue 组件库 |
| HTTP 客户端 | Axios | 请求封装与拦截器 |
| 图表库 | ECharts | 开支数据可视化 |
| 后端框架 | Express.js | RESTful API 服务 |
| 数据库 ORM | Sequelize | 支持 MySQL/PostgreSQL |
| 数据库 | MySQL 8.x | 关系型数据存储 |
| 认证方案 | JWT (jsonwebtoken) | 无状态身份验证 |
| 密码加密 | bcryptjs | 密码哈希处理 |
| 跨域处理 | cors | CORS 中间件 |


## 架构设计

### 整体架构：前后端分离 + RESTful API

```
┌─────────────────────────────────────────────┐
│                 前端 (Vue 3)                  │
│  ┌─────────┐  ┌──────────┐  ┌────────────┐   │
│  │Vue Router│  │  Pinia   │  │Axios 拦截器  │   │
│  └────┬─────┘  └────┬─────┘  └─────┬──────┘   │
│       └──────────────┼──────────────┘          │
│                      ▼                         │
│  ┌──────────────────────────────────────┐      │
│  │           页面组件层                    │      │
│  │  Login │ Dashboard(主页) │ Expense    │      │
│  └──────────────────────────────────────┘      │
└─────────────────────────────────────────────┘
                      │ HTTP / JSON
                      ▼
┌─────────────────────────────────────────────┐
│              后端 (Express)                   │
│  ┌─────────────────────────────────────┐     │
│  │         中间件层                       │     │
│  │  CORS │ JWT校验 │ 日志 │ 错误处理     │     │
│  └─────────────────────────────────────┘     │
│  ┌──────────┬──────────┬──────────────┐      │
│  │ auth 路由 │expense路由│ user 路由    │      │
│  └──────────┴──────────┴──────────────┘      │
│  ┌─────────────────────────────────────┐     │
│  │         Service 业务逻辑层             │     │
│  │    AuthService │ ExpenseService       │     │
│  └─────────────────────────────────────┘     │
│  ┌─────────────────────────────────────┐     │
│  │        Model 数据模型层 (Sequelize)    │     │
│  │   User Model │ Expense Model         │     │
│  └─────────────────────────────────────┘     │
└─────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│              MySQL 数据库                     │
│      users 表 │ expenses 表                  │
└─────────────────────────────────────────────┘
```

### API 接口设计

| 方法 | 路径 | 功能 | 认证 |
| --- | --- | --- | --- |
| POST | /api/auth/login | 用户登录（默认账号 admin/123456） | 否 |
| GET | /api/expenses | 获取开支列表 | 是 |
| POST | /api/expenses | 新增开支 | 是 |
| PUT | /api/expenses/:id | 编辑开支 | 是 |
| DELETE | /api/expenses/:id | 删除开支 | 是 |
| GET | /api/expenses/stats | 开支统计数据 | 是 |
| GET | /api/auth/me | 获取当前用户信息 | 是 |


### 数据库设计

**users 表**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | INT, PK, AUTO_INCREMENT | 主键 |
| username | VARCHAR(50), UNIQUE, NOT NULL | 用户名 |
| password | VARCHAR(255), NOT NULL | bcrypt 加密密码 |
| nickname | VARCHAR(50) | 昵称 |
| avatar | VARCHAR(255) | 头像 URL |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |


**expenses 表**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | INT, PK, AUTO_INCREMENT | 主键 |
| user_id | INT, FK -> users.id | 所属用户 |
| amount | DECIMAL(10,2), NOT NULL | 金额 |
| category | VARCHAR(20), NOT NULL | 分类枚举 |
| expense_date | DATE, NOT NULL | 消费日期 |
| note | TEXT | 备注 |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |


### 目录结构

```
e:/myStation/
├── client/                          # 前端项目 (Vue 3 + Vite)
│   ├── public/
│   │   └── favicon.ico              # [NEW] 站点图标
│   ├── src/
│   │   ├── api/                     # [NEW] API 请求封装
│   │   │   ├── request.ts           # [NEW] Axios 实例、请求/响应拦截器、Token 注入
│   │   │   ├── auth.ts              # [NEW] 登录接口调用
│   │   │   └── expense.ts           # [NEW] 开支 CRUD + 统计接口调用
│   │   ├── assets/                  # [NEW] 静态资源
│   │   │   └── styles/              # [NEW] 全局样式变量
│   │   ├── components/              # [NEW] 可复用组件
│   │   │   ├── AppHeader.vue        # [NEW] 顶部导航栏组件（含用户信息、退出登录）
│   │   │   ├── AppFooter.vue        # [NEW] 底部导航栏组件
│   │   │   └── ModuleCard.vue       # [NEW] 功能模块卡片组件（图标+标题+描述）
│   │   ├── router/                  # [NEW] 路由配置
│   │   │   └── index.ts             # [NEW] 路由定义、路由守卫（未登录跳转 login）
│   │   ├── stores/                  # [NEW] Pinia 状态管理
│   │   │   ├── user.ts              # [NEW] 用户状态（token、userInfo、login/logout actions）
│   │   │   └── expense.ts           # [NEW] 开支列表状态、筛选条件、CRUD actions
│   │   ├── utils/                   # [NEW] 工具函数
│   │   │   ├── auth.ts              # [NEW] Token 存取工具函数
│   │   │   └── formatters.ts        # [NEW] 金额格式化、日期格式化等
│   │   ├── views/                   # [NEW] 页面组件
│   │   │   ├── Login.vue            # [NEW] 登录页（用户名+密码表单，默认账号 admin/123456）
│   │   │   ├── Dashboard.vue        # [NEW] 主页仪表盘（模块卡片网格布局）
│   │   │   └── Expense.vue          # [NEW] 日常开支管理页（列表+新增+编辑+统计图表）
│   │   ├── App.vue                  # [NEW] 根组件（router-view 容器）
│   │   └── main.ts                  # [NEW] 入口文件（插件挂载）
│   ├── index.html                   # [NEW] HTML 模板
│   ├── package.json                 # [NEW] 前端依赖配置
│   ├── vite.config.ts               # [NEW] Vite 配置（代理转发到后端）
│   └── tsconfig.json                # [NEW] TypeScript 配置
│
├── server/                          # 后端项目 (Express)
│   ├── src/
│   │   ├── config/                  # [NEW] 配置文件
│   │   │   ├── database.ts          # [NEW] Sequelize MySQL 连接配置
│   │   │   └── index.ts             # [NEW] 集中配置导出（端口、JWT密钥等）
│   │   ├── middlewares/             # [NEW] 中间件
│   │   │   ├── auth.ts              # [NEW] JWT Token 校验中间件
│   │   │   ├── errorHandler.ts      # [NEW] 全局错误处理中间件
│   │   │   └── validator.ts         # [NEW] 请求参数校验中间件
│   │   ├── models/                  # [NEW] Sequelize 数据模型
│   │   │   ├── User.model.ts        # [NEW] 用户模型定义
│   │   │   ├── Expense.model.ts     # [NEW] 开支记录模型定义
│   │   │   └── index.ts             # [NEW] 模型关联关系定义
│   │   ├── routes/                  # [NEW] 路由层
│   │   │   ├── auth.routes.ts       # [NEW] 认证相关路由（login, me）
│   │   │   ├── expense.routes.ts    # [NEW] 开支 CRUD 路由
│   │   │   └── index.ts             # [NEW] 路由聚合与挂载
│   │   ├── services/                # [NEW] 业务逻辑层
│   │   │   ├── auth.service.ts      # [NEW] 登录、Token 签发业务（默认账号 admin/123456）
│   │   │   └── expense.service.ts   # [NEW] 开支 CRUD、统计聚合业务
│   │   ├── types/                   # [NEW] 类型定义
│   │   │   └── index.ts             # [NEW] 接口类型与枚举（如 ExpenseCategory）
│   │   ├── app.ts                   # [NEW] Express 应用实例（中间件注册、路由挂载）
│   │   └── server.ts                # [NEW] 服务启动入口（数据库同步、HTTP 监听）
│   ├── package.json                 # [NEW] 后端依赖配置
│   └── tsconfig.json                # [NEW] TypeScript 配置
│
├── .env.example                     # [NEW] 环境变量模板（DB连接、JWT密钥、端口）
├── .gitignore                       # [NEW] Git 忽略规则
└── README.md                        # [NEW] 项目说明文档
```

## 关键实现要点

1. **默认账号**：系统启动时自动在数据库创建/校验默认管理员账号 `admin`（密码 `123456`，bcrypt 加密），无需注册流程
2. **安全考虑**：JWT 设置合理过期时间（如 7 天）；API 输入参数使用 validator 中间件进行清洗校验；SQL 注入防护依赖 Sequelize 参数化查询
3. **前后端联调**：Vite 开发服务器配置 proxy 将 /api 请求代理到 Express 后端（默认 http://localhost:3000），避免跨域问题
4. **开支分类枚举**：前端和后端统一维护 Category 枚举值（DINING/TRANSPORT/SHOPPING/MEDICAL/EDUCATION/ENTERTAINMENT/HOUSING/OTHER），确保一致性
5. **分页策略**：开支列表采用 cursor-based 或 offset 分页，默认每页 20 条，支持 page + pageSize 参数
6. **错误处理**：后端统一错误格式 `{ code, message }`，前端拦截器根据 HTTP 状态码做统一 toast 提示和登录态失效跳转

## 设计风格概述

采用**现代简约 + 温馨家居风格**的家庭生活管理系统设计。整体视觉以柔和的暖色调为主，搭配圆润的卡片设计和细腻的微交互动效，营造舒适亲切的使用体验。

## 页面规划（共4个页面）

### 页面1：登录页 (Login.vue)

整体采用居中布局，背景为浅色渐变（淡蓝到白色），中央为白色圆角卡片容器。

- **顶部品牌区**：应用 Logo 图标（房屋/家庭图标）+ "家庭生活记账" 品牌名称 + 一行副标题描述
- **表单区**：
- 用户名输入框（默认值提示 admin）
- 密码输入框（默认值提示 123456）
- 登录按钮
- **底部提示**：显示默认账号信息提示

### 页面2：主页仪表盘 (Dashboard.vue)

采用上下结构布局，顶部固定 Header + 底部固定 TabBar + 中间滚动内容区。

- **Header 导航栏**：左侧返回首页文字/Logo、右侧用户头像 + 昵称下拉菜单（含退出登录选项）
- **欢迎横幅区**：大圆角渐变卡片，左侧显示"早上好/下午好/晚上好，{昵称}"问候语，右侧显示今日日期和星期，背景使用柔和的蓝紫渐变带装饰性图形
- **快捷统计区**（可选）：一行 2-3 个小统计卡片，如"本月支出"、"本年支出"、"记账天数"
- **功能模块网格区**：2列网格布局，每个模块为一个圆角卡片：
- **日常开支卡片**（激活态）：图标（钱包/钱币）、标题"日常开支"、描述"记录家庭每一笔开销"、右箭头指示、微动效 hover 上浮
- **预留模块卡片**（灰显态）：图标灰显、标题、描述"即将上线..."、锁定图标覆盖层
- **底部 TabBar**：首页（选中高亮）、开支、我的（预留）

### 页面3：日常开支管理页 (Expense.vue)

采用三段式布局：顶部操作栏 + 中间内容区 + 底部汇总栏。

- **顶部操作栏**：
- 页面标题 "日常开支"
- 右侧 "+ 新增" 按钮（点击弹出新增开支对话框）
- 筛选器行：日期范围选择器 + 分类下拉选择 + 重筛按钮
- **统计概览卡**：横向滚动的 3 个数据卡片 —— 本月总支出（大字突出）/ 本周支出 / 今日支出
- **开支列表区**：
- 按日期分组展示，每组显示日期头部 + 该日总金额
- 每条记录为一行：左侧分类图标色块 + 分类名称 + 金额（红色右对齐） + 备注（灰色小字）+ 右侧更多按钮（展开编辑/删除操作）
- 下拉触底加载更多（无限滚动）
- 空状态插图 + 引导文字
- **月度图表区**（点击展开/收起）：
- 上方：ECharts 饼图展示各类别占比（环形图中心显示总金额）
- 下方：ECharts 柱状图展示近 7 天/30 天每日支出趋势
- **新增/编辑开支弹窗**：
- Element Plus Dialog 弹窗
- 金额输入（数字键盘优化，带人民币符号前缀）
- 分类选择（8宫格图标选择器，选中高亮边框）
- 日期选择（默认今天）
- 备注（多行文本，可选）
- 取消/确认按钮

### 页面4：个人中心（预留）

- 用户头像 + 昵称 + 注册时间
- 账号设置项列表（预留）

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 在实现过程中探索项目代码结构和文件依赖关系
- Expected outcome: 准确定位需要修改的目标文件和代码位置

### Skill

- **多模态内容生成**
- Purpose: 为应用生成 Logo 图标和空状态插图等视觉素材
- Expected outcome: 产出符合设计风格的应用图标和占位图片资源