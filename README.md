# Poem 项目

Poem 是一个多租户组件库系统，包含 `poem-ui` 组件库和 `poem-web` 应用两个主要部分。本项目实现了组件库的多租户构建和应用的动态加载功能，同时提供了良好的开发体验。

## 项目结构

```
poem/
├── poem-ui/            # 组件库项目
│   ├── src/            # 源代码
│   │   ├── packages/   # 组件定义
│   │   ├── tenants/    # 多租户配置
│   │   └── index.js    # 入口文件
│   ├── dist/           # 构建产物
│   └── scripts/        # 构建脚本
├── poem-web/           # 应用项目
│   ├── src/            # 源代码
│   │   ├── layouts/    # 布局组件
│   │   └── main.js     # 入口文件
│   └── public/         # 静态资源
└── setup-dev.js        # 开发环境配置脚本
```

## 功能特性

### 多租户组件库 (poem-ui)

- **多租户构建**：支持为不同租户构建定制化的组件库
- **组件复用**：提供基础组件供所有租户使用
- **主题定制**：每个租户可以有自己的主题配置

### 应用项目 (poem-web)

- **动态加载**：根据租户动态加载对应的组件库
- **开发模式**：开发时直接使用本地组件库源码
- **生产模式**：生产环境使用构建后的 UMD 文件

## 使用指南

运行以下命令设置开发环境：

```bash
node setup-dev.js
```

此脚本会创建从 poem-ui 到 poem-web/node_modules/poem-ui 的软链接，使 poem-web 能够直接使用 poem-ui 的源代码。

### 开发流程

启动应用开发服务器：
1. 软链接模式
```bash
cd poem-web
npm run dev
```

`npm run dev` 会创建从 poem-ui 到 poem-web/node_modules/poem-ui 的软链接，使 poem-web 能够直接import poem-ui，任何对 poem-ui 的修改都会立即反映在 poem-web 中。

2. umd模式
```bash
cd poem-web
npm run dev:umd
```

需要预先在 poem-ui 项目中运行 `npm run build:all` 构建所有租户的组件库，确保构建产物存在。

### 多租户构建

构建所有租户的组件库：

```bash
cd poem-ui
npm run build:all
```

构建特定租户的组件库：

```bash
cd poem-ui
npm run build:tenant --tenant=tenant-name
```

### 生产环境部署

1. 构建所有租户的组件库：

```bash
cd poem-ui
npm run build:all
```

2. 将构建产物复制到 poem-web 的 public 目录：

```bash
cp -r poem-ui/dist/*/**.umd.js poem-web/public/
cp -r poem-ui/dist/*/**.css poem-web/public/
```

3. 构建应用：

```bash
cd poem-web
npm run build
```

## 技术栈

- **前端框架**：Vue 3
- **UI 组件库**：TDesign
- **构建工具**：Vite
- **包管理器**：npm/pnpm

## 注意事项

1. 确保 poem-ui 和 poem-web 的 Vue 版本兼容
2. 开发环境需要同时运行两个项目的开发服务器
3. 生产环境需要先构建 poem-ui，再构建 poem-web

## 常见问题

### 组件未找到

如果遇到 "Failed to resolve component" 错误，请检查：
- 组件名称是否与 poem-ui 中导出的名称一致
- 开发环境中软链接是否正确设置
- 生产环境中是否正确加载了对应租户的 UMD 文件

### 样式问题

如果组件样式不正确，请检查：
- CSS 文件是否正确加载
- 是否有样式冲突
- 主题配置是否正确
