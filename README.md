## 安装依赖

### 通过 NPM Registry 安装

```bash
npm install investment-fe-ui --save
# 或
pnpm install investment-fe-ui --save
```

### 通过 Git 仓库安装

该项目支持直接通过 Git URL 安装，安装后会自动触发构建。

```bash
npm install github:ai-fintech-solutions-investment/investment-fe-ui
# 或
pnpm install github:ai-fintech-solutions-investment/investment-fe-ui
# 或指定分支
npm install github:ai-fintech-solutions-investment/investment-fe-ui#dev
```

> **注意 (pnpm 用户)**: 如果使用 pnpm 安装 git 依赖，可能会遇到
> `ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED`
> 错误。这是 pnpm 的安全机制。你需要将其添加到项目的 `package.json` 配置中：
>
> ```json
> {
>   "pnpm": {
>     "onlyBuiltDependencies": ["investment-fe-ui"]
>   }
> }
> ```
>
> **更新 Git 依赖 (pnpm 用户)**:
> pnpm 会缓存 git 依赖。如果组件库有更新，需要先卸载再重新安装：
>
> ```bash
> pnpm uninstall investment-fe-ui
> pnpm install git+https://github.com/ai-fintech-solutions-investment/investment-fe-ui.git#dev
> ```

## 调试方法

在该项目中运行：

```bash
pnpm link
```

测试项目中也就是实际项目中运行：

```bash
pnpm link investment-fe-ui
```

## 本地预览

```bash
pnpm install
pnpm dev
```

## 组件开发指南

### 目录结构

组件按照 `src/components/{category}/{ComponentName}/` 的目录结构组织：

```
src/components/
├── General/                    # 分类目录（如：general、form、layout 等）
│   ├── CustomDrawer/           # 组件目录
│   │   ├── index.tsx           # 【必需】组件源码
│   │   ├── index.less          # 【可选】组件样式
│   │   ├── doc.md              # 【可选】API 文档
│   │   └── Examples.tsx        # 【可选】组件示例
│   └── CustomInput/
│       └── ...
└── Demo/
    └── ...
```

### 新建组件步骤

1. **创建组件目录**：在 `src/components/{category}/`
   下创建组件文件夹，使用 PascalCase 命名

2. **编写组件源码** `index.tsx`（必需）：

   ```tsx
   import React from 'react';
   import styles from './index.less';

   export interface MyComponentProps {
     // 定义 props
   }

   const MyComponent: React.FC<MyComponentProps> = props => {
     return <div className={styles.container}>...</div>;
   };

   export default MyComponent;
   ```

3. **编写组件示例** `Examples.tsx`（可选，用于预览）：

   ```tsx
   import React from 'react';
   import MyComponent from './index';

   const Examples: React.FC = () => {
     return (
       <div>
         <h3>基础用法</h3>
         <MyComponent />
       </div>
     );
   };

   export default Examples;
   ```

4. **编写 API 文档** `doc.md`（可选）：

   ```markdown
   ## API

   | 参数  | 说明 | 类型   | 默认值 |
   | ----- | ---- | ------ | ------ |
   | prop1 | 描述 | string | -      |
   ```

### 文件说明

| 文件           | 是否必需 | 说明                                       |
| -------------- | -------- | ------------------------------------------ |
| `index.tsx`    | ✅ 必需  | 组件源码，会被自动读取并在预览页面展示     |
| `index.less`   | ❌ 可选  | 组件样式文件                               |
| `Examples.tsx` | ❌ 可选  | 组件使用示例，需 `export default` 导出组件 |
| `doc.md`       | ❌ 可选  | API 文档，使用 Markdown 格式编写           |

### 自动读取机制

项目使用 Vite 的 `import.meta.glob` 自动扫描组件：

- 扫描 `./components/**/index.tsx` 获取组件源码
- 扫描 `./components/**/doc.md` 获取 API 文档
- 扫描 `./components/**/Examples.tsx` 获取组件示例

只需按照目录规范创建文件，预览页面会自动加载，无需手动注册。
