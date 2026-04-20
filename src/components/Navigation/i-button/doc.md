# IButton 按钮组件

通用按钮组件，不依赖 Ant
Design，使用原生 button 元素实现的轻量级组件，提供更丰富的变体和一致的设计规范。

## 何时使用

- 需要触发一个操作或跳转时
- 需要突出显示重要操作时
- 需要使用不同风格的按钮来区分操作优先级时

## 代码演示

### 基础用法

```tsx
import { IButton } from 'investment-fe-ui';

// 默认实心按钮
<IButton>默认按钮</IButton>

// 轮廓按钮
<IButton variant="outline">轮廓按钮</IButton>

// 文本按钮
<IButton variant="text-primary">文本按钮</IButton>
```

### 按钮尺寸

```tsx
<IButton size="small">小号按钮</IButton>
<IButton size="medium">中号按钮</IButton>
<IButton size="large">大号按钮</IButton>
```

### 带图标的按钮

```tsx
// 图标在前
<IButton icon="search">搜索</IButton>

// 图标在后
<IButton icon="arrowRight" iconPosition="end">下一步</IButton>

// 仅图标
<IButton icon="close" iconOnly />
```

### 按钮变体

| 变体                | 说明             | 示例       |
| ------------------- | ---------------- | ---------- |
| `solid`             | 实心按钮（默认） | 主要操作   |
| `outline`           | 轮廓按钮         | 次要操作   |
| `text-primary`      | 主要文本按钮     | 链接式操作 |
| `text-secondary`    | 次要文本按钮     | 辅助操作   |
| `underline`         | 下划线按钮       | 链接       |
| `underline-compact` | 紧凑下划线按钮   | 内联链接   |
| `outline-error`     | 错误轮廓按钮     | 危险操作   |
| `warning`           | 警告按钮         | 警告操作   |

```tsx
<IButton variant="solid">实心按钮</IButton>
<IButton variant="outline">轮廓按钮</IButton>
<IButton variant="text-primary">主要文本</IButton>
<IButton variant="text-secondary">次要文本</IButton>
<IButton variant="underline">下划线</IButton>
<IButton variant="underline-compact" underlineColor="primary">紧凑下划线</IButton>
<IButton variant="outline-error">错误轮廓</IButton>
<IButton variant="warning">警告按钮</IButton>
```

### 禁用状态

```tsx
<IButton disabled>禁用按钮</IButton>
<IButton variant="outline" disabled>禁用轮廓</IButton>
```

### 固定宽度

```tsx
<IButton fixedWidth>确认</IButton>
<IButton fixedWidth>取消</IButton>
```

## API

### IButtonProps

| 属性           | 说明               | 类型                                                                                                                               | 默认值      |
| -------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| variant        | 按钮变体           | `'solid' \| 'outline' \| 'text-secondary' \| 'underline' \| 'text-primary' \| 'underline-compact' \| 'outline-error' \| 'warning'` | `'solid'`   |
| size           | 按钮尺寸           | `'small' \| 'medium' \| 'large'`                                                                                                   | `'medium'`  |
| icon           | 图标名称           | `string`                                                                                                                           | -           |
| iconPosition   | 图标位置           | `'start' \| 'end'`                                                                                                                 | `'start'`   |
| iconStyle      | 图标样式           | `React.CSSProperties`                                                                                                              | -           |
| iconOnly       | 仅显示图标         | `boolean`                                                                                                                          | `false`     |
| underlineColor | 紧凑下划线按钮颜色 | `'primary' \| 'secondary' \| 'error'`                                                                                              | `'primary'` |
| underlineColor | 紧凑下划线按钮颜色 | `'primary' \| 'secondary' \| 'error'`                                                                                              | `'primary'` |
| fixedWidth     | 固定宽度 (140px)   | `boolean`                                                                                                                          | `false`     |
| loading        | 加载状态           | `boolean`                                                                                                                          | `false`     |
| disabled       | 禁用状态           | `boolean`                                                                                                                          | `false`     |
| children       | 按钮内容           | `React.ReactNode`                                                                                                                  | -           |
| className      | 自定义类名         | `string`                                                                                                                           | -           |
| onClick        | 点击事件           | `(e: React.MouseEvent) => void`                                                                                                    | -           |
| htmlType       | 按钮类型           | `'submit' \| 'button' \| 'reset'`                                                                                                  | `'button'`  |
| block          | 是否为块级按钮     | `boolean`                                                                                                                          | `false`     |

> 组件已移除对 antd Button 的依赖，属性继承自原生 button 元素。

## 设计规范

### 尺寸

| 尺寸   | 高度 | 使用场景         |
| ------ | ---- | ---------------- |
| small  | 34px | 表格内、紧凑区域 |
| medium | 44px | 常规使用         |
| large  | 56px | 重要操作、落地页 |

### 颜色变量

按钮使用 CSS 变量控制颜色，支持主题切换：

- `--schemes-primary-primary`: 主色
- `--schemes-error-error`: 错误色
- `--schemes-warning-warning`: 警告色
- `--schemes-background-on-background`: 文字色
