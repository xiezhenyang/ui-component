# IEmpty 空状态组件

通用空状态展示组件，用于无数据时的占位显示。

## 功能特性

- 🖼️ **统一风格**：提供项目统一的空状态 UI
- 📝 **自定义文案**：支持自定义提示文本
- 🎨 **样式定制**：支持自定义图片和样式

## 基础用法

### 默认用法

```tsx
import IEmpty from '@/components/Data/i-empty';

<IEmpty />;
```

### 自定义文案

```tsx
<IEmpty title="暂无相关记录" />
```

### 自定义图片

```tsx
<IEmpty
  title="加载失败"
  src="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
/>
```

## API

| 参数      | 说明       | 类型                  | 默认值                   |
| --------- | ---------- | --------------------- | ------------------------ |
| title     | 提示文案   | `string`              | `'no Data'`              |
| src       | 图片地址   | `string`              | `internal default image` |
| className | 自定义类名 | `string`              | `-`                      |
| style     | 自定义样式 | `React.CSSProperties` | `-`                      |
