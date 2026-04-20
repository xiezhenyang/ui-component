# IPagination 分页组件

基于 Ant Design
Pagination 封装的分页组件，提供更符合项目设计规范的样式和交互，同时支持游标分页模式。

## 何时使用

- 数据量过多时，需要分页加载
- 需要展示当前页码和总数据量
- 需要快速切换每页显示条数
- 后端使用游标分页（无总条数）时，使用 `cursor` 或 `cursor-simple` 模式

## 代码演示

### 基础用法

```tsx
import { IPagination } from 'investment-fe-ui';
import { useState } from 'react';

const Demo = () => {
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleChange = (page: number, size: number) => {
    setCurrent(page);
    setPageSize(size);
  };

  return (
    <IPagination
      current={current}
      pageSize={pageSize}
      total={500}
      onChange={handleChange}
    />
  );
};
```

### 自定义每页条数选项

```tsx
<IPagination
  current={1}
  pageSize={20}
  pageSizeOptions={[20, 50, 100]}
  total={1000}
  onChange={handleChange}
/>
```

### Simple 模式

适用于空间有限的场景，只显示总数和分页器。

```tsx
<IPagination
  mode="simple"
  current={1}
  pageSize={20}
  total={300}
  onChange={handleChange}
/>
```

### 精简页码展示（showLessItems）

当总页数较多但希望分页器展示更紧凑时，可以开启 `showLessItems`，对应 antd
Pagination 的同名属性。

```tsx
<IPagination
  current={1}
  pageSize={20}
  total={500}
  showLessItems
  onChange={handleChange}
/>
```

### 非受控模式

不传 `pageSize` 时，组件内部自动维护 pageSize 状态（默认 20）。

```tsx
const Demo = () => {
  const [current, setCurrent] = useState(1);

  const handleChange = (page: number, size: number) => {
    setCurrent(page);
    // size 由组件内部维护
    console.log('当前页:', page, '每页条数:', size);
  };

  return <IPagination current={current} total={200} onChange={handleChange} />;
};
```

### 完整游标分页（cursor）

适用于后端使用游标/offset 分页、无总条数的场景。左侧显示
`Page X  Showing Y items`，右侧显示 Prev / Next 按钮。

- `current` 由父组件控制，翻页时 `onChange` 返回新页码，筛选条件重置时直接将
  `current` 置为 1 即可
- 通过 `currentNumber` 控制 Next 是否可点击：当前页实际返回的数据条数 >
  `pageSize` 时才允许翻下一页
- 第 1 页时 Prev 自动禁用

```tsx
const Demo = () => {
  const [current, setCurrent] = useState(1);
  // 每次请求后，将后端实际返回的数据条数更新到此状态
  const [currentNumber, setCurrentNumber] = useState(20);

  const handleChange = (page: number, size: number) => {
    setCurrent(page);
    fetchData(page, size).then(res => {
      setCurrentNumber(res.list.length);
    });
  };

  return (
    <IPagination
      mode="cursor"
      current={current}
      pageSize={20}
      currentNumber={currentNumber}
      onChange={handleChange}
    />
  );
};
```

### 简洁游标分页（cursor-simple）

游标分页的精简版，左侧只显示 `Page X`，右侧同样是 Prev / Next。逻辑与 `cursor`
完全一致。

```tsx
const Demo = () => {
  const [current, setCurrent] = useState(1);
  const [currentNumber, setCurrentNumber] = useState(10);

  const handleChange = (page: number, size: number) => {
    setCurrent(page);
    fetchData(page, size).then(res => setCurrentNumber(res.list.length));
  };

  return (
    <IPagination
      mode="cursor-simple"
      current={current}
      pageSize={10}
      currentNumber={currentNumber}
      onChange={handleChange}
    />
  );
};
```

## API

### IPaginationProps

| 属性            | 说明                                                              | 类型                                                   | 默认值                |
| --------------- | ----------------------------------------------------------------- | ------------------------------------------------------ | --------------------- |
| current         | 当前页码（必填，所有模式均由外部控制）                            | `number`                                               | 必填                  |
| pageSize        | 每页条数                                                          | `number`                                               | `20`                  |
| total           | 数据总数（普通分页用，游标模式无需传）                            | `number`                                               | -                     |
| pageSizeOptions | 每页条数选项                                                      | `number[]`                                             | `[5, 10, 20, 30, 50]` |
| mode            | 模式                                                              | `'default' \| 'simple' \| 'cursor' \| 'cursor-simple'` | `'default'`           |
| currentNumber   | 游标分页专用：当前页实际返回的数据条数，> pageSize 时允许翻下一页 | `number`                                               | -                     |
| onChange        | 页码或每页条数改变时                                              | `(current: number, pageSize: number) => void`          | -                     |
| showLessItems   | 是否精简页码展示（普通分页用）                                    | `boolean`                                              | `false`               |
| className       | 容器类名                                                          | `string`                                               | -                     |
| style           | 容器样式                                                          | `React.CSSProperties`                                  | -                     |

## 设计规范

### 页码样式

- **默认页码**: 高度 28px，颜色 `var(--schemes-neutral-neutral-5)`
- **激活页码**: 加粗显示，颜色 `var(--schemes-background-on-background)`
- **Hover 状态**: 背景色 `var(--schemes-neutral-neutral-2)`

### 翻页按钮（普通分页）

- **尺寸**: 固定宽高 28px
- **颜色**:
  - 正常状态: `var(--schemes-neutral-neutral-5)`
  - 禁用状态: `var(--schemes-neutral-neutral-3)`
- **Hover 状态**: 背景色 `var(--schemes-neutral-neutral-2)`

### Prev / Next 按钮（游标分页）

- **样式**：使用 `IButton variant="text-secondary" size="small"`，宽度固定 71px
- **禁用状态**：IButton 内置禁用样式
- **Hover 状态**：IButton 内置 hover 样式

### 每页条数切换器

- **容器样式**:
  - 圆角: `var(--radius-regular)`
  - 背景色: `var(--schemes-neutral-neutral-1)`
  - 阴影: `0 10px 24px 0 rgba(0, 0, 0, 0.08)`
- **无箭头指示器**

## 特性

- 所有模式 `current` 完全由外部控制，支持筛选条件变化时重置页码
- 支持 `default` / `simple` / `cursor` / `cursor-simple` 四种展示模式
- 游标分页通过 `currentNumber` 控制 Next 禁用状态
- 自定义每页条数选项
- Popover 下拉选择每页条数
- 统一的设计规范和样式
- 完整的 TypeScript 类型支持
- 响应式交互反馈

## 注意事项

1. **受控模式**：传入 `pageSize` 时，需配合 `onChange` 手动更新状态
2. **非受控模式**：不传 `pageSize` 时，组件内部维护状态，默认为 20
3. `onChange` 回调会同时返回页码和每页条数
4. Simple 模式下不显示每页条数切换器
5. **游标分页**：`current` 必须由父组件管理，翻页后在 `onChange` 中更新
   `current`；筛选条件重置时直接将 `current` 设回 1
6. **游标分页 Next 禁用逻辑**：`currentNumber` 未传或
   `currentNumber <= pageSize` 时，Next 按钮禁用
