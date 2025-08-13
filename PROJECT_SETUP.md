# 羽毛球线上销售小程序 - 项目启动说明

## 🚀 快速启动

### 1. 环境准备

确保您的系统已安装以下软件：
- Node.js 18+ 
- npm 或 yarn
- PostgreSQL 数据库

### 2. 克隆项目

```bash
git clone <repository-url>
cd badmintion
```

### 3. 安装依赖

```bash
npm install
# 或
yarn install
```

### 4. 环境配置

复制环境变量文件并配置：

```bash
cp env.example .env.local
```

编辑 `.env.local` 文件，配置以下必要信息：

```env
# 数据库连接
DATABASE_URL="postgresql://username:password@localhost:5432/badmintion"

# NextAuth 配置
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Stripe 支付配置（可选）
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"
```

### 5. 数据库设置

#### 5.1 创建数据库

在 PostgreSQL 中创建数据库：

```sql
CREATE DATABASE badmintion;
```

#### 5.2 运行数据库迁移

```bash
# 生成 Prisma 客户端
npx prisma generate

# 运行数据库迁移
npx prisma migrate dev --name init

# 或者直接推送数据库结构（开发环境）
npx prisma db push
```

#### 5.3 初始化测试数据

```bash
npm run db:seed
```

### 6. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用

## 📱 功能特性

### 已实现功能
- ✅ 响应式首页设计
- ✅ 用户认证系统（登录/注册）
- ✅ 商品分类展示
- ✅ 购物车功能
- ✅ 现代化UI/UX设计
- ✅ 移动端适配

### 待实现功能
- 🔄 商品详情页
- 🔄 商品搜索和筛选
- 🔄 订单管理
- 🔄 支付集成
- 🔄 后台管理系统
- 🔄 用户个人中心

## 🛠️ 开发命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint

# 类型检查
npm run type-check

# 数据库管理
npx prisma studio

# 数据库操作
npm run db:generate    # 生成 Prisma 客户端
npm run db:push        # 推送数据库结构
npm run db:migrate     # 运行数据库迁移
npm run db:seed        # 初始化测试数据
```

## 🗄️ 数据库管理

### 查看数据库

```bash
npx prisma studio
```

### 数据库重置

```bash
# 删除所有数据并重新迁移
npx prisma migrate reset

# 重新初始化数据
npm run db:seed
```

## 🔐 测试账户

项目初始化后会创建以下测试账户：

### 管理员账户
- 邮箱: `admin@badmintion.com`
- 密码: `password123`
- 权限: 管理员

### 普通用户账户
- 邮箱: `user@badmintion.com`
- 密码: `password123`
- 权限: 普通用户

## 📁 项目结构

```
badmintion/
├── app/                    # Next.js App Router
│   ├── (auth)/            # 认证相关页面
│   ├── api/               # API路由
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── components/             # 可复用组件
│   ├── home/              # 首页组件
│   ├── layout/            # 布局组件
│   └── providers.tsx      # 应用提供者
├── lib/                    # 工具函数和配置
│   ├── auth.ts            # 认证配置
│   ├── db.ts              # 数据库连接
│   └── utils.ts           # 工具函数
├── prisma/                 # 数据库相关
│   ├── schema.prisma      # 数据库模型
│   └── seed.ts            # 数据种子
├── store/                  # 状态管理
│   └── cart-store.tsx     # 购物车状态
├── types/                  # TypeScript类型定义
└── package.json            # 项目配置
```

## 🚀 部署说明

### Vercel 部署

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量
4. 部署

### 环境变量配置

生产环境需要配置以下环境变量：

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_SECRET="your-production-secret"
NEXTAUTH_URL="https://your-domain.com"
```

## 🐛 常见问题

### 1. 数据库连接失败

- 检查 PostgreSQL 服务是否启动
- 验证数据库连接字符串
- 确认数据库用户权限

### 2. 认证问题

- 检查 NEXTAUTH_SECRET 是否设置
- 确认 NEXTAUTH_URL 配置正确
- 验证数据库表是否正确创建

### 3. 样式问题

- 确认 Tailwind CSS 配置正确
- 检查 PostCSS 配置
- 重启开发服务器

## 📞 技术支持

如遇到问题，请：

1. 检查控制台错误信息
2. 查看项目日志
3. 提交 Issue 到项目仓库
4. 联系开发团队

## 📄 许可证

本项目采用 MIT 许可证

---

**祝您开发愉快！** 🏸 